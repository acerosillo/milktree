import { PERSONAL_IMAGES, PHOTOSHOOT_IMAGES, pickImage } from './images';

// Shared contact details and opening hours used across the site.
export const SITE = {
  name: 'Madam Esmeralda',
  url: 'https://madamesmeralda.com',
  tagline: 'Dominatrix, companion and authentic BDSM power dynamics.',
  email: 'hello@madamesmeralda.com',
  phone: '+44 (0) 20 7946 0123',
  onlyFansUrl: 'https://onlyfans.com/madam_esmeralda/c5',
  whatsappUrl: 'https://wa.me/442079460123',
  instagramUrl: 'https://www.instagram.com/madam_esmeralda2',
  instagramHandle: 'madam_esmeralda2',
  address: ['34 Barking Rd, London E16 1EQ', 'Hackney Downs, London'],
  heroVideo: 'https://video.wixstatic.com/video/53937d_200fea536e0a463b9e795bf592722371/1080p/mp4/file.mp4',
};

// Indexed by Date.getDay(): 0 = Sunday. `null` means closed.
export const OPENING_HOURS: ({ open: string; close: string } | null)[] = [
  { open: '8:00am', close: '7:00pm' },
  null,
  { open: '7:30am', close: '8:00pm' },
  { open: '7:30am', close: '8:00pm' },
  { open: '7:30am', close: '8:00pm' },
  { open: '7:30am', close: '8:00pm' },
  { open: '7:30am', close: '8:00pm' },
];

// TODO: placeholder prices and timings, replace with the real delivery rates.
export const DELIVERY_RATES = [
  { name: 'Collect from the Boutique', time: 'Ready same day', price: 'Free' },
  { name: 'London Courier', time: 'Same or next day', price: '£12' },
  { name: 'UK Standard', time: '3–5 working days', price: '£4.95' },
  { name: 'UK Express', time: 'Next working day', price: '£9.95' },
  { name: 'International', time: '5–10 working days', price: 'From £18' },
];

export type VideoItem = {
  id?: string;
  title: string;
  src?: string;
  poster?: string;
  instagramUrl?: string;
  embedUrl?: string;
};

export const FEATURED_VIDEOS: VideoItem[] = [
  {
    id: 'reel-1',
    title: 'Boudoir & Power Dynamics',
    src: SITE.heroVideo,
    poster: pickImage(PHOTOSHOOT_IMAGES, 0),
    instagramUrl: 'https://www.instagram.com/reel/DVI_g2CCEvs/',
  },
  {
    id: 'reel-2',
    title: 'Dominance & Psychological Play',
    src: SITE.heroVideo,
    poster: pickImage(PERSONAL_IMAGES, 0),
    instagramUrl: 'https://www.instagram.com/madam_esmeralda2',
  },
  {
    id: 'reel-3',
    title: 'Curated Encounters & London Sessions',
    src: SITE.heroVideo,
    poster: pickImage(PHOTOSHOOT_IMAGES, 1),
    instagramUrl: 'https://www.instagram.com/madam_esmeralda2',
  },
];
