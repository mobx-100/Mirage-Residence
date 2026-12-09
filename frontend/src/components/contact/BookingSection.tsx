'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { APARTMENT_PREFERENCE_OPTIONS } from '@/data/residences';

const VIEWING_TIMES = ['10:00 AM', '12:00 PM', '02:30 PM', '04:30 PM', '06:00 PM'] as const;

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const bookingFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email address is too long.'),
  phone: z
    .string()
    .trim()
    .refine((val) => /^[+\d\s().-]{7,24}$/.test(val), {
      message: 'Please enter a valid telephone number.',
    })
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length >= 7 && digits.length <= 15;
    }, 'Phone number must include 7 to 15 digits.'),
  preferredDate: z
    .string()
    .min(1, 'Please select a preferred viewing date.')
    .refine((val) => val >= getTodayIso(), {
      message: 'Preferred viewing date cannot be in the past.',
    }),
  preferredTime: z.enum(VIEWING_TIMES, {
    errorMap: () => ({ message: 'Please choose a preferred viewing time.' }),
  }),
  apartmentPreference: z
    .string()
    .trim()
    .min(2, 'Please choose a residence preference.'),
  message: z
    .string()
    .max(1500, 'Additional notes cannot exceed 1500 characters.')
    .optional(),
  website: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

interface BookingSectionProps {
  preselectedPreference?: string | null;
}

interface SubmissionSuccess {
  referenceId: string;
  visitorConfirmationSent: boolean;
  message: string;
}

