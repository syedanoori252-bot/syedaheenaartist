import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../data/studioData';

export const WhatsAppFloat: React.FC = () => {
  const url = buildWhatsAppUrl(
    `Hello ${STUDIO_CONFIG.businessName}, I would like to book a Mehendi appointment or ask about availability.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Noor Mehendi Studio on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#DFC282]/60 bg-[#0E3B2E] px-3.5 py-3 text-[#FBF8F1] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#154B3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 text-[#DFC282] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        Book on WhatsApp
      </span>
    </a>
  );
};
