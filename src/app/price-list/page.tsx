import Link from 'next/link';
import { ArrowLeft, CalendarDays, Gift, MessageCircle, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { BESPOKE_OFFERINGS, BOOKING_TERMS, DUNGEON_RATES } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export default function PriceListPage() {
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
              Tribute & Appointments
            </p>
            <h1 className="font-display text-4xl md:text-5xl mb-4">
              Price List
            </h1>
            <div className="w-14 h-px bg-accent mx-auto mb-6" />
            <p className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed text-muted-foreground">
              Sessions at my private dungeon in Hackney Downs, London start from{' '}
              <span className="text-foreground font-semibold">£400 per hour</span>, with
              preferential rates offered for longer appointments and established dynamics.
            </p>
          </header>

          {/* Private Dungeon Sessions Ledger */}
          <section className="mb-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="flex items-center gap-4 font-headline text-sm md:text-[15px] font-medium uppercase tracking-[0.16em]">
                Private Dungeon Sessions
                <span className="h-px w-10 bg-accent" />
              </h2>
              <span className="text-[10px] font-headline uppercase tracking-[0.2em] text-muted-foreground">
                In-Call · London
              </span>
            </div>

            <div className="border border-border bg-card shadow-sm divide-y divide-border">
              {DUNGEON_RATES.map((item) => (
                <div
                  key={item.duration}
                  className={`p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                    item.featured ? 'bg-accent/[0.04]' : ''
                  }`}
                >
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-normal text-foreground">
                        {item.duration}
                      </h3>
                      <span className="text-[10px] font-headline uppercase tracking-[0.2em] text-accent border border-accent/40 px-2.5 py-0.5">
                        {item.subtitle}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.note}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <span className="font-display text-2xl md:text-3xl text-accent">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Outcalls, Companionship & Online */}
          <section className="mb-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="flex items-center gap-4 font-headline text-sm md:text-[15px] font-medium uppercase tracking-[0.16em]">
                Extended, Outcalls & Online
                <span className="h-px w-10 bg-accent" />
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BESPOKE_OFFERINGS.map((offering) => (
                <div
                  key={offering.title}
                  className="border border-border bg-card p-6 md:p-7 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="text-[10px] font-headline uppercase tracking-[0.22em] text-accent">
                        {offering.tag}
                      </span>
                      <span className="font-display text-lg text-accent">
                        {offering.price}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl mb-3">{offering.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {offering.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Booking Terms & Deposits */}
          <section className="mb-16 border border-border bg-card p-7 md:p-10 shadow-sm">
            <div className="text-center mb-8">
              <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent mb-2">
                Important Details
              </p>
              <h2 className="font-display text-3xl">Deposits & Booking Terms</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BOOKING_TERMS.map((term) => (
                <div key={term.label} className="border border-border/80 p-5 bg-background/60">
                  <p className="text-[10px] font-headline uppercase tracking-[0.2em] text-muted-foreground mb-1">
                    {term.label}
                  </p>
                  <p className="font-display text-2xl text-accent mb-2">{term.value}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {term.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
              <p className="flex items-center gap-2 text-center sm:text-left">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                Initial contact must be formal, respectful and submissive with your preferred duration and interests.
              </p>
              <a
                href="https://throne.com/madamesmeralda"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 shrink-0 text-[11px] font-headline uppercase tracking-[0.18em] text-accent hover:underline underline-offset-4"
              >
                <Gift className="h-3.5 w-3.5" /> Throne Wishlist
              </a>
            </div>
          </section>

          {/* Enquiry CTA */}
          <section className="text-center border-t border-border pt-12">
            <h2 className="font-display text-3xl mb-3">Ready to Apply?</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8">
              Message me on WhatsApp with your application, preferred availability and
              session length to request a booking.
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
                <Link href="/rates">
                  <CalendarDays className="mr-2 h-4 w-4" /> Sessions & Limits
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
