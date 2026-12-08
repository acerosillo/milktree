// All site photos are hosted on acerosillo.com, in one folder per album:
//   https://acerosillo.com/madam/<album>/me1.jpg, me2.jpg, ...
// To add photos, upload the next numbered file (e.g. me3.jpg) and bump the album's count below.
export const IMAGE_BASE_URL = 'https://acerosillo.com/madam';

export const ALBUMS = {
  personal: { label: 'Personal', count: 2 },
  photoshoot: { label: 'Photoshoot', count: 2 },
  dungeon: { label: 'Dungeon', count: 16 },
} as const;

export type Album = keyof typeof ALBUMS;

export type GalleryImage = {
  id: string;
  album: Album;
  src: string;
  alt: string;
};

export const hostedImage = (album: Album, n: number) => `${IMAGE_BASE_URL}/${album}/${n}.jpg`;

const albumImages = (album: Album): GalleryImage[] =>
  Array.from({ length: ALBUMS[album].count }, (_, i) => ({
    id: `${album}-${i + 1}`,
    album,
    src: hostedImage(album, i + 1),
    alt: `Madam Esmeralda, ${ALBUMS[album].label.toLowerCase()} photo ${i + 1}`,
  }));

export const PERSONAL_IMAGES = albumImages('personal');
export const PHOTOSHOOT_IMAGES = albumImages('photoshoot');
export const DUNGEON_IMAGES = albumImages('dungeon');
export const GALLERY_IMAGES: GalleryImage[] = [...PHOTOSHOOT_IMAGES, ...PERSONAL_IMAGES, ...DUNGEON_IMAGES];

export const GALLERY_CATEGORIES: { id: Album | 'all'; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  ...(Object.keys(ALBUMS) as Album[]).map((id) => ({ id, label: ALBUMS[id].label })),
];

// Pick an image by index, wrapping around so pages never break while an album is small.
export const pickImage = (images: GalleryImage[], i: number) => images[i % images.length].src;
