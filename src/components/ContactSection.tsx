import React, { useState } from 'react';
import {
  Check,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../data/studioData';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: ContactErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please write a brief message.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(true);
  };

  const quickWhatsAppMessage = `Hello ${STUDIO_CONFIG.businessName}, I have a question about your Mehendi services.`;

  const inputBase =
    'w-full rounded-sm border bg-[#FBF8F1] px-4 py-3 text-sm text-[#1B2B25] placeholder:text-[#7D8B85] transition-colors focus:border-[#0E3B2E] focus:outline-none focus:ring-1 focus:ring-[#0E3B2E]';

  return (
    <section
      id="contact"
      className="bg-[#F4EFE4] py-20 sm:py-24 lg:py-28 border-b border-[#DFD3BC]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Studio Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9D7A36]">
              Get in Touch
            </p>
            <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] text-[#0E3B2E] text-balance">
              {STUDIO_CONFIG.businessName}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4D5E57]">
              Have questions about bridal timelines, custom motifs, destination travel, or
              group pricing? Reach out directly via phone, WhatsApp, Instagram, or our inquiry form.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#DFD3BC] pt-7 text-sm">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7A36]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#6B7872]">Phone (Placeholder)</p>
                  <a
                    href={`tel:${STUDIO_CONFIG.whatsappNumber}`}
                    className="font-medium text-[#0E3B2E] hover:text-[#9D7A36] tabular-nums"
                  >
                    {STUDIO_CONFIG.displayPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7A36]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#6B7872]">WhatsApp Consultation</p>
                  <a
                    href={buildWhatsAppUrl(quickWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0E3B2E] underline decoration-[#C5A059] underline-offset-4 hover:text-[#9D7A36]"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7A36]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#6B7872]">Instagram (Placeholder)</p>
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0E3B2E] hover:text-[#9D7A36]"
                  >
                    {STUDIO_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7A36]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#6B7872]">Studio Location (Placeholder)</p>
                  <p className="font-medium text-[#0E3B2E]">{STUDIO_CONFIG.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7A36]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#6B7872]">Appointment Hours</p>
                  <p className="font-medium text-[#0E3B2E]">{STUDIO_CONFIG.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#DFD3BC] bg-[#FBF8F1] p-6 sm:p-9 lg:p-10">
              <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#0E3B2E]">
                Send an Inquiry
              </h3>
              <p className="mt-2 text-sm text-[#4D5E57]">
                Send us a quick note and follow up immediately on WhatsApp if preferred.
              </p>

              {sent ? (
                <div className="mt-7 border border-[#C5A059]/60 bg-[#F4EFE4] p-6 text-center animate-fade-up">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0E3B2E] text-[#DFC282]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-3 font-serif-display text-2xl text-[#0E3B2E]">
                    Thank You for Reaching Out
                  </h4>
                  <p className="mt-2 text-sm text-[#4D5E57]">
                    We have prepared your inquiry, {form.name}. You can also share it directly
                    via WhatsApp for the fastest response.
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${STUDIO_CONFIG.businessName},\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject || 'General Inquiry'}\nMessage: ${form.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0E3B2E] px-6 py-2.5 text-sm font-medium text-[#FBF8F1] hover:bg-[#154B3B]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DFC282]" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({ name: '', email: '', subject: '', message: '' });
                        setSent(false);
                      }}
                      className="inline-flex items-center justify-center rounded-sm border border-[#DFD3BC] px-5 py-2.5 text-sm text-[#0E3B2E] hover:bg-[#EDE5D4] cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                        Name <span className="text-[#9D7A36]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        className={`${inputBase} ${errors.name ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                        Email <span className="text-[#9D7A36]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={`${inputBase} ${errors.email ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      placeholder="Bridal availability, group quote, or design question"
                      className={`${inputBase} border-[#D5C7AC]`}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[#0E3B2E]">
                      Message <span className="text-[#9D7A36]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="How may we help plan your occasion?"
                      className={`${inputBase} resize-y ${errors.message ? 'border-[#9B2C2C]' : 'border-[#D5C7AC]'}`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-sm bg-[#0E3B2E] px-7 py-3 text-sm font-semibold text-[#FBF8F1] transition-colors hover:bg-[#154B3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
