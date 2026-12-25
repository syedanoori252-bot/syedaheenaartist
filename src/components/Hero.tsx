import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { IMAGES, STUDIO_CONFIG } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { CornerFiligree, LotusDivider } from './Ornaments';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section id="top" className="relative bg-[#FBF8F1]">
      {/* Primary Full-Width Editorial Hero Frame */}
      <div className="relative min-h-[78vh] lg:min-h-[82vh] w-full overflow-hidden flex items-end bg-[#0E3B2E]">
        <SafeImage
          src={IMAGES.heroBridal}
          alt="Bride's hands adorned with intricate full-hand bridal Mehendi over emerald silk and antique gold embroidery"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-[62%_center]"
        />

        {/* Measured directional scrim ensuring WCAG AA+ contrast for ivory typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08241C]/92 via-[#0A2B21]/62 to-[#0A2B21]/28 lg:bg-gradient-to-r lg:from-[#08241C]/92 lg:via-[#08241C]/62 lg:to-transparent"
        />

        {/* Subtle inner champagne gold hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-6 border border-[#DFC282]/30"
        >
          <CornerFiligree position="tl" color="#DFC282" />
          <CornerFiligree position="tr" color="#DFC282" />
          <CornerFiligree position="bl" color="#DFC282" />
          <CornerFiligree position="br" color="#DFC282" />
        </div>

        {/* Hero Typography Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-24 lg:px-14 lg:py-28">
          <div className="max-w-2xl animate-fade-up">
            <p className="mb-4 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#DFC282]">
              Noor Mehendi Studio
            </p>
            <h1 className="font-serif-display text-balance text-[clamp(2.65rem,5.4vw,4.75rem)] font-medium leading-[1.06] tracking-tight text-[#FBF8F1]">
              {STUDIO_CONFIG.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#F4EFE4]/92">
              {STUDIO_CONFIG.subTagline}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0E3B2E] transition-colors duration-200 hover:bg-[#DFC282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F1] whitespace-nowrap cursor-pointer"
              >
                Book Your Appointment
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center rounded-sm border border-[#DFC282]/70 px-7 py-3.5 text-sm font-medium tracking-wide text-[#FBF8F1] transition-colors duration-200 hover:bg-[#FBF8F1]/12 hover:border-[#DFC282] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC282] whitespace-nowrap"
              >
                Explore Our Designs
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Introduction Band directly beneath Hero */}
      <div className="bg-[#F4EFE4] border-b border-[#DFD3BC] bg-jaali-subtle">
        <div className="mx-auto max-w-4xl px-6 py-12 text-center sm:px-10 sm:py-16">
          <LotusDivider tone="gold" className="mb-6" />
          <p className="font-serif-display text-2xl sm:text-3xl leading-snug text-[#0E3B2E] text-balance">
            Noor Mehendi Studio crafts timeless bridal, Arabic, and traditional Indian henna
            using fine natural ingredients and bespoke freehand artistry.
          </p>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#4D5E57]">
            <span>Bridal &amp; Engagement Artistry</span>
            <span aria-hidden="true" className="text-[#C5A059]">·</span>
            <span>Organic Natural Henna</span>
            <span aria-hidden="true" className="text-[#C5A059]">·</span>
            <span>Custom Family Packages</span>
            <span aria-hidden="true" className="text-[#C5A059]">·</span>
            <span>On-Location Sessions</span>
          </p>
        </div>
      </div>
    </section>
  );
};
