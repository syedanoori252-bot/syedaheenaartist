import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onRequestDesign: (serviceName: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onRequestDesign }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedItem =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section
      id="gallery"
      className="bg-[#FBF8F1] py-20 sm:py-24 lg:py-28 border-b border-[#EDE5D4]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9D7A36]">
              Design Portfolio
            </p>
            <h2 className="mt-3 font-serif-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#0E3B2E] text-balance">
              Signature Mehendi Gallery
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#4D5E57]">
              Browse full-hand bridal artistry, delicate back-hand mandalas, flowing Arabic
              vines, feet designs, and minimal engagement pieces.
            </p>
          </div>

          {/* Functional Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by Mehendi style"
            className="flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-[#DFD3BC] pb-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-3.5 py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm ${
                    isActive
                      ? 'font-semibold text-[#0E3B2E] after:absolute after:-bottom-[5px] after:left-0 after:right-0 after:h-[2px] after:bg-[#C5A059]'
                      : 'text-[#5A6B64] hover:text-[#0E3B2E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Bento Grid */}
        <div
          className={`mt-12 grid gap-6 ${
            filteredItems.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative overflow-hidden border border-[#DFD3BC] bg-[#0E3B2E] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F1] cursor-pointer ${
                activeCategory === 'All' && item.span === 'wide'
                  ? 'lg:col-span-2 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[360px]'
                  : 'aspect-[4/3] lg:h-[360px] lg:aspect-auto'
              }`}
              aria-label={`Inspect ${item.title}`}
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle gradient scrim for crisp readable caption */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08241C]/88 via-[#08241C]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DFC282]/50 bg-[#08241C]/55 text-[#FBF8F1] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs text-[#DFC282]">{item.category}</p>
                <h3 className="mt-1 font-serif-display text-2xl font-medium leading-tight text-[#FBF8F1]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#F4EFE4]/85">
                  {item.styleNote}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B15]/94 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#DFC282]/40 bg-[#0E3B2E] lg:flex-row"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFC282]/40 bg-[#08241C]/80 text-[#FBF8F1] transition-colors hover:bg-[#154B3B] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex-1 bg-[#08241C] min-h-[280px] sm:min-h-[420px] lg:min-h-[540px]">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="h-full w-full object-cover"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous design"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFC282]/40 bg-[#08241C]/75 text-[#FBF8F1] hover:bg-[#154B3B] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next design"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFC282]/40 bg-[#08241C]/75 text-[#FBF8F1] hover:bg-[#154B3B] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex w-full flex-col justify-between p-6 sm:p-8 lg:w-80 lg:shrink-0 border-t lg:border-t-0 lg:border-l border-[#DFC282]/25">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#DFC282]">
                  {selectedItem.category}
                </p>
                <h3 className="mt-2 font-serif-display text-3xl font-medium leading-tight text-[#FBF8F1]">
                  {selectedItem.title}
                </h3>
                <div className="my-5 h-px w-12 bg-[#DFC282]/60" />
                <p className="text-sm leading-relaxed text-[#F4EFE4]/85">
                  {selectedItem.styleNote}
                </p>
                <p className="mt-4 text-xs text-[#DFC282]/85 tabular-nums">
                  Photo {selectedIndex + 1} of {filteredItems.length}
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const matched = selectedItem.serviceMatch;
                    setSelectedIndex(null);
                    onRequestDesign(matched);
                  }}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-[#C5A059] px-5 py-3 text-sm font-semibold text-[#0E3B2E] transition-colors hover:bg-[#DFC282] cursor-pointer"
                >
                  Request Similar Design
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex w-full items-center justify-center rounded-sm border border-[#DFC282]/40 px-5 py-2.5 text-sm text-[#F4EFE4] transition-colors hover:bg-[#FBF8F1]/10 cursor-pointer"
                >
                  Back to Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
