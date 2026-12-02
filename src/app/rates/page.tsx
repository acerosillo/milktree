import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';

import { MessageCircle, ChevronDown } from 'lucide-react';
import { SITE } from '@/lib/site';


const INTEREST_CATEGORIES = [
  {
    name: "Bondage & Restraint",
    interests: [
      "Bondage",
      "Chastity & Key Holding",
      "Gimp",
      "Human Furniture",
      "Imprisonment",
      "Kidnap",
      "Mummification",
      "Stress Positions",
      "Suspension",
      "Tie & Tease",
    ],
  },
  {
    name: "Discipline & Impact",
    interests: [
      "Ball Busting",
      "Bastinado",
      "CBT",
      "Corporal Punishment",
      "Impact Play",
      "Slapping",
      "Spanking",
      "Trampling",
    ],
  },
  {
    name: "Power & Control",
    interests: [
      "Denial",
      "Domestic Slavery",
      "Financial Domination",
      "Humiliation",
      "Objectification",
      "Orgasm Control",
      "Servitude",
      "Slave & Master",
      "SPH",
    ],
  },
  {
    name: "Fetishes & Sensory",
    interests: [
      "Armpits",
      "Boots, High Heels & Thigh Highs",
      "Electrics",
      "Foot Fetish",
      "Lingerie, Latex & Leather",
      "Medical Fetish",
      "Nipple Play / NT",
      "Sensory Deprivation",
      "Sensory Play",
      "Smothering",
      "Spit",
      "Sweat",
      "Tickling",
      "Watersports",
    ],
  },
  {
    name: "Roleplay & Fantasy",
    interests: [
      "Age Play",
      "CFNM",
      "CNC",
      "Feminisation",
      "Forced Bi",
      "Intox",
      "Pet Play",
      "Roleplay",
      "Sissification",
    ],
  },
  {
    name: "Additional Interests",
    interests: [
      "Anal Play",
      "CEI",
      "Dildo Sucking",
      "Fetishes",
      "Filming",
      "Fisting/Footing",
      "Hand Relief",
      "JOI",
      "Pegging",
      "Rough Body Play",
      "Sounding",
      "Wanking Machine",
    ],
  },
];

