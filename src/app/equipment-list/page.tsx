import Link from 'next/link';
import { ArrowLeft, CalendarDays, Gift, Images, MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { EQUIPMENT_CATEGORIES } from '@/lib/equipment';
import { SITE } from '@/lib/site';

export default function EquipmentListPage() {
  const featured = EQUIPMENT_CATEGORIES.filter((c) => c.featured);
  const auxiliary = EQUIPMENT_CATEGORIES.filter((c) => !c.featured);

  return (
    <>
      <Navbar />
      <main className="flex-1 py-24">
        <div className="container max-w-4xl">
          <div className="mb-10">
            <Link
              href="/rates"
              className="inline-flex items-center gap-2 text-[11px] font-headline uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Sessions
            </Link>
          </div>

          {/* Header */}
          <header className="text-center mb-16">
            <p className="text-[11px] font-headline uppercase tracking-[0.3em] text-accent mb-3">
              The Dungeon
            </p>
            <h1 className="font-display text-4xl md:text-5xl mb-4">
              Equipment List
            </h1>
            <div className="w-14 h-px bg-accent mx-auto mb-6" />
            <p className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed text-muted-foreground">
              My private Hackney Downs dungeon is equipped with custom bondage furniture,
              suspension rigging and an extensive selection of specialist BDSM toys and restraints.
            </p>
          </header>

          {/* Signature Furniture & Rigging */}
          <section className="mb-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="flex items-center gap-4 font-headline text-sm md:text-[15px] font-medium uppercase tracking-[0.16em]">
                Signature Furniture & Rigging
                <span className="h-px w-10 bg-accent" />
              </h2>
              <span className="text-[10px] font-headline uppercase tracking-[0.2em] text-muted-foreground">
                Hackney Downs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featured.map((category) => (
                <div
                  key={category.title}
                  className="border border-border bg-card p-6 md:p-8 shadow-sm flex flex-col"
                >
                  <span className="text-[10px] font-headline uppercase tracking-[0.22em] text-accent mb-2">
                    {category.tag}
                  </span>
                  <h3 className="font-display text-2xl mb-3">{category.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {category.description}
                  </p>
                  <ul className="space-y-3 mt-auto pt-5 border-t border-border">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-foreground/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Toys, Restraints & Wardrobe */}
          <section className="mb-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="flex items-center gap-4 font-headline text-sm md:text-[15px] font-medium uppercase tracking-[0.16em]">
                Restraints, Toys & Wardrobe
                <span className="h-px w-10 bg-accent" />
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {auxiliary.map((category) => (
                <div
                  key={category.title}
                  className="border border-border bg-card p-6 md:p-7 shadow-sm flex flex-col"
                >
                  <span className="text-[10px] font-headline uppercase tracking-[0.22em] text-accent mb-2">
                    {category.tag}
                  </span>
                  <h3 className="font-display text-2xl mb-2">{category.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                    {category.description}
                  </p>
                  <ul className="space-y-2.5 mt-auto pt-4 border-t border-border">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Dungeon Gallery & Wishlist Callout */}
          <section className="mb-16 border border-border bg-card p-7 md:p-10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left max-w-xl">
              <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent">
                Customise Our Pleasure
              </p>
              <h2 className="font-display text-2xl md:text-3xl">
                Growing My Dungeon Collection
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Gifting me is a wise way to get into my head — choose a new toy or piece of
                equipment from my Throne wishlist to personalise our session.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <Button
                asChild
                variant="outline"
                className="rounded-none border-accent font-headline uppercase tracking-[0.18em] text-[10px] h-11 px-5"
              >
                <a href="https://throne.com/madamesmeralda" target="_blank" rel="noopener noreferrer">
                  <Gift className="mr-2 h-3.5 w-3.5" /> Throne Wishlist
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-none border-border font-headline uppercase tracking-[0.18em] text-[10px] h-11 px-5"
              >
                <Link href="/gallery?category=dungeon">
                  <Images className="mr-2 h-3.5 w-3.5" /> Dungeon Gallery
                </Link>
              </Button>
            </div>
          </section>

          {/* Enquiry CTA */}
          <section className="text-center border-t border-border pt-12">
            <h2 className="font-display text-3xl mb-3">Request a Session</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8">
              If there is specific equipment you would like incorporated into your session,
              include it respectfully in your WhatsApp application.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                className="rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-headline uppercase tracking-[0.18em] text-[11px] h-12 px-7"
              >
                <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> Enquire on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-none border-accent font-headline uppercase tracking-[0.18em] text-[11px] h-12 px-7"
              >
                <Link href="/price-list">
                  <CalendarDays className="mr-2 h-4 w-4" /> View Price List
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
