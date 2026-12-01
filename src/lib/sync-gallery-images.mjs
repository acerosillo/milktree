import fs from 'fs';
import path from 'path';

export const GALLERY_CATEGORIES = ['boudoir', 'photoshoot', 'personal'];
export const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

/**
 * Syncs image files from `src/images/<category>/` into `public/gallery-images/<category>/`
 * so Next.js can serve them in both `next dev` and static `output: 'export'` builds.
 */
export function syncGalleryImages(rootDir = process.cwd()) {
  const srcRoot = path.join(rootDir, 'src', 'images');
  const publicRoot = path.join(rootDir, 'public', 'gallery-images');

  if (!fs.existsSync(srcRoot)) {
    return {};
  }

  /** @type {Record<string, string[]>} */
  const discovered = {};
  let hasAnyImage = false;

  for (const category of GALLERY_CATEGORIES) {
    const srcDir = path.join(srcRoot, category);
    if (!fs.existsSync(srcDir)) {
      discovered[category] = [];
      continue;
    }

    const files = fs
      .readdirSync(srcDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

    discovered[category] = files;
    if (files.length > 0) {
      hasAnyImage = true;
    }
  }

  if (!hasAnyImage) {
    if (fs.existsSync(publicRoot)) {
      fs.rmSync(publicRoot, { recursive: true, force: true });
    }
    return discovered;
  }

  for (const category of GALLERY_CATEGORIES) {
    const srcDir = path.join(srcRoot, category);
    const destDir = path.join(publicRoot, category);
    const expectedFiles = new Set(discovered[category]);

    fs.mkdirSync(destDir, { recursive: true });

    // Remove stale files that were deleted from src/images/<category>
    for (const existing of fs.readdirSync(destDir, { withFileTypes: true })) {
      if (existing.isFile() && !expectedFiles.has(existing.name)) {
        fs.unlinkSync(path.join(destDir, existing.name));
      }
    }

    // Copy new or updated image files
    for (const file of expectedFiles) {
      const srcFile = path.join(srcDir, file);
      const destFile = path.join(destDir, file);
      const srcStat = fs.statSync(srcFile);
      const needsCopy =
        !fs.existsSync(destFile) ||
        fs.statSync(destFile).size !== srcStat.size ||
        fs.statSync(destFile).mtimeMs < srcStat.mtimeMs;

      if (needsCopy) {
        fs.copyFileSync(srcFile, destFile);
      }
    }
  }

  return discovered;
}

// Allow running directly via `node src/lib/sync-gallery-images.mjs`
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  syncGalleryImages();
}
