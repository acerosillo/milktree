import path from 'path';
import { PRODUCTS, type Category, type Product } from '@/lib/products';
import { GALLERY_CATEGORIES, syncGalleryImages } from '@/lib/sync-gallery-images.mjs';

const DEFAULT_FEATURED_IDS = ['1', '2', '9', '5', '13', '14'];

function formatTitleFromFilename(filename: string): string {
  const base = path.parse(filename).name;
  // Strip optional ordering prefix like "01-" or "1_"
  const cleaned = base.replace(/^\d+[-_\s]+/, '').replace(/[-_]+/g, ' ').trim();
  const label = cleaned || base;
  return label.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Loads gallery items automatically from `src/images/{boudoir,photoshoot,personal}`.
 * Falls back to `PRODUCTS` in `src/lib/products.ts` until local images are added.
 */
export function getGalleryItems(): Product[] {
  const discovered = syncGalleryImages();
  const localItems: Product[] = [];

  for (const category of GALLERY_CATEGORIES as Category[]) {
    const files = discovered[category] || [];
    files.forEach((filename, index) => {
      localItems.push({
        id: `${category}-${index + 1}`,
        name: formatTitleFromFilename(filename),
        price: 0,
        category,
        description: '',
        attributes: [],
        images: [`/gallery-images/${category}/${encodeURIComponent(filename)}`],
      });
    });
  }

  return localItems.length > 0 ? localItems : PRODUCTS;
}

/**
 * Selects up to `limit` featured items for the homepage gallery preview,
 * balancing across categories when local images are present.
 */
export function getFeaturedGalleryItems(limit = 6): Product[] {
  const items = getGalleryItems();

  if (items === PRODUCTS) {
    return DEFAULT_FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
      (p): p is Product => Boolean(p)
    );
  }

  if (items.length <= limit) {
    return items;
  }

  const byCategory = GALLERY_CATEGORIES.map((category) =>
    items.filter((item) => item.category === category)
  );
  const featured: Product[] = [];
  let round = 0;

  while (featured.length < limit) {
    let addedInRound = false;
    for (const group of byCategory) {
      if (round < group.length && featured.length < limit) {
        featured.push(group[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return featured;
}
