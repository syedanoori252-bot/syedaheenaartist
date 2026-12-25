export const STUDIO_CONFIG = {
  businessName: 'Noor Mehendi Studio',
  tagline: 'Where Art Meets Tradition',
  subTagline: 'Making Your Special Moments Beautiful with the Art of Mehendi.',
  // Replace this placeholder WhatsApp number (country code + number, digits only)
  whatsappNumber: '919876543210',
  displayPhone: '+91 98765 43210',
  email: 'hello@noormehendistudio.example',
  instagramHandle: '@noormehendistudio',
  instagramUrl: 'https://instagram.com/noormehendistudio.example',
  location: 'Your City, State · Available for Home & Destination Weddings',
  hours: 'Tuesday – Sunday · 10:00 AM to 7:30 PM',
  isContactPlaceholder: true,
};

export const IMAGES = {
  heroBridal: '/src/assets/images/hero_bridal_mehendi_1798191012846.jpg',
  arabic: '/src/assets/images/service_arabic_mehendi_1798191013360.jpg',
  traditional: '/src/assets/images/service_traditional_bridal_1798191013332.jpg',
  backhand: '/src/assets/images/gallery_backhand_mehendi_1798191014719.jpg',
  feet: '/src/assets/images/gallery_feet_mehendi_1798191012972.jpg',
  minimal: '/src/assets/images/gallery_minimal_mehendi_1798191015847.jpg',
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: string;
  duration: string;
  description: string;
  highlights: string;
  image?: string;
  imageAlt?: string;
  artworkVariant?: 'baby-shower' | 'family-package';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bridal-mehendi',
    index: '01',
    name: 'Bridal Mehendi',
    category: 'Signature',
    duration: '5–8 Hours',
    description:
      'Heirloom full-arm and feet bridal compositions featuring fine-line lotuses, peacocks, wedding motifs, and bespoke storytelling tailored to your ceremony.',
    highlights: 'Custom bridal story · Natural henna paste',
    image: IMAGES.heroBridal,
    imageAlt: 'Intricate full-hand bridal Mehendi over deep emerald silk dupatta',
  },
  {
    id: 'arabic-mehendi',
    index: '02',
    name: 'Arabic Mehendi',
    category: 'Flowing',
    duration: '1–2 Hours',
    description:
      'Graceful sweeping vines, shaded rose petals, and bold floral silhouettes framed with balanced negative space for effortless festive elegance.',
    highlights: 'Rich shading · Modern floral trails',
    image: IMAGES.arabic,
    imageAlt: 'Flowing Arabic floral vine Mehendi on palm and wrist',
  },
  {
    id: 'traditional-indian',
    index: '03',
    name: 'Traditional Indian Mehendi',
    category: 'Heritage',
    duration: '3–5 Hours',
    description:
      'Classic symmetrical Rajasthani and Mughal artistry woven with intricate jaali latticework, royal elephants, paisley borders, and dense micro-detailing.',
    highlights: 'Full coverage · Symmetrical palms',
    image: IMAGES.traditional,
    imageAlt: 'Overhead symmetrical Rajasthani bridal Mehendi with elephants and peacocks',
  },
  {
    id: 'engagement-mehendi',
    index: '04',
    name: 'Engagement Mehendi',
    category: 'Ceremony',
    duration: '2–3 Hours',
    description:
      'Refined centerpiece mandalas, dainty wrist cuffs, and lacy finger patterns crafted to frame your engagement ring and wedding portraits beautifully.',
    highlights: 'Ring-focused · Front & back hands',
    image: IMAGES.backhand,
    imageAlt: 'Symmetrical back-hand mandala engagement Mehendi with antique gold ring',
  },
  {
    id: 'baby-shower-mehendi',
    index: '05',
    name: 'Baby Shower Mehendi',
    category: 'Celebration',
    duration: '2–3 Hours',
    description:
      'Joyful, gentle designs celebrating new beginnings with blooming lotuses, cradle motifs, and delicate keepsake lettering prepared with pure organic henna.',
    highlights: 'Skin-gentle paste · Custom keepsakes',
    artworkVariant: 'baby-shower',
  },
  {
    id: 'party-mehendi',
    index: '06',
    name: 'Party Mehendi',
    category: 'Festive',
    duration: '20–45 Min / Guest',
    description:
      'Expressive floral bands, festive mandalas, and striking back-hand patterns suited for sangeet nights, Eid, Diwali, and celebratory gatherings.',
    highlights: 'Fast-flowing artistry · Group friendly',
    image: IMAGES.feet,
    imageAlt: 'Festive lotus and anklet-inspired Mehendi beside jasmine blossoms',
  },
  {
    id: 'minimal-mehendi',
    index: '07',
    name: 'Minimal Mehendi',
    category: 'Modern',
    duration: '45–75 Min',
    description:
      'Airy contemporary henna defined by whisper-thin botanical leaves, tiny crescent accents, and crisp geometric finger caps for understated sophistication.',
    highlights: 'Fine-line aesthetic · Open skin space',
    image: IMAGES.minimal,
    imageAlt: 'Modern minimalist Mehendi with fine botanical leaves and crescent moon',
  },
  {
    id: 'family-packages',
    index: '08',
    name: 'Family Mehendi Packages',
    category: 'Group Booking',
    duration: 'Flexible Sessions',
    description:
      'Coordinated on-location henna sessions for mothers, sisters, bridesmaids, and wedding guests, thoughtfully paced so everyone celebrates comfortably.',
    highlights: 'Bridal party coordination · Dedicated artists',
    artworkVariant: 'family-package',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Full-Hand Bridal'
  | 'Back-Hand'
  | 'Arabic'
  | 'Traditional'
  | 'Feet'
  | 'Engagement';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Full-Hand Bridal',
  'Back-Hand',
  'Arabic',
  'Traditional',
  'Feet',
  'Engagement',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  styleNote: string;
  serviceMatch: string;
  image: string;
  alt: string;
  span?: 'wide' | 'standard';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-full-bridal',
    title: 'Royal Emerald Bridal Full-Hand',
    category: 'Full-Hand Bridal',
    styleNote: 'Peacock & lotus jaali detailing · Forearm coverage',
    serviceMatch: 'Bridal Mehendi',
    image: IMAGES.heroBridal,
    alt: 'Full-hand royal bridal Mehendi resting over emerald green silk dupatta',
    span: 'wide',
  },
  {
    id: 'gal-arabic',
    title: 'Shaded Rose Arabic Vine',
    category: 'Arabic',
    styleNote: 'Organic diagonal flow · Chestnut natural stain',
    serviceMatch: 'Arabic Mehendi',
    image: IMAGES.arabic,
    alt: 'Arabic floral vine Mehendi with shaded roses and gold bangle',
    span: 'standard',
  },
  {
    id: 'gal-traditional',
    title: 'Rajasthani Heritage Symmetry',
    category: 'Traditional',
    styleNote: 'Mirrored palms · Elephants & micro-checks',
    serviceMatch: 'Traditional Indian Mehendi',
    image: IMAGES.traditional,
    alt: 'Traditional Rajasthani symmetrical bridal Mehendi on ivory linen',
    span: 'standard',
  },
  {
    id: 'gal-backhand',
    title: 'Lotus Mandala Back-Hand',
    category: 'Back-Hand',
    styleNote: 'Centered medallion · Lace fingertip trails',
    serviceMatch: 'Engagement Mehendi',
    image: IMAGES.backhand,
    alt: 'Delicate back-hand mandala Mehendi with antique gold jewelry',
    span: 'standard',
  },
  {
    id: 'gal-feet',
    title: 'Payal Bridal Feet Design',
    category: 'Feet',
    styleNote: 'Lotus crown & scalloped anklet borders',
    serviceMatch: 'Bridal Mehendi',
    image: IMAGES.feet,
    alt: 'Bridal feet Mehendi with lotus motifs and antique gold payal anklets',
    span: 'standard',
  },
  {
    id: 'gal-engagement',
    title: 'Crescent & Fine Botanical Engagement',
    category: 'Engagement',
    styleNote: 'Minimalist fine-line leaves · Modern aesthetic',
    serviceMatch: 'Minimal Mehendi',
    image: IMAGES.minimal,
    alt: 'Modern minimal engagement Mehendi with delicate botanical leaves and crescent',
    span: 'wide',
  },
];