function InterestsAccordion() {
  return (
    <div className="border-t border-border">
      {INTEREST_CATEGORIES.map((category, index) => (
        <details
          key={category.name}
          className="group border-b border-border"
        >
          <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div>
              <h3 className="font-display text-lg transition-colors group-hover:text-accent">
                {category.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {category.interests.length} interests
              </p>
            </div>

            <ChevronDown
              className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
              strokeWidth={1.5}
            />
          </summary>

          <div className="pb-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {category.interests.map((interest) => (
              <div
                key={interest}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <span className="h-1 w-1 rounded-full bg-accent shrink-0" />
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}



export default function RatesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 py-24">
        <div className="container max-w-4xl">

          {/* Page Header */}
          <div className="text-center mb-16">
            <p className="text-[11px] font-headline uppercase tracking-[0.3em] text-accent mb-3">
              Sessions
            </p>
            <h1 className="font-display text-4xl md:text-5xl mb-4">
              My Kinks & Specialities
            </h1>
            <div className="w-14 h-px bg-accent mx-auto mb-6" />
            <p className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed text-muted-foreground">
              Below is a comprehensive list of my kinks, fetishes and specialities.
              I genuinely enjoy everything I offer, and every session is tailored
              to your individual interests and desires.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Booking arrangements, prices and personal limits can be found below.
            </p>
          </div>

          {/* Equipment Link */}
          <div className="flex justify-center mb-14">
            <Button
              asChild
              variant="outline"
              className="rounded-none border-accent font-headline uppercase tracking-[0.18em] text-[11px] h-12 px-7"
            >
              <a href="https://madamesmeralda.com/equipment-list/" target="_blank" rel="noopener noreferrer">
                View Full Equipment List
              </a>
            </Button>
          </div>

          {/* Interests */}
          {/* <section className="mb-20">
            <div className="text-center mb-8">
              <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent mb-2">
                Explore My Interests
              </p>
              <h2 className="font-display text-3xl mb-3">
                Kinks & Fetishes
              </h2>
              <p className="text-sm text-muted-foreground">
                A selection of the experiences and specialities I offer.
              </p>
            </div>

            {(() => {
              const interests = [
                "Age Play",
                "Anal Play",
                "Armpits",
                "Ball Busting",
                "Bastinado",
                "Bondage",
                "Boots, High Heels & Thigh Highs",
                "CBT",
                "CEI",
                "CFNM",
                "Chastity & Key Holding",
                "CNC",
                "Corporal Punishment",
                "Denial",
                "Dildo Sucking",
                "Domestic Slavery",
                "Electrics",
                "Feminisation",
                "Fetishes",
                "Filming",
                "Financial Domination",
                "Fisting & Footing",
                "Foot Fetish",
                "Forced Bi",
                "Gimp",
                "Hand Relief",
                "Human Furniture",
                "Humiliation",
                "Impact Play",
                "Imprisonment",
                "Intox",
                "JOI",
                "Kidnap",
                "Lingerie, Latex & Leather",
                "Medical Fetish",
                "Mummification",
                "Nipple Play / NT",
                "Objectification",
                "Orgasm Control",
                "Pegging",
                "Pet Play",
                "Roleplay",
                "Rough Body Play",
                "Sensory Deprivation",
                "Sensory Play",
                "Servitude",
                "Sissification",
                "Slapping",
                "Slave & Master",
                "Smothering",
                "Spanking",
                "SPH",
                "Spit",
                "Stress Positions",
                "Suspension",
                "Sweat",
                "Tickling",
                "Tie & Tease",
                "Trampling",
                "Sounding",
                "Wanking Machine",
                "Watersports",
              ];

              return (
                <div className="border border-border bg-card shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
                    {interests.map((interest, index) => (
                      <div
                        key={interest}
                        className={`flex items-center gap-3 px-5 py-4 text-sm ${index % 3 !== 0 ? "" : ""
                          }`}
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{interest}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            <div className="text-center mt-8">
              <a
                href="https://madamesmeralda.com/equipment-list/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-headline uppercase tracking-[0.18em] text-accent hover:underline underline-offset-4"
              >
                View My Full Equipment List →
              </a>
            </div>
          </section> */}

          <InterestsAccordion />

          {/* Pricing */}
          <section className="border-y border-border py-14 mb-14">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent mb-3">
                Private Appointments
              </p>
              <h2 className="font-display text-3xl mb-5">
                Sessions & Pricing
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground mb-7">
                Sessions at my private dungeon start from
                <span className="text-foreground font-semibold"> £400 per hour</span>,
                with preferential rates available for longer bookings.
              </p>
              <Button
                asChild
                className="rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-headline uppercase tracking-[0.18em] text-[11px] h-12 px-7"
              >
                <a href="https://madamesmeralda.com/price-list/" target="_blank" rel="noopener noreferrer">
                  View Full Price List
                </a>
              </Button>
            </div>
          </section>

          {/* Content */}
          <section className="text-center mb-16">
            <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent mb-3">
              Exclusive Content
            </p>
            <h2 className="font-display text-3xl mb-4">
              My OnlyFans
            </h2>
            <p className="max-w-xl mx-auto text-sm leading-relaxed text-muted-foreground mb-6">
              Explore my exclusive content, videos and more through my OnlyFans page.
            </p>
            <a
              href="https://onlyfans.com/madam_esmeralda/c5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-headline uppercase tracking-[0.18em] text-accent hover:underline underline-offset-4"
            >
              Visit My OnlyFans →
            </a>
          </section>

          {/* Limits */}
          <section className="border border-border bg-card p-7 md:p-10 mb-16">
            <div className="text-center mb-6">
              <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent mb-3">
                Important Information
              </p>
              <h2 className="font-display text-3xl">
                Personal Limits
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground text-center max-w-2xl mx-auto">
              I only offer activities that I genuinely enjoy. My boundaries are
              important, and I am always clear about what is and isn't available.
            </p>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm font-medium text-center mb-3">
                My hard limits include:
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground text-center max-w-xl mx-auto">
                Any physical contact with my body other than my feet. This also
                excludes intimate worship, oral activities, vanilla sex, wrestling
                and smoking.
              </p>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-5">
              Please respect these boundaries when making an enquiry.
            </p>
          </section>

          {/* Booking Arrangements */}
          <section className="mb-12">
            <div className="text-center mb-10">
              <p className="text-[10px] font-headline uppercase tracking-[0.25em] text-accent mb-3">
                Make An Appointment
              </p>
              <h2 className="font-display text-3xl mb-4">
                Booking Arrangements
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
                All booking enquiries should be made via WhatsApp. Please include
                your application and preferred availability so we can discuss
                your requirements and arrange a suitable appointment.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-10">
              <div className="border border-border p-6">
                <h3 className="font-display text-xl mb-3">
                  In-Person Bookings
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A 50% bank transfer deposit is required to secure your appointment.
                  The remaining balance is payable when we meet.
                </p>
              </div>

              <div className="border border-border p-6">
                <h3 className="font-display text-xl mb-3">
                  Online Bookings
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Full payment is required in advance for all online bookings.
                </p>
              </div>
            </div>

            <div className="text-center border-t border-border pt-8">
              <h3 className="font-display text-xl mb-3">
                Private Dungeon Appointments
              </h3>
              <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8">
                For sessions at my private dungeon, the full address and detailed
                photographic directions will be provided on the day of your appointment.
              </p>

              <Button
                asChild
                className="rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-headline uppercase tracking-[0.18em] text-[11px] h-12 px-8"
              >
                <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              </Button>

              <p className="text-xs text-muted-foreground mt-5">
                I look forward to hearing from you.
              </p>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}
