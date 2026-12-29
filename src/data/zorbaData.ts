export interface EventOffering {
  id: string;
  name: string;
  description: string;
  atmosphere: string;
  format: string;
}

export interface SignatureItem {
  id: string;
  name: string;
  image: string;
  category: string;
  shortNote: string;
  description: string;
  highlights: string[];
  isAfterHours?: boolean;
  veilLabel?: string;
}

export interface GalleryFrame {
  id: string;
  image: string;
  caption: string;
  subtitle: string;
  spanClass: string;
}

export const ZORBA_CONTACT = {
  businessName: 'Zorba Lounge and Restaurant',
  shortName: 'ZORBA',
  address: 'Plot 13 Malcolm X Avenue, Kololo, Kampala',
  neighborhood: 'Kololo, Kampala',
  phoneDisplay: '+256 774 034108',
  phoneHref: 'tel:+256774034108',
  whatsappHref: 'https://wa.me/256774034108',
  instagramHandle: '@zorba_kla',
  instagramHref: 'https://instagram.com/zorba_kla',
};

export const HERO_LOUNGE_IMAGE =
  '/src/assets/images/nocturne_hero_fireplace_1798546046502.jpg';
export const EVENTS_PORTRAIT_IMAGE =
  '/src/assets/images/ember_room_portrait_1798546045900.jpg';

export const EVENT_OFFERINGS: EventOffering[] = [
  {
    id: 'after-hours-events',
    name: 'After-Hours Events',
    description:
      'As the evening deepens in Kololo, Zorba shifts effortlessly from dinner service into a warm, events-led after-hours lounge built for unhurried nights.',
    atmosphere: 'After-Hours Lounge',
    format: 'Table & Lounge Reservations',
  },
  {
    id: 'private-hire',
    name: 'Private Hire',
    description:
      'Reserve intimate lounge zones or host exclusive private evenings with dedicated hospitality, custom table layouts, and curated food and cocktail service.',
    atmosphere: 'Exclusive Spaces',
    format: 'Bespoke Group Hosting',
  },
  {
    id: 'curated-nights',
    name: 'Curated Music Nights',
    description:
      'Events-led evenings shaped by deep, atmospheric soundscapes and candlelit tables where conversation flows naturally late into the night.',
    atmosphere: 'Sound & Ambience',
    format: 'Evening & Late-Night Sessions',
  },
  {
    id: 'private-dinners',
    name: 'Private Dinners',
    description:
      'Gather guests around softly lit tables for unhurried dinner service, shared plates, and crafted pours tailored for memorable Kampala evenings.',
    atmosphere: 'Upscale Dining',
    format: 'Intimate & Group Tables',
  },
  {
    id: 'cocktail-gatherings',
    name: 'Cocktail Gatherings',
    description:
      'Host evening receptions, launches, or celebratory toasts anchored by our bar team’s signature cocktails, classic spirits, and small plates.',
    atmosphere: 'Bar & Lounge',
    format: 'Hosted Receptions',
  },
  {
    id: 'celebrations',
    name: 'Celebrations & Tables',
    description:
      'Mark birthdays, milestones, and weekend gatherings with reserved lounge seating, attentive table service, and a refined after-hours atmosphere.',
    atmosphere: 'Milestone Evenings',
    format: 'WhatsApp Table Booking',
  },
];

