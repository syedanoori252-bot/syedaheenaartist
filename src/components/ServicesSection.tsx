import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { ServiceArtPlate } from './Ornaments';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="bg-[#F4EFE4] py-20 sm:py-24 lg:py-28 border-b border-[#DFD3BC]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9D7A36]">
            Our Services
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#0E3B2E] text-balance">
            Curated Mehendi Artistry for Every Occasion
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4D5E57]">
            Explore our complete range of bridal, festive, and contemporary henna offerings.
            Select any service below to begin your personalized booking inquiry.
          </p>
        </div>

        {/* Responsive 4-column desktop / 2-column tablet / 1-column mobile grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border border-[#DFD3BC] bg-[#FBF8F1] transition-transform duration-300 ease-out hover:-translate-y-1"
            >
              {/* Card Media */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#DFD3BC] bg-[#EDE5D4]">
                {service.image ? (
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt ?? service.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <ServiceArtPlate
                    variant={service.artworkVariant ?? 'baby-shower'}
                  />
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-[#6B7872] tabular-nums">
                  <span className="font-medium text-[#9D7A36]">{service.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.duration}</span>
                </div>

                <h3 className="mt-2.5 font-serif-display text-2xl font-medium leading-snug text-[#0E3B2E]">
                  {service.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4D5E57]">
                  {service.description}
                </p>

                <p className="mt-4 text-xs text-[#6B7872]">{service.highlights}</p>

                <div className="mt-auto pt-5 border-t border-[#EDE5D4]">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="inline-flex w-full items-center justify-between text-sm font-semibold text-[#0E3B2E] transition-colors hover:text-[#9D7A36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm py-1 cursor-pointer"
                  >
                    <span>Book {service.name.includes('Packages') ? 'Package' : 'Service'}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
