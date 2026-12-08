export type EquipmentCategory = {
  title: string;
  tag: string;
  description: string;
  items: string[];
  featured?: boolean;
};

// Update or expand your Hackney Downs dungeon inventory below.
export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    title: 'Bondage Furniture & Fixtures',
    tag: 'Signature Pieces',
    description:
      'Heavy-duty leather and steel fixtures built into my private Hackney Downs dungeon for restraint, posture training and worship.',
    featured: true,
    items: [
      'Leather Upright Bondage Throne',
      'Leather Facedown Bondage Bench',
      'Standing Bondage Cage (with top section)',
    ],
  },
  {
    title: 'Suspension & Rigging',
    tag: 'Aerial & Sling',
    description:
      'Dedicated overhead rigging and specialised harnesses for full or partial suspension and inverted restraint.',
    featured: true,
    items: [
      '5-Point Rigging Frame',
      'Lie-Down Bondage Swing Sling',
      'Sitting Harness Attachment for Swings',
      'Inverted Ankle Cuffs',
      'Horizontal Suspension Suit',
    ],
  },
  {
    title: 'Restraints & Sensory Deprivation',
    tag: 'Control',
    description:
      'Tools for immobilisation, breath/sight restriction, chastity and prolonged teasing.',
    items: [
      'Leather cuffs, collars & spreader bars',
      'Bondage rope, hogties & restraint straps',
      'Chastity cages & key-holding locks',
      'Blindfolds, hoods & gags',
      'Mummification wraps & sleep sacks',
    ],
  },
  {
    title: 'Impact & Discipline',
    tag: 'Corporal',
    description:
      'A curated range of impact instruments from light warm-up sensations to strict punishment.',
    items: [
      'Leather paddles & tawse',
      'Riding crops & riding whips',
      'Single-tail & multi-tail floggers',
      'Rattan & acrylic canes',
      'Bastinado & foot punishment tools',
    ],
  },
  {
    title: 'Medical, Electrics & Specialist',
    tag: 'Clinical & Tech',
    description:
      'Specialist equipment for intense sensation play, clinical roleplay and forced orgasm or denial.',
    items: [
      'Electro-play & violet wand kit',
      'Medical fetish & sounding instruments',
      'Wanking / milking machine',
      'Strap-on, pegging & dildo collection',
      'Clamps, weights & sensory tools',
    ],
  },
  {
    title: 'Wardrobe & Footwear',
    tag: 'Fetish Attire',
    description:
      'Styled to order for worship, roleplay scenes and aesthetic domination.',
    items: [
      'Signature heels, boots & thigh-highs',
      'Latex, leather & bespoke lingerie',
      'Sissification & roleplay attire',
      'Gimp & pet-play accessories',
    ],
  },
];
