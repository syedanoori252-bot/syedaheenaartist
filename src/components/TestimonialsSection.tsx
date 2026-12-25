import React from 'react';
import { Star } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/studioData';
import { CornerFiligree, LotusDivider } from './Ornaments';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="bg-[#F4EFE4] py-20 sm:py-24 lg:py-28 border-b border-[#DFD3BC]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9D7A36]">
            Kind Words
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#0E3B2E] text-balance">
            Customer Reflections
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#5A6B64]">
            Demo content · Sample testimonials displayed for preview purposes. Replace with verified
            client reviews after your events.
          </p>
        </div>

        <LotusDivider tone="gold" className="my-10 opacity-75" />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="relative flex flex-col justify-between border border-[#DFD3BC] bg-[#FBF8F1] p-7 sm:p-8"
            >
              <CornerFiligree position="tl" color="#C5A059" />
              <CornerFiligree position="br" color="#C5A059" />

              <div>
                <div
                  className="flex items-center gap-1 text-[#C5A059]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 font-serif-display text-xl sm:text-[1.35rem] leading-relaxed text-[#1B2B25] italic">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-[#EDE5D4] pt-4">
                <p className="font-medium text-[#0E3B2E]">{review.name}</p>
                <p className="mt-0.5 text-xs text-[#6B7872]">
                  {review.occasion}
                  <span aria-hidden="true" className="mx-1.5 text-[#C5A059]">·</span>
                  {review.city}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
