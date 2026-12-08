"use client";

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { ALBUMS, GALLERY_CATEGORIES, GALLERY_IMAGES, type GalleryImage } from '@/lib/images';
import { SITE } from '@/lib/site';
import { cn } from '@/lib/utils';

function GalleryContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  // Follow ?category= changes from links elsewhere on the site (e.g. the footer).
  useEffect(() => setActiveCategory(categoryParam), [categoryParam]);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter(img => img.album === activeCategory);
  }, [activeCategory]);

  return (
    <div className="container py-16">
      <header className="mb-14 text-center">
        <p className="text-[11px] font-headline uppercase tracking-[0.3em] text-accent mb-3">Photos</p>
        <h1 className="font-display text-4xl md:text-5xl mb-4">Gallery</h1>
        <div className="h-px w-14 bg-accent mx-auto" />
        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "text-[11px] font-headline uppercase tracking-[0.25em] pb-1 border-b transition-all",
                activeCategory === cat.id
                  ? "text-foreground border-accent"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          No photos in this album yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img) => (
            <button
              key={img.id}
              onClick={() => setSelected(img)}
              className="group relative aspect-[4/5] overflow-hidden bg-muted text-left"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl gap-0 overflow-hidden rounded-none p-0">
          {selected && (
            <div className="flex flex-col">
              <div className="relative h-[75vh] bg-black">
                <Image src={selected.src} alt={selected.alt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-contain" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <DialogTitle className="font-display text-xl font-normal">{ALBUMS[selected.album].label}</DialogTitle>
                  <DialogDescription className="sr-only">{selected.alt}</DialogDescription>
                </div>
                <Button asChild className="rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-headline uppercase tracking-[0.18em] text-[11px] h-11 px-6">
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle /> Enquire on WhatsApp</a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-[60vh]">
        <Suspense fallback={<div className="container py-20 text-center">Loading gallery...</div>}>
          <GalleryContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
