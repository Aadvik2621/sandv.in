import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { utilityPages, utilityBySlug } from "@/content/utilities";

export function generateStaticParams() {
  return utilityPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = utilityBySlug(slug);
  if (!page) return {};

  return {
    title: page.title,
    description: `${page.title} — reference tables maintained in the Knowledge Bank of Sekaran & Venkatesh, Chartered Accountants, Chennai.`,
    alternates: { canonical: `/knowledge/utilities/${page.slug}` },
    openGraph: {
      title: `${page.title} | Sekaran & Venkatesh, Chartered Accountants`,
      description: `${page.title} — Knowledge Bank reference tables.`,
      url: `/knowledge/utilities/${page.slug}`,
    },
  };
}

export default async function UtilityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = utilityBySlug(slug);
  if (!page) notFound();

  const others = utilityPages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <PageHero
        eyebrow="Knowledge Bank · Utilities"
        title={page.title}
        crumbs={[{ label: "Knowledge Bank" }, { label: page.title }]}
      />

      <section className="bg-paper py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <Reveal>
            <div
              className="reference"
              dangerouslySetInnerHTML={{ __html: page.html }}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-12 border-l border-amber-500/50 pl-5 text-sm leading-relaxed text-ink-3">
              These rates and tables are provided for general reference. Confirm
              the position applicable to your circumstances with the firm before
              acting on them.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---- Other utilities ---- */}
      <section className="bg-paper-2 py-14 sm:py-16 lg:py-20 border-t border-rule">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <p className="eyebrow mb-8 text-amber-700 font-semibold tracking-wider">
            More utilities
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/knowledge/utilities/${p.slug}`}
                  className="group flex min-h-16 items-center justify-between gap-4 border border-rule bg-white px-6 py-4 text-[0.92rem] text-navy-900 shadow-sm transition-all duration-300 hover:border-amber-500 hover:text-amber-600 hover:shadow-md"
                >
                  <span>{p.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-600"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
