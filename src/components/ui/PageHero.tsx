import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export type Crumb = { label: string; href?: string };

/**
 * Inner-page masthead: navy field, editorial eyebrow, oversized display
 * title, breadcrumb. Deliberately asymmetric — the title sits on the
 * left eight columns with the standfirst dropping below the baseline.
 */
export default function PageHero({
  eyebrow,
  title,
  standfirst,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  standfirst?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-paper-2 border-b border-rule pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[36rem] border-l border-amber-500/20 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[88rem] px-gutter">
        {crumbs.length > 0 && (
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                <li>
                  <Link href="/" className="inline-block py-1.5 transition-colors hover:text-amber-700">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-2">
                    <ChevronRight className="h-3 w-3 text-navy-300" aria-hidden />
                    {c.href ? (
                      <Link
                        href={c.href}
                        className="inline-block py-1.5 transition-colors hover:text-amber-700"
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-navy-900 font-medium">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        )}

        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {eyebrow && (
              <Reveal>
                <p className="eyebrow mb-6 text-amber-700 font-semibold tracking-wider">
                  {eyebrow}
                </p>
              </Reveal>
            )}
            <Reveal delay={0.06}>
              <h1 className="text-[length:var(--text-display-2)] text-navy-900">
                {title}
              </h1>
            </Reveal>
          </div>

          {standfirst && (
            <Reveal delay={0.14} className="lg:col-span-4 lg:self-end">
              <p className="border-l-2 border-amber-500 pl-6 text-[length:var(--text-lead)] leading-relaxed text-ink-2">
                {standfirst}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
