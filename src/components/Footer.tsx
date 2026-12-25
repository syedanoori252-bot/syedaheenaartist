import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { SERVICES, STUDIO_CONFIG, buildWhatsAppUrl } from '../data/studioData';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Testimonials', href: '#reviews' },
  { label: 'Book Appointment', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E3B2E] text-[#F4EFE4]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-serif-display text-3xl font-medium tracking-tight text-[#DFC282]"
            >
              {STUDIO_CONFIG.businessName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F4EFE4]/80">
              {STUDIO_CONFIG.subTagline} Crafting bespoke bridal, Arabic, and traditional
              Indian Mehendi designs with natural henna artistry.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Noor Mehendi Studio on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFC282]/40 text-[#DFC282] transition-colors hover:bg-[#DFC282] hover:text-[#0E3B2E]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${STUDIO_CONFIG.businessName}, I would like to inquire about Mehendi booking.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Noor Mehendi Studio on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFC282]/40 text-[#DFC282] transition-colors hover:bg-[#DFC282] hover:text-[#0E3B2E]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-4">
            <h3 className="font-serif-display text-xl text-[#DFC282]">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#F4EFE4]/82">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#DFC282]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-4">
            <h3 className="font-serif-display text-xl text-[#DFC282]">Services</h3>
            <ul className="mt-4 grid grid-cols-1 gap-y-2.5 text-sm text-[#F4EFE4]/82 sm:grid-cols-2 sm:gap-x-4">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left transition-colors hover:text-[#DFC282] cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#DFC282]/25 pt-7 text-xs text-[#F4EFE4]/70 sm:flex-row">
          <p>
            © {year} {STUDIO_CONFIG.businessName}. All rights reserved.
          </p>
          <p>{STUDIO_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
};
