import type { BookingInput } from '../schemas/booking';

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function stripControlChars(input: string): string {
  return input.replace(/[\r\n\t\0\x0B\x0C]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeMultiline(input: string): string {
  return input.replace(/\0/g, '').trim();
}

export interface SanitizedBooking {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  apartmentPreference: string;
  message: string;
}

export function sanitizeBooking(input: BookingInput): SanitizedBooking {
  return {
    fullName: stripControlChars(input.fullName),
    email: stripControlChars(input.email).toLowerCase(),
    phone: stripControlChars(input.phone),
    preferredDate: stripControlChars(input.preferredDate),
    preferredTime: stripControlChars(input.preferredTime),
    apartmentPreference: stripControlChars(input.apartmentPreference),
    message: sanitizeMultiline(input.message ?? ''),
  };
}