export const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: 'herb-glazed-chicken',
    name: 'Herb-Glazed Chicken',
    image: '/src/assets/images/dish_herb_chicken_1798546049050.jpg',
    category: 'Signature Plate',
    shortNote: 'Tender pan-seared chicken finished with fragrant herb cream and charred greens.',
    description:
      'A comforting yet refined evening main featuring golden seared chicken breast dressed in a smooth, aromatic herb cream sauce alongside lightly charred seasonal greens.',
    highlights: [
      'Pan-seared chicken breast',
      'Velvety garden-herb cream finish',
      'Charred seasonal vegetables',
      'Prepared fresh for evening dining',
    ],
  },
  {
    id: 'crisp-skin-salmon',
    name: 'Crisp-Skin Salmon',
    image: '/src/assets/images/dish_salmon_mash_1798546048996.jpg',
    category: 'Signature Plate',
    shortNote: 'Seared salmon over silky citrus-kissed potato purée with a bright golden finish.',
    description:
      'Delicately crisped salmon served over smooth, buttery lemon-infused mash and finished with a warm citrus glaze and fresh herbs for a balanced, unhurried dinner course.',
    highlights: [
      'Crisp-skin seared salmon fillet',
      'Silky citrus-infused potato mash',
      'Warm savory glaze & fresh herbs',
      'Pairs naturally with chilled lounge pours',
    ],
  },
  {
    id: 'roasted-chicken-medley',
    name: 'Roasted Chicken Medley',
    image: '/src/assets/images/dish_roasted_medley_1798546050133.jpg',
    category: 'Evening Kitchen',
    shortNote: 'Slow-roasted chicken served with caramelized seasonal roots, crisp herbs, and rich jus.',
    description:
      'Richly roasted cuts paired with honey-caramelized root vegetables, glazed shallots, and a deeply savory pan reduction crafted for relaxed candlelit dining.',
    highlights: [
      'Golden oven-roasted chicken',
      'Caramelized seasonal root vegetables',
      'Aromatic crisp herbs & pan jus',
      'Ideal for unhurried evening tables',
    ],
  },
  {
    id: 'after-hours-selection',
    name: 'After-Hours Selection',
    image: '/src/assets/images/dish_secret_plate_1798546052024.jpg',
    category: 'Late-Night Lounge',
    shortNote: 'Chef’s late-evening plates and signature cocktails crafted for after-hours tables.',
    description:
      'A rotating late-night selection of rich small plates, seared cuts, and handcrafted signature cocktails designed to accompany Zorba’s after-hours lounge sessions in Kololo.',
    highlights: [
      'Curated late-evening kitchen plates',
      'Signature house cocktails & classic pours',
      'Crafted for shared lounge tables',
      'Enquire on WhatsApp for tonight’s offering',
    ],
    isAfterHours: true,
    veilLabel: 'After-Hours Selection',
  },
];

export const COCKTAIL_HIGHLIGHTS = [
  {
    name: 'House Signature Cocktails',
    note: 'Balanced botanical, smoked, and citrus-forward pours shaken and stirred to order.',
  },
  {
    name: 'Classic Spirits & Reserves',
    note: 'Curated whiskies, aged rums, gins, and fine wines served over clear ice at the bar or table.',
  },
  {
    name: 'Zero-Proof Botanicals',
    note: 'Layered house-made infusions, spiced citrus tonics, and refreshing alcohol-free lounge pours.',
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'lounge-hearth',
    image: HERO_LOUNGE_IMAGE,
    caption: 'The Lounge',
    subtitle: 'Warm candlelit tables and unhurried Kololo evenings',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'after-hours-glow',
    image: EVENTS_PORTRAIT_IMAGE,
    caption: 'After-Hours Ambience',
    subtitle: 'Events-led nights bathed in warm ambient light',
    spanClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'evening-plates',
    image: '/src/assets/images/dish_herb_chicken_1798546049050.jpg',
    caption: 'Signature Kitchen',
    subtitle: 'Thoughtfully plated dishes crafted for evening dining',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'coastal-course',
    image: '/src/assets/images/dish_salmon_mash_1798546048996.jpg',
    caption: 'Dinner & Pours',
    subtitle: 'Refined flavors paired with handcrafted cocktails',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'late-night-table',
    image: '/src/assets/images/dish_secret_plate_1798546052024.jpg',
    caption: 'Late-Night Tables',
    subtitle: 'Small plates and shared pours well into the night',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
];

export const EVENING_RHYTHM = [
  { phase: 'Evening Dining', detail: 'Signature plates & curated table service' },
  { phase: 'Lounge & Bar', detail: 'Handcrafted cocktails & classic spirits' },
  { phase: 'After-Hours', detail: 'Events-led nights & private table hosting' },
];
