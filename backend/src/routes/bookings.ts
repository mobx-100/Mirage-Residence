import { Elysia } from 'elysia';
import { bookingSchema } from '../schemas/booking';
import { sanitizeBooking } from '../services/sanitizer';
import {
  sendBookingEmails,
  SmtpConfigurationError,
  SmtpDeliveryError,
} from '../services/email';

interface RateBucket {
  timestamps: number[];
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimiter = new Map<string, RateBucket>();

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const bucket = rateLimiter.get(clientKey) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (bucket.timestamps.length >= RATE_MAX_REQUESTS) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateLimiter.set(clientKey, bucket);
    return { allowed: false, retryAfterSeconds };
  }

  bucket.timestamps.push(now);
  rateLimiter.set(clientKey, bucket);
  return { allowed: true, retryAfterSeconds: 0 };
}

export const bookingRoutes = new Elysia({ prefix: '/api' }).post(
  '/bookings',
  async ({ body, request, set }) => {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp =
      forwardedFor?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip')?.trim() ||
      'local-client';

    const limit = checkRateLimit(clientIp);
    if (!limit.allowed) {
      set.status = 429;
      set.headers['Retry-After'] = String(limit.retryAfterSeconds);
      return {
        success: false,
        error: 'Too many viewing requests. Please wait a few minutes before trying again.',
      };
    }

    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      set.status = 400;
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? 'Invalid booking details provided.',
        fieldErrors,
      };
    }

    // Honeypot check to block automated spam bots quietly
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      set.status = 400;
      return {
        success: false,
        error: 'Unable to process request.',
      };
    }

    const sanitized = sanitizeBooking(parsed.data);

    try {
      const result = await sendBookingEmails(sanitized);
      set.status = 201;
      return {
        success: true,
        message: 'Your private viewing request has been delivered to our advisory team.',
        referenceId: result.referenceId,
        visitorConfirmationSent: result.visitorConfirmationSent,
      };
    } catch (error) {
      if (error instanceof SmtpConfigurationError) {
        set.status = 503;
        return {
          success: false,
          error:
            'Email delivery is currently unavailable because the server SMTP credentials are not configured.',
          code: 'SMTP_NOT_CONFIGURED',
        };
      }
      if (error instanceof SmtpDeliveryError) {
        set.status = 502;
        return {
          success: false,
          error:
            'We could not deliver your request through the mail server. Please verify SMTP settings or contact the gallery directly.',
          code: 'SMTP_DELIVERY_FAILED',
        };
      }
      set.status = 500;
      return {
        success: false,
        error: 'An unexpected error occurred while scheduling your private viewing.',
      };
    }
  }
);
