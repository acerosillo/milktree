# Gallery Images

Drop your image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`) directly into the matching category folder:

- `src/images/boudoir/`
- `src/images/photoshoot/`
- `src/images/personal/`

That's it — images placed in these folders are **automatically wired up** into both the Gallery (`/gallery`) and the Featured Gallery section on the homepage (`/`), with titles derived from the filenames (optional numeric prefixes like `01-` or `02_` control ordering and are hidden from the title).

If all three folders are empty, the site falls back to the placeholder gallery items in `src/lib/products.ts`.
