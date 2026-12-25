import React from 'react';
import { IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { CornerFiligree, LotusDivider } from './Ornaments';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#FBF8F1] py-20 sm:py-24 lg:py-28 border-b border-[#EDE5D4]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Framed Editorial Image */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] sm:min-h-[440px] border border-[#DFD3BC] bg-[#F4EFE4] p-3 sm:p-4">
              <div className="relative h-full w-full overflow-hidden">
                <SafeImage
                  src={IMAGES.traditional}
                  alt="Overhead symmetrical Rajasthani bridal Mehendi crafted by Noor Mehendi Studio"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <CornerFiligree position="tl" color="#9D7A36" />
              <CornerFiligree position="br" color="#9D7A36" />
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9D7A36]">
              About Noor Mehendi Studio
            </p>
            <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] text-[#0E3B2E] text-balance">
              Rooted in Heritage, Drawn for Your Celebration
            </h2>
            <div className="my-6 h-px w-16 bg-[#C5A059]" aria-hidden="true" />

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#35463F]">
              <p>
                Founded with a lifelong passion for traditional Indian Mehendi art, Noor Mehendi
                Studio approaches every pair of hands as a living canvas. Each line, lotus petal,
                and shaded paisley honors centuries of ceremonial craft while embracing the grace
                and comfort of modern celebrations.
              </p>
              <p>
                Whether you envision heirloom Rajasthani bridal patterns rich with personal
                motifs or airy contemporary designs for an intimate engagement, every appointment
                receives unhurried attention to detail, balanced symmetry, and fresh aromatic
                henna prepared for a deep natural stain.
              </p>
              <p>
                From intimate baby showers and festive gatherings to multi-day wedding suites,
                we thoughtfully customize every design to complement your attire, jewelry, and
                the story you wish to celebrate.
              </p>
            </div>

            {/* Horizontal Editorial Craft Pillars */}
            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#DFD3BC] pt-7 sm:grid-cols-3">
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-[#0E3B2E]">
                  Traditional Passion
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D5E57]">
                  Classic Indian, Mughal, and Arabic vocabularies drawn cleanly by hand.
                </p>
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-[#0E3B2E]">
                  Fine Detailing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D5E57]">
                  Crisp linework, delicate shading, and harmonious symmetry across palms and feet.
                </p>
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-[#0E3B2E]">
                  Tailored Occasions
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D5E57]">
                  Bespoke designs adapted for brides, families, engagements, and festive events.
                </p>
              </div>
            </div>
          </div>
        </div>

        <LotusDivider tone="gold" className="mt-20 opacity-75" />
      </div>
    </section>
  );
};