export interface AdvantageItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: AdvantageItem[] = [
  {
    index: '01',
    title: 'Creative & Unique Designs',
    description:
      'Every composition is drawn freehand with thoughtful flow so no two bridal or festive sets ever feel copied.',
  },
  {
    index: '02',
    title: 'Beautiful Detailing',
    description:
      'Crisp fine-line petals, delicate shading, and harmonious symmetry that photograph vividly from every angle.',
  },
  {
    index: '03',
    title: 'Personalized Designs',
    description:
      'Incorporate couple initials, wedding dates, architectural motifs, or meaningful floral symbols seamlessly into your henna.',
  },
  {
    index: '04',
    title: 'Professional Service',
    description:
      'Punctual arrival, serene workspace setup, fresh hand-mixed natural henna cones, and attentive aftercare guidance.',
  },
  {
    index: '05',
    title: 'Customer Satisfaction',
    description:
      'Dedicated pre-event consultations ensure design density, stain expectations, and session timing align smoothly with your plans.',
  },
  {
    index: '06',
    title: 'Special Bridal Packages',
    description:
      'Curated packages combining full bridal hands, feet, touch-up guidance, and coordinated family or bridesmaid sessions.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  occasion: string;
  city: string;
  rating: number;
  quote: string;
}

export const DEMO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Aisha Rahman',
    occasion: 'Bridal Mehendi',
    city: 'Sample Review',
    rating: 5,
    quote:
      'Every lotus and peacock motif felt balanced and deeply personal. The color matured into a rich mahogany tone right in time for our wedding ceremony, and the session felt calm from start to finish.',
  },
  {
    id: 'test-2',
    name: 'Priya Nair',
    occasion: 'Engagement Mehendi',
    city: 'Sample Review',
    rating: 5,
    quote:
      'I wanted an understated back-hand mandala that complemented my heirloom ring without overwhelming it. Noor Mehendi Studio translated my reference ideas into a clean, delicate design.',
  },
  {
    id: 'test-3',
    name: 'Meera Kapoor',
    occasion: 'Family Mehendi Package',
    city: 'Sample Review',
    rating: 5,
    quote:
      'Booking our entire bridal party together made the evening effortless. From flowing Arabic trails for my cousins to full traditional palms for my mother, every guest left delighted.',
  },
];

export const EVENT_TYPES = [
  'Wedding / Bridal',
  'Engagement / Roka',
  'Sangeet / Mehendi Night',
  'Baby Shower / Godh Bharai',
  'Festive Celebration (Eid / Diwali / Karwa Chauth)',
  'Private Party / Gathering',
  'Other Special Occasion',
];

export function buildWhatsAppUrl(message: string): string {
  const digits = STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
