import { z } from 'zod';

export const ALLOWED_VIEWING_TIMES = [
  '10:00 AM',
  '12:00 PM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
] as const;

function isNotPastDate(dateStr: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return false;
  }

  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  return parsed.getTime() >= todayUtc.getTime();
}

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please provide your full name (at least 2 characters).')
    .max(100, 'Full name cannot exceed 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(160, 'Email address is too long.'),
  phone: z
    .string()
    .trim()
    .refine((val) => /^[+\d\s().-]{7,24}$/.test(val), {
      message: 'Please enter a valid phone number.',
    })
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length >= 7 && digits.length <= 15;
    }, 'Phone number must contain between 7 and 15 digits.'),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Preferred date must be in YYYY-MM-DD format.')
    .refine(isNotPastDate, 'Preferred viewing date cannot be in the past.'),
  preferredTime: z.enum(ALLOWED_VIEWING_TIMES, {
    errorMap: () => ({ message: 'Please select a valid viewing time slot.' }),
  }),
  apartmentPreference: z
    .string()
    .trim()
    .min(2, 'Please select or specify an apartment preference.')
    .max(120, 'Apartment preference is too long.'),
  message: z
    .string()
    .trim()
    .max(1500, 'Additional message cannot exceed 1500 characters.')
    .optional()
    .default(''),
  website: z.string().optional().default(''),
});

export type BookingInput = z.infer<typeof bookingSchema>;