export function BookingSection({ preselectedPreference }: BookingSectionProps) {
  const [submitSuccess, setSubmitSuccess] = useState<SubmissionSuccess | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const preferenceOptions = React.useMemo(() => {
    if (
      preselectedPreference &&
      !APARTMENT_PREFERENCE_OPTIONS.includes(preselectedPreference)
    ) {
      return [preselectedPreference, ...APARTMENT_PREFERENCE_OPTIONS];
    }
    return APARTMENT_PREFERENCE_OPTIONS;
  }, [preselectedPreference]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      preferredDate: getTodayIso(),
      preferredTime: '02:30 PM',
      apartmentPreference: preselectedPreference || APARTMENT_PREFERENCE_OPTIONS[1],
      message: '',
      website: '',
    },
  });

  useEffect(() => {
    if (preselectedPreference) {
      setValue('apartmentPreference', preselectedPreference, { shouldValidate: true });
    }
  }, [preselectedPreference, setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitError(null);
    setSubmitSuccess(null);

    const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000').replace(
      /\/+$/,
      ''
    );

    try {
      const response = await fetch(`${apiBase}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      let data: {
        success?: boolean;
        message?: string;
        referenceId?: string;
        visitorConfirmationSent?: boolean;
        error?: string;
      } = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || !data.success) {
        setSubmitError(
          data.error ||
            `Unable to complete booking request (HTTP ${response.status}). Please try again or contact our gallery directly.`
        );
        return;
      }

      setSubmitSuccess({
        referenceId: data.referenceId || 'CONFIRMED',
        visitorConfirmationSent: Boolean(data.visitorConfirmationSent),
        message:
          data.message ||
          'Your private viewing request has been delivered to our advisory team.',
      });
    } catch {
      setSubmitError(
        'Could not reach the Mirage Residences booking server. Please verify the API service is running and try again.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-porcelain-100 text-navy-900 border-t border-coolgrey-200 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Contact & Gallery Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-azure-500 mb-4">
                06 · Private Advisory &amp; Viewing
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light leading-[1.12] text-navy-900">
                Arrange a Private Gallery Presentation.
              </h2>
              <p className="mt-5 text-sm md:text-base text-navy-700 leading-relaxed font-light">
                Experience bespoke material samples, architectural scale models, and private
                waterfront terrace previews with a dedicated Mirage senior advisor.
              </p>
            </div>

            <div className="space-y-6 border-t border-coolgrey-200 pt-8 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="h-4 w-4 text-azure-500 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-coolgrey-500">
                    Sales Gallery
                  </p>
                  <p className="mt-0.5 text-navy-900">
                    480 Mirage Promenade, Coral Quay, Biscayne Bay
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-4 w-4 text-azure-500 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-coolgrey-500">
                    Private Appointment Hours
                  </p>
                  <p className="mt-0.5 text-navy-900">
                    Daily · 10:00 AM – 6:30 PM (By Prior Reservation)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-4 w-4 text-azure-500 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-coolgrey-500">
                    Advisory Desk
                  </p>
                  <p className="mt-0.5 text-navy-900">+1 (305) 555-0194</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-4 w-4 text-azure-500 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-coolgrey-500">
                    Direct Inquiries
                  </p>
                  <p className="mt-0.5 text-navy-900">concierge@mirageresidences.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <div className="border border-coolgrey-300 bg-porcelain-50 p-6 sm:p-10">
              {submitSuccess ? (
                <div className="py-8 space-y-6" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-azure-600">
                    <CheckCircle2 className="h-7 w-7" />
                    <span className="text-[11px] font-mono tracking-[0.26em] uppercase">
                      Viewing Slot Confirmed
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl font-light text-navy-900">
                    Your Private Viewing Is Booked.
                  </h3>

                  <p className="text-sm text-navy-700 leading-relaxed">
                    {submitSuccess.message}{' '}
                    {submitSuccess.visitorConfirmationSent
                      ? 'A booking confirmation email with your slot details has been sent to your inbox.'
                      : ''}
                  </p>

                  <div className="border border-coolgrey-200 bg-porcelain-100 px-5 py-4">
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-coolgrey-500">
                      Inquiry Reference Number
                    </p>
                    <p className="mt-1 font-mono text-base font-medium text-navy-900">
                      {submitSuccess.referenceId}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitSuccess(null);
                      reset({
                        fullName: '',
                        email: '',
                        phone: '',
                        preferredDate: getTodayIso(),
                        preferredTime: '02:30 PM',
                        apartmentPreference:
                          preselectedPreference || APARTMENT_PREFERENCE_OPTIONS[1],
                        message: '',
                        website: '',
                      });
                    }}
                    className="border border-navy-900 px-6 py-3 text-xs font-medium tracking-[0.2em] uppercase text-navy-900 hover:bg-navy-900 hover:text-porcelain-50 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                    {...register('website')}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Elena Vance"
                        className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 placeholder:text-coolgrey-400 focus:border-azure-500 focus:outline-none"
                        {...register('fullName')}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="elena@example.com"
                        className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 placeholder:text-coolgrey-400 focus:border-azure-500 focus:outline-none"
                        {...register('email')}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 (305) 555-0142"
                        className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 placeholder:text-coolgrey-400 focus:border-azure-500 focus:outline-none"
                        {...register('phone')}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="apartmentPreference"
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                      >
                        Apartment Preference *
                      </label>
                      <select
                        id="apartmentPreference"
                        className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 focus:border-azure-500 focus:outline-none"
                        {...register('apartmentPreference')}
                      >
                        {preferenceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.apartmentPreference && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.apartmentPreference.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                      >
                        Preferred Viewing Date *
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={getTodayIso()}
                        className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 focus:border-azure-500 focus:outline-none"
                        {...register('preferredDate')}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.preferredDate.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                      >
                        Preferred Viewing Time *
                      </label>
                      <select
                        id="preferredTime"
                        className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 focus:border-azure-500 focus:outline-none"
                        {...register('preferredTime')}
                      >
                        {VIEWING_TIMES.map((timeSlot) => (
                          <option key={timeSlot} value={timeSlot}>
                            {timeSlot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.preferredTime.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] text-navy-700 mb-2"
                    >
                      Additional Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Share preferred floor levels, exposure preferences, or brokerage details..."
                      className="w-full border border-coolgrey-300 bg-porcelain-100 px-4 py-3 text-sm text-navy-900 placeholder:text-coolgrey-400 focus:border-azure-500 focus:outline-none resize-none"
                      {...register('message')}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      className="flex items-start gap-3 border border-red-300 bg-red-50 px-4 py-3.5 text-xs text-red-900"
                      role="alert"
                    >
                      <AlertCircle className="h-4 w-4 text-red-700 mt-0.5 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-3 bg-navy-900 px-8 py-4 text-xs font-medium tracking-[0.24em] uppercase text-porcelain-50 hover:bg-azure-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="h-3.5 w-3.5 text-azure-300" />
                    <span>{isSubmitting ? 'Delivering Request...' : 'Request Private Viewing'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
