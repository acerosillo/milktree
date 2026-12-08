export type RateItem = {
  duration: string;
  subtitle: string;
  price: string;
  note: string;
  featured?: boolean;
};

export type OfferingCard = {
  title: string;
  tag: string;
  price: string;
  description: string;
};

// Update prices here as needed (e.g. replace 'Preferential Rate' or 'Upon Application' with exact £ amounts).

export const DUNGEON_RATES: RateItem[] = [
  {
    duration: '1 Hour',
    subtitle: 'Private Dungeon Session',
    price: '£400',
    note: 'Focused introductory or single-theme session at my private Hackney Downs dungeon.',
    featured: true,
  },
  {
    duration: '1 Hour + Dinner',
    subtitle: 'Session & Social Time',
    price: '£650',
    note: 'Private dungeon session followed by dinner and relaxed social time.',
  },
  {
    duration: '2 Hours',
    subtitle: 'Extended Dungeon Session',
    price: '£700',
    note: 'An extended session with time for immersive experiences, scene building and aftercare.',
  },
  {
    duration: '3 Hours',
    subtitle: 'Immersive Session',
    price: '£1,000',
    note: 'A longer booking with additional time for elaborate roleplay and bespoke experiences.',
  },
  {
    duration: '8 Hours',
    subtitle: 'Extended Experience',
    price: '£2,000',
    note: 'An extended booking including dedicated social time.',
  },
  {
    duration: '24 Hours',
    subtitle: 'Overnight Experience',
    price: '£3,000',
    note: 'A 24-hour booking with caged sleeping at the private dungeon or accommodation at a 5-star hotel.',
  },
];

export const LAST_MINUTE_SURCHARGE = {
  label: 'Last-Minute Bookings',
  price: '£150',
  note: 'Last-minute sessions are available subject to availability, with an additional £150 surcharge.',
};


export const BESPOKE_OFFERINGS: OfferingCard[] = [
  {
    title: 'London Outcalls',
    tag: 'Hotel & Residence',
    price: 'Upon Application',
    description:
      'Available at discreet central London hotels or private residences. Travel and minimum booking durations apply.',
  },
  {
    title: 'Dinner & Social Dates',
    tag: 'Companionship',
    price: 'Upon Application',
    description:
      'For vetted submissives seeking to build mutual respect and long-term rapport over dinner before or alongside a session.',
  },
  {
    title: 'Online Sessions',
    tag: 'Remote Domination',
    price: 'Upon Application',
    description:
      'Live video sessions, remote tasks, chastity check-ins and online servitude. Full payment is required in advance.',
  },
  {
    title: 'Bespoke Filming & Content',
    tag: 'Custom Requests',
    price: 'Upon Application',
    description:
      'Custom clips and specialised fetishes tailored to your interests, or explore existing exclusives on OnlyFans.',
  },
];

export const BOOKING_TERMS = [
  {
    label: 'In-Person Bookings',
    value: '50% Deposit',
    detail: 'A 50% bank transfer deposit is required to secure your appointment, with the balance due on arrival.',
  },
  {
    label: 'Online Bookings',
    value: '100% Advance',
    detail: 'Full payment is required in advance prior to confirming any online session or remote arrangement.',
  },
  {
    label: 'Location',
    value: 'Hackney Downs',
    detail: 'Near Rectory Road Overground (direct from Liverpool Street). Full address and directions sent on the day.',
  },
];
