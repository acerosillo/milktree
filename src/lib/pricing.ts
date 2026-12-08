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
    duration: '90 Minutes',
    subtitle: 'Extended Dungeon Session',
    price: 'Preferential Rate',
    note: 'Unhurried pacing with time for deeper power exchange, scene building and aftercare.',
  },
  {
    duration: '2 Hours',
    subtitle: 'Immersive Session',
    price: 'Preferential Rate',
    note: 'Ideal for elaborate roleplay, bondage, psychological play and multi-activity sessions.',
  },
  {
    duration: '3+ Hours',
    subtitle: 'Long-Form & Training',
    price: 'Preferential Rate',
    note: 'Bespoke extended training, intensive servitude or combined dinner and session bookings.',
  },
];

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
