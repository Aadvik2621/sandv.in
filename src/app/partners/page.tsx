import type { Metadata } from "next";
import { Award, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { partnerGroups, partnersIntro } from "@/content/partners";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Partners",
  description:
    "Our dedicated team comprises of competent people with extensive knowledge and experience. Meet the four partners of Sekaran & Venkatesh, Chartered Accountants, Chennai.",
  alternates: { canonical: "/partners" },
  openGraph: {
    title: "Our Partners | Sekaran & Venkatesh, Chartered Accountants",
    description: partnersIntro.body,
    url: "/partners",
  },
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="The Firm"
        title={partnersIntro.heading}
        standfirst={partnersIntro.body}
        crumbs={[{ label: "Our Partners" }]}
      />

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[88rem] px-gutter">
          {partnerGroups.map((group, gi) => (
            <div key={group.title} className={gi > 0 ? "mt-12 lg:mt-16" : ""}>
              <Reveal>
                <h2 className="eyebrow mb-8 text-amber-700 font-semibold tracking-wider">
                  {group.title}
                </h2>
              </Reveal>

              <RevealGroup as="ul" className="grid gap-6 md:grid-cols-2">
                {group.partners.map((p) => (
                  <RevealItem key={p.email} as="li">
                    <article className="group flex h-full flex-col rounded-2xl border border-rule bg-white p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-amber-500 hover:shadow-md">
                      {/* Monogram plate */}
                      <div className="mb-6 flex items-start justify-between gap-6">
                        <span
                          aria-hidden
                          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-amber-500/40 bg-amber-50 font-display text-xl font-bold text-navy-900 transition-colors duration-300 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-white"
                        >
                          {p.monogram}
                        </span>
                        <span className="eyebrow rounded-full bg-paper-2 px-3 py-1 text-xs text-amber-800 font-semibold">
                          {group.title}
                        </span>
                      </div>

                      <h3 className="font-display text-[length:var(--text-h4)] font-bold leading-tight text-navy-900">
                        {p.name}
                      </h3>

                      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-amber-700">
                        {p.qualification}
                      </p>

                      {p.honorary && (
                        <p className="mt-4 flex gap-3 text-xs leading-relaxed text-ink-3">
                          <Award
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                            aria-hidden
                          />
                          <span>{p.honorary}</span>
                        </p>
                      )}

                      <a
                        href={`mailto:${p.email}`}
                        className="mt-auto inline-flex items-center gap-2.5 pt-6 text-xs font-semibold text-navy-900 transition-colors hover:text-amber-700"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-amber-700" aria-hidden />
                        <span>{p.email}</span>
                      </a>
                    </article>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Firm history, drawn from the About Us copy ---- */}
      <section className="bg-paper-2 py-16 sm:py-20 lg:py-24 border-t border-rule">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow mb-6 text-amber-700 font-semibold tracking-wider">
                {about.heading}
              </p>
              <h2 className="text-[length:var(--text-display-3)] text-navy-900 font-bold">
                Three decades of practice
              </h2>
              <div className="mt-8">
                <Button href="/contact" variant="outline">
                  Contact Us
                </Button>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <div className="space-y-6">
                {about.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={0.05 * i}>
                    <p className="text-[0.98rem] leading-relaxed text-ink-2">
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
