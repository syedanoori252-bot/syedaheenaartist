import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import {
  EVENT_TYPES,
  SERVICES,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
} from '../data/studioData';
import { CornerFiligree } from './Ornaments';

interface BookingFormState {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  eventType: string;
  location: string;
  service: string;
  message: string;
}

type BookingErrors = Partial<Record<keyof BookingFormState, string>>;

interface BookingSectionProps {
  preselectedService: string;
  selectionVersion: number;
}

const INITIAL_FORM: BookingFormState = {
  name: '',
  phone: '',
  email: '',
  eventDate: '',
  eventType: EVENT_TYPES[0],
  location: '',
  service: SERVICES[0].name,
  message: '',
};

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedService,
  selectionVersion,
}) => {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitted, setSubmitted] = useState<BookingFormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService, selectionVersion]);

  const validate = (data: BookingFormState): BookingErrors => {
    const next: BookingErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.eventDate) {
      next.eventDate = 'Please select your event date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${data.eventDate}T00:00:00`);
      if (chosen < today) {
        next.eventDate = 'Please choose today or an upcoming date.';
      }
    }
    if (!data.eventType.trim()) {
      next.eventType = 'Please choose an event type.';
    }
    if (!data.location.trim() || data.location.trim().length < 3) {
      next.location = 'Please provide your event venue or city.';
    }
    if (!data.service.trim()) {
      next.service = 'Please select a Mehendi service.';
    }
    return next;
  };

  const buildBookingMessage = (data: BookingFormState): string => {
    return [
      `Hello ${STUDIO_CONFIG.businessName}, I would like to book an appointment.`,
      '',
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Event Date: ${data.eventDate}`,
      `Event Type: ${data.eventType}`,
      `Location: ${data.location.trim()}`,
      `Service: ${data.service}`,
      data.message.trim() ? `Additional Notes: ${data.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleChange = (
    field: keyof BookingFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setCopied(false);
    setSubmitted({ ...form });
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildBookingMessage(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full rounded-sm border bg-[#FBF8F1] px-4 py-3 text-sm text-[#1B2B25] placeholder:text-[#7D8B85] transition-colors focus:border-[#0E3B2E] focus:outline-none focus:ring-1 focus:ring-[#0E3B2E]';

  return (
    <section
      id="booking"
      className="bg-[#FBF8F1] py-20 sm:py-24 lg:py-28 border-b border-[#EDE5D4]"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9D7A36]">
            Reserve Your Date
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#0E3B2E] text-balance">
            Book Your Mehendi Appointment
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4D5E57]">
            Share your event details below. Once submitted, you can send your booking
            request directly to {STUDIO_CONFIG.businessName} on WhatsApp for quick confirmation.
          </p>
        </div>

        <div className="relative mt-12 border border-[#DFD3BC] bg-[#F4EFE4] p-6 sm:p-10 lg:p-12">
          <CornerFiligree position="tl" color="#9D7A36" />
          <CornerFiligree position="tr" color="#9D7A36" />
          <CornerFiligree position="bl" color="#9D7A36" />
          <CornerFiligree position="br" color="#9D7A36" />

          {submitted ? (
            <div className="mx-auto max-w-2xl text-center animate-fade-up">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A059] bg-[#0E3B2E] text-[#DFC282]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif-display text-3xl font-medium text-[#0E3B2E]">
                Your Booking Details Are Ready
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#4D5E57]">
                Thank you, {submitted.name}. Click below to send these details to our studio
                on WhatsApp to check availability and confirm your date.
              </p>

              <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 border-y border-[#DFD3BC] py-6 text-left text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#6B7872]">Service</dt>
                  <dd className="font-medium text-[#0E3B2E]">{submitted.service}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7872]">Event Date</dt>
                  <dd className="font-medium text-[#0E3B2E] tabular-nums">{submitted.eventDate}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7872]">Event Type</dt>
                  <dd className="font-medium text-[#0E3B2E]">{submitted.eventType}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7872]">Location</dt>
                  <dd className="font-medium text-[#0E3B2E]">{submitted.location}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7872]">Phone</dt>
                  <dd className="font-medium text-[#0E3B2E] tabular-nums">{submitted.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7872]">Email</dt>
                  <dd className="font-medium text-[#0E3B2E] break-all">{submitted.email}</dd>
                </div>
                {submitted.message.trim() && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#6B7872]">Additional Message</dt>
                    <dd className="font-medium text-[#0E3B2E]">{submitted.message}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(buildBookingMessage(submitted))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#0E3B2E] px-7 py-3.5 text-sm font-semibold text-[#FBF8F1] transition-colors hover:bg-[#154B3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DFC282]" aria-hidden="true" />
                  Send via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#C5A059] bg-[#FBF8F1] px-6 py-3.5 text-sm font-medium text-[#0E3B2E] transition-colors hover:bg-[#EDE5D4] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#0E3B2E]" aria-hidden="true" />
                      Copied Details
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Details
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#4D5E57] transition-colors hover:text-[#0E3B2E] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Edit Request
                </button>
              </div>
              <p className="mt-5 text-xs text-[#6B7872]">
                Placeholder WhatsApp number ({STUDIO_CONFIG.displayPhone}) is configured for preview.
                Update it in studio settings before going live.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Customer Name */}
                <div>
                  <label htmlFor="booking-name" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Customer Name <span className="text-[#9D7A36]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    className={`${inputBase} ${errors.name ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="booking-phone" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Phone Number <span className="text-[#9D7A36]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`${inputBase} tabular-nums ${errors.phone ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                  />
                  {errors.phone && (
                    <p id="err-phone" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="booking-email" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Email Address <span className="text-[#9D7A36]">*</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`${inputBase} ${errors.email ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Event Date */}
                <div>
                  <label htmlFor="booking-date" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Event Date <span className="text-[#9D7A36]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={form.eventDate}
                    onChange={(e) => handleChange('eventDate', e.target.value)}
                    className={`${inputBase} tabular-nums ${errors.eventDate ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                    aria-invalid={Boolean(errors.eventDate)}
                    aria-describedby={errors.eventDate ? 'err-date' : undefined}
                  />
                  {errors.eventDate && (
                    <p id="err-date" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                {/* Event Type */}
                <div>
                  <label htmlFor="booking-event-type" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Event Type <span className="text-[#9D7A36]">*</span>
                  </label>
                  <select
                    id="booking-event-type"
                    value={form.eventType}
                    onChange={(e) => handleChange('eventType', e.target.value)}
                    className={`${inputBase} ${errors.eventType ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Required Mehendi Service */}
                <div>
                  <label htmlFor="booking-service" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Required Mehendi Service <span className="text-[#9D7A36]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className={`${inputBase} ${errors.service ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div className="sm:col-span-2">
                  <label htmlFor="booking-location" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Event Location / City <span className="text-[#9D7A36]">*</span>
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="Neighborhood, venue name, or city"
                    className={`${inputBase} ${errors.location ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'err-location' : undefined}
                  />
                  {errors.location && (
                    <p id="err-location" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Additional Message */}
                <div className="sm:col-span-2">
                  <label htmlFor="booking-message" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your preferred style, number of guests, or special motifs (optional)"
                    className={`${inputBase} border-[#D5C7AC] resize-y`}
                  />
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 border-t border-[#DFD3BC] pt-6 sm:flex-row">
                <p className="text-xs text-[#5A6B64]">
                  Submitting prepares a formatted WhatsApp booking inquiry with no obligation.
                </p>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#0E3B2E] px-9 py-3.5 text-sm font-semibold tracking-wide text-[#FBF8F1] transition-colors duration-200 hover:bg-[#154B3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] whitespace-nowrap cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
