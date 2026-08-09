import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import GenericCalculator from "@/components/knowledge/GenericCalculator";
import HraCalculator from "@/components/knowledge/HraCalculator";
import GstCalculator from "@/components/knowledge/GstCalculator";
import IncomeTaxCalculator from "@/components/knowledge/IncomeTaxCalculator";
import TdsCalculator from "@/components/knowledge/TdsCalculator";
import { calculators, calculatorBySlug } from "@/content/calculators";

export function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calc = calculatorBySlug(slug);
  if (!calc) return {};

  const description =
    calc.intro ??
    `${calc.title} from the Knowledge Bank of Sekaran & Venkatesh, Chartered Accountants, Chennai.`;

  return {
    title: calc.title,
    description,
    alternates: { canonical: `/knowledge/calculators/${calc.slug}` },
    openGraph: {
      title: `${calc.title} | Sekaran & Venkatesh, Chartered Accountants`,
      description,
      url: `/knowledge/calculators/${calc.slug}`,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = calculatorBySlug(slug);
  if (!calc) notFound();

  const others = calculators.filter((c) => c.slug !== calc.slug);

  return (
    <>
      <PageHero
        eyebrow="Knowledge Bank · Calculators"
        title={calc.title}
        standfirst={calc.intro}
        crumbs={[{ label: "Knowledge Bank" }, { label: calc.navLabel }]}
      />

      <section className="bg-paper py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <Reveal>
            {calc.custom === "hra" ? (
              <HraCalculator />
            ) : calc.custom === "gst" ? (
              <GstCalculator />
            ) : calc.custom === "income-tax" ? (
              <IncomeTaxCalculator />
            ) : calc.custom === "tds" ? (
              <TdsCalculator />
            ) : (
              <GenericCalculator spec={calc} />
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-14 border-l border-amber-500/50 pl-5 text-sm leading-relaxed text-ink-3">
              This calculator is provided for general guidance. Confirm the
              position applicable to your circumstances with the firm before
              acting on the result.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---- Other calculators ---- */}
      <section className="bg-paper-2 py-14 sm:py-16 lg:py-20 border-t border-rule">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <p className="eyebrow mb-8 text-amber-700 font-semibold tracking-wider">
            More calculators
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/knowledge/calculators/${c.slug}`}
                  className="group flex min-h-16 items-center justify-between gap-4 border border-rule bg-white px-6 py-4 text-[0.92rem] text-navy-900 shadow-sm transition-all duration-300 hover:border-amber-500 hover:text-amber-600 hover:shadow-md"
                >
                  <span>{c.navLabel}</span>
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
