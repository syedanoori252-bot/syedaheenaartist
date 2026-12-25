import React from 'react';

interface DividerProps {
  tone?: 'gold' | 'emerald' | 'light';
  className?: string;
}

/** Delicate Indian lotus & diamond hairline section divider */
export const LotusDivider: React.FC<DividerProps> = ({ tone = 'gold', className = '' }) => {
  const stroke =
    tone === 'light'
      ? '#DFC282'
      : tone === 'emerald'
      ? '#0E3B2E'
      : '#C5A059';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20 opacity-50"
        style={{ backgroundColor: stroke }}
      />
      <svg
        width="38"
        height="22"
        viewBox="0 0 38 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M19 2C21.5 6 24 8.8 24 12.2C24 15.2 21.8 17.5 19 18C16.2 17.5 14 15.2 14 12.2C14 8.8 16.5 6 19 2Z"
          stroke={stroke}
          strokeWidth="1.15"
        />
        <path
          d="M19 18C14.5 17.4 10.2 14.5 8.5 9.8C12 9.4 14.5 11 16 13.8"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M19 18C23.5 17.4 27.8 14.5 29.5 9.8C26 9.4 23.5 11 22 13.8"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <circle cx="19" cy="11.5" r="1.6" fill={stroke} />
        <circle cx="4" cy="11" r="1.2" fill={stroke} opacity="0.65" />
        <circle cx="34" cy="11" r="1.2" fill={stroke} opacity="0.65" />
      </svg>
      <span
        className="h-px w-12 sm:w-20 opacity-50"
        style={{ backgroundColor: stroke }}
      />
    </div>
  );
};

/** Subtle SVG corner filigree bracket for framed luxury cards */
export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}> = ({ position, color = '#C5A059' }) => {
  const transforms: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 -scale-x-100',
    bl: 'bottom-2.5 left-2.5 -scale-y-100',
    br: 'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${transforms[position]} opacity-70`}
    >
      <path d="M1 16V4C1 2.34 2.34 1 4 1H16" stroke={color} strokeWidth="1" />
      <path d="M4.5 9.5C4.5 6.5 6.5 4.5 9.5 4.5" stroke={color} strokeWidth="0.9" />
      <circle cx="4.5" cy="4.5" r="1.2" fill={color} />
    </svg>
  );
};

/** Bespoke decorative botanical mandala plates for secondary service cards */
export const ServiceArtPlate: React.FC<{
  variant: 'baby-shower' | 'family-package';
}> = ({ variant }) => {
  if (variant === 'baby-shower') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EDE5D4] bg-jaali-subtle">
        <CornerFiligree position="tl" color="#9D7A36" />
        <CornerFiligree position="tr" color="#9D7A36" />
        <CornerFiligree position="bl" color="#9D7A36" />
        <CornerFiligree position="br" color="#9D7A36" />
        <div className="flex flex-col items-center text-center px-6">
          <svg
            width="136"
            height="136"
            viewBox="0 0 136 136"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="transition-transform duration-500 ease-out group-hover:scale-105"
          >
            <circle cx="68" cy="68" r="56" stroke="#C5A059" strokeWidth="0.9" strokeDasharray="3 4" />
            <circle cx="68" cy="68" r="46" stroke="#0E3B2E" strokeWidth="1" opacity="0.65" />
            <path
              d="M68 24C74 36 81 42 81 56C81 65 75 72 68 74C61 72 55 65 55 56C55 42 62 36 68 24Z"
              stroke="#0E3B2E"
              strokeWidth="1.2"
              fill="#FBF8F1"
              fillOpacity="0.65"
            />
            <path
              d="M68 74C54 72 41 63 36 49C46 47 54 53 58 61"
              stroke="#9D7A36"
              strokeWidth="1.15"
              fill="none"
            />
            <path
              d="M68 74C82 72 95 63 100 49C90 47 82 53 78 61"
              stroke="#9D7A36"
              strokeWidth="1.15"
              fill="none"
            />
            <path
              d="M42 86C50 96 60 101 68 101C76 101 86 96 94 86"
              stroke="#0E3B2E"
              strokeWidth="1.2"
            />
            <circle cx="68" cy="54" r="3" fill="#C5A059" />
            <circle cx="68" cy="88" r="2.2" fill="#0E3B2E" />
            <circle cx="52" cy="84" r="1.7" fill="#C5A059" />
            <circle cx="84" cy="84" r="1.7" fill="#C5A059" />
            <circle cx="68" cy="109" r="2" fill="#9D7A36" />
          </svg>
          <span className="mt-2 font-serif-display text-lg tracking-wide text-[#0E3B2E]">
            Blessings &amp; New Beginnings
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E3B2E] bg-jaali-dark">
      <CornerFiligree position="tl" color="#DFC282" />
      <CornerFiligree position="tr" color="#DFC282" />
      <CornerFiligree position="bl" color="#DFC282" />
      <CornerFiligree position="br" color="#DFC282" />
      <div className="flex flex-col items-center text-center px-6">
        <svg
          width="148"
          height="136"
          viewBox="0 0 148 136"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        >
          <circle cx="74" cy="68" r="46" stroke="#DFC282" strokeWidth="1" opacity="0.85" />
          <circle cx="74" cy="68" r="36" stroke="#DFC282" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.75" />
          <circle cx="74" cy="68" r="22" stroke="#DFC282" strokeWidth="1" opacity="0.9" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 74 68)`}>
              <path
                d="M74 26C78 34 80 39 74 46C68 39 70 34 74 26Z"
                stroke="#DFC282"
                strokeWidth="0.95"
                fill="#DFC282"
                fillOpacity="0.14"
              />
              <circle cx="74" cy="18" r="1.4" fill="#DFC282" />
            </g>
          ))}
          <circle cx="74" cy="68" r="5" fill="#DFC282" />
          <path d="M18 68H26" stroke="#DFC282" strokeWidth="1" opacity="0.6" />
          <path d="M122 68H130" stroke="#DFC282" strokeWidth="1" opacity="0.6" />
        </svg>
        <span className="mt-2 font-serif-display text-lg tracking-wide text-[#DFC282]">
          Bridal Party &amp; Family Suites
        </span>
      </div>
    </div>
  );
};
