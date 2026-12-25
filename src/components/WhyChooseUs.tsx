import React from 'react';
import { WHY_CHOOSE_US } from '../data/studioData';
import { LotusDivider } from './Ornaments';

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative bg-[#0E3B2E] bg-jaali-dark py-20 sm:py-24 lg:py-28 text-[#FBF8F1]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#DFC282]">
            The Noor Standard
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FBF8F1] text-balance">
            Why Brides &amp; Families Choose Us
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#F4EFE4]/84">
            Thoughtful preparation, natural ingredients, and unhurried artistry come together
            to make your Mehendi ceremony genuinely memorable.
          </p>
        </div>

        <LotusDivider tone="light" className="my-12 opacity-80" />

        {/* Hairline separated luxury 3x2 editorial grid */}
        <div className="grid grid-cols-1 border-t border-l border-[#DFC282]/25 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.index}
              className="border-b border-r border-[#DFC282]/25 p-7 sm:p-9 transition-colors duration-200 hover:bg-[#154B3B]/65"
            >
              <span className="font-serif-display text-2xl text-[#DFC282] tabular-nums">
                {item.index}.
              </span>
              <h3 className="mt-3 font-serif-display text-2xl font-medium leading-snug text-[#FBF8F1]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#F4EFE4]/82">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
