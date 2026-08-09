import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { whatsNewHeadlines } from "@/content/whatsnew";
import { homeTeasers } from "@/content/site";

export const metadata: Metadata = {
  title: "Whats New",
  description:
    "Professional updates on GST, RBI, income tax and corporate compliance, carried by Sekaran & Venkatesh, Chartered Accountants, Chennai.",
  alternates: { canonical: "/whats-new" },
  openGraph: {
    title: "Whats New | Sekaran & Venkatesh, Chartered Accountants",
    description: homeTeasers[0].body,
    url: "/whats-new",
  },
};

export default function WhatsNewPage() {
  return (
    <>
      <PageHero
        eyebrow="Updates"
        title="What's New"
        standfirst={homeTeasers[0].body}
        crumbs={[{ label: "Whats New" }]}
      />

      <section className="bg-paper py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <RevealGroup as="ul" className="border-t border-rule">
            {whatsNewHeadlines.map((h, i) => (
              <RevealItem key={h} as="li" y={12}>
                <article className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-rule py-5 transition-colors duration-300 hover:bg-paper-2 sm:grid-cols-[5rem_1fr] sm:gap-8 sm:py-6">
                  <span className="eyebrow text-navy-300 tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="min-w-0 break-words text-[1rem] font-normal leading-snug text-ink transition-colors duration-300 group-hover:text-navy-900 sm:text-[1.15rem]">
                    {h}
                  </h2>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
