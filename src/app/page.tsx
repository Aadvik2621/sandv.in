import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Megaphone,
  Users,
} from "lucide-react";
import Hero from "@/components/home/Hero";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { about, contact, homeTeasers } from "@/content/site";
import { homeServiceCards, services } from "@/content/services";

export const metadata: Metadata = {
  title: "Sekaran & Venkatesh | Chartered Accountants, Chennai",
  description:
    "The firm was established on 24th May 1990 and has 4 partners. Audit and Advisory, Tax Advisory and Management, Accounting Process Outsourcing and Management Consulting from Mylapore, Chennai.",
  alternates: { canonical: "/" },
};

const teaserIcons = {
  megaphone: Megaphone,
  calendar: CalendarDays,
  users: Users,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Teasers />
      <About />
      <Services />
      <ServiceIndex />
      <ContactStrip />
    </>
  );
}

/* ================================================================
   TEASERS — Whats New / Event Calender / Our Team
   Titles and body copy verbatim from the live home page.
   ================================================================ */

function Teasers() {
  return (
    <section className="relative z-10 -mt-px bg-paper">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <RevealGroup className="grid divide-y divide-rule border-b border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          {homeTeasers.map((t) => {
            const Icon = teaserIcons[t.icon];
            return (
              <RevealItem key={t.title}>
                <Link
                  href={t.href}
                  className="group flex h-full flex-col gap-4 p-8 transition-colors duration-500 hover:bg-paper-2 lg:p-10"
                >
                  <span className="grid h-11 w-11 place-items-center border border-amber-500/40 text-amber-700 transition-colors duration-500 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="font-display text-[1.4rem] font-semibold text-navy-900">
                    {t.title}
                  </h2>
                  <p className="text-[0.95rem] leading-relaxed text-ink-3">
                    {t.body}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors group-hover:text-amber-700">
                    Read
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ================================================================
   ABOUT — all four paragraphs, verbatim
   ================================================================ */

function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          {/* Image column, offset above the fold of the text */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-40 lg:self-start">
            <figure className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200"
                  alt="A modern meeting room set for a client discussion"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              {/* Overlapping stat plate. The -4 offset stays inside the page
                  gutter at every breakpoint, so it never forces a scrollbar. */}
              <figcaption className="absolute -bottom-8 -right-4 w-52 bg-amber-500 p-6 text-white sm:w-60 shadow-lg border-2 border-amber-600">
                <p className="font-display text-[2.5rem] font-bold leading-none text-white tnum">
                  1990
                </p>
                <p className="eyebrow mt-3 text-white/90 font-semibold">
                  Established 24th May
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7 lg:pt-4">
            <SectionHeading
              eyebrow="The Firm"
              title={about.heading}
              className="mb-10"
            />
            <div className="prose-sv space-y-6">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p
                    className={
                      i === 0
                        ? "text-[length:var(--text-lead)] leading-relaxed text-ink"
                        : undefined
                    }
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="mt-10">
                <Button href="/partners" variant="outline">
                  Meet Our Partners
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   OUR SERVICES — the two cards the live home page promotes
   ================================================================ */

/* ================================================================
   OUR SERVICES — restoring the original site card design & colors
   ================================================================ */

function Services() {
  return (
    <section id="services" className="bg-paper py-20 sm:py-24 lg:py-32 border-t border-rule">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          align="center"
          className="mb-14"
        />

        <RevealGroup className="grid gap-8 md:grid-cols-2">
          {homeServiceCards.map((card) => (
            <RevealItem key={card.title}>
              <article className="group flex h-full flex-col overflow-hidden border border-rule bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-amber-500">
                {/* Original signature golden-orange header banner */}
                <div className="bg-amber-500 px-6 py-5 sm:px-8 text-center">
                  <h3 className="font-sans text-base sm:text-lg font-bold tracking-wider text-white uppercase">
                    {card.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <ul className="space-y-4">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-2"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-8 pt-6 border-t border-rule text-center">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 border border-navy-900 px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors duration-300 hover:bg-amber-500 hover:border-amber-500 hover:text-white"
                    >
                      {card.cta}
                      <span className="sr-only"> about {card.title}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ================================================================
   SERVICE INDEX — numbered editorial rows, all eight service lines
   ================================================================ */

function ServiceIndex() {
  return (
    <section className="bg-paper-2 py-20 sm:py-24 lg:py-28 border-t border-rule">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <SectionHeading
          eyebrow="Full Index"
          title="Eight Service Lines"
          standfirst="Every discipline the firm practises, from statutory audit through to technology consulting."
          className="mb-14"
        />

        <RevealGroup as="ul" className="border-t border-rule bg-white shadow-sm border">
          {services.map((s, i) => (
            <RevealItem key={s.slug} as="li" y={14}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-rule p-6 transition-colors duration-300 hover:bg-amber-50 sm:grid-cols-[5rem_1fr_auto] sm:gap-8 sm:p-7"
              >
                <span className="eyebrow text-amber-600 font-bold tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[1.15rem] font-semibold text-navy-900 transition-colors duration-300 group-hover:text-amber-600 sm:text-[1.4rem]">
                    {s.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm text-ink-3">
                    {s.comingSoon ? s.items[0] : s.items.join(" · ")}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-600 sm:h-6 sm:w-6"
                  aria-hidden
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ================================================================
   CONTACT STRIP
   ================================================================ */

function ContactStrip() {
  return (
    <section className="bg-paper pb-20 sm:pb-24 lg:pb-28 pt-8">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <Reveal>
          <div className="relative overflow-hidden bg-amber-50 border-2 border-amber-500/60 p-8 sm:p-12 lg:p-16 shadow-sm">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-4 text-amber-700 font-semibold tracking-wider">
                  Get in touch
                </p>
                <h2 className="text-[length:var(--text-display-3)] text-navy-900 font-bold">
                  {contact.phoneNote}
                </h2>
                <p className="mt-4 max-w-md text-ink-2 leading-relaxed">
                  {contact.addressFooter}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <Button href="/query" variant="amber">
                  Raise a Query
                </Button>
                <Button href="/contact" variant="outline">
                  Contact Details
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
