import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calculator, FileText, Landmark, Link2, Scale, Table2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { calculators } from "@/content/calculators";
import { utilityPages } from "@/content/utilities";
import { navigation } from "@/content/navigation";

export const metadata: Metadata = {
  title: "Knowledge Bank",
  description:
    "Calculators, utilities, bulletins, Acts, Rules, Forms and links maintained by Sekaran & Venkatesh, Chartered Accountants, Chennai.",
  alternates: { canonical: "/knowledge" },
  openGraph: {
    title: "Knowledge Bank | Sekaran & Venkatesh, Chartered Accountants",
    description:
      "Calculators, utilities, bulletins, Acts, Rules, Forms and links for tax and corporate compliance.",
    url: "/knowledge",
  },
};

const knowledgeBank = navigation.find((n) => n.label === "Knowledge Bank");

/** The reference sections that resolve to the legacy library. */
const referenceIcons: Record<string, typeof Scale> = {
  Bulletins: FileText,
  Links: Link2,
  Acts: Scale,
  Rules: Landmark,
  Forms: FileText,
};

export default function KnowledgePage() {
  const reference = (knowledgeBank?.children ?? []).filter(
    (c) => c.label !== "Calculators" && c.label !== "Utilities",
  );

  const countLeaves = (nodes: typeof reference): number =>
    nodes.reduce(
      (n, c) => n + (c.children?.length ? countLeaves(c.children) : 1),
      0,
    );

  return (
    <>
      <PageHero
        eyebrow="Reference"
        title="Knowledge Bank"
        standfirst="Calculators, rate tables, statutes, rules and forms for tax and corporate compliance."
        crumbs={[{ label: "Knowledge Bank" }]}
      />

      {/* ---- Calculators ---- */}
      <Section
        eyebrow="Interactive"
        title="Calculators"
        icon={Calculator}
        count={calculators.length}
      >
        <RevealGroup as="ul" className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((c, i) => (
            <RevealItem key={c.slug} as="li">
              <Link
                href={`/knowledge/calculators/${c.slug}`}
                className="group flex h-full flex-col justify-between gap-6 bg-paper p-7 transition-colors duration-500 hover:bg-paper-2"
              >
                <span className="eyebrow text-amber-700 tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex items-end justify-between gap-4">
                  <span className="font-display text-[1.15rem] font-semibold leading-snug text-navy-900 transition-colors group-hover:text-amber-700">
                    {c.navLabel}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-navy-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-700"
                    aria-hidden
                  />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ---- Utilities ---- */}
      <Section
        eyebrow="Rate tables"
        title="Utilities"
        icon={Table2}
        count={utilityPages.length}
        alt
      >
        <RevealGroup as="ul" className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {utilityPages.map((p) => (
            <RevealItem key={p.slug} as="li">
              <Link
                href={`/knowledge/utilities/${p.slug}`}
                className="group flex h-full min-h-20 items-center justify-between gap-4 bg-paper p-6 text-[0.95rem] text-ink-2 transition-colors duration-500 hover:bg-paper-2 hover:text-navy-900"
              >
                <span>{p.title}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-navy-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-700"
                  aria-hidden
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ---- Reference library ---- */}
      <section className="bg-paper-2 py-12 sm:py-16 lg:py-20 border-t border-rule">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <Reveal>
            <p className="eyebrow mb-3 text-amber-700 font-semibold tracking-wider">
              Reference library
            </p>
            <h2 className="mb-3 text-[length:var(--text-display-3)] text-navy-900 font-bold">
              Acts, Rules, Forms and Bulletins
            </h2>
            <p className="mb-10 max-w-2xl text-ink-2 text-sm sm:text-base">
              {countLeaves(reference)} statutes, rule sets, forms and bulletins
              are maintained in the firm&rsquo;s reference library at sandv.in.
            </p>
          </Reveal>

          <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reference.map((group) => {
              const Icon = referenceIcons[group.label] ?? FileText;
              return (
                <RevealItem key={group.label} as="li">
                  <div className="flex h-full flex-col rounded-2xl border border-rule bg-white p-7 shadow-sm transition-all duration-300 hover:border-amber-500 hover:shadow-md">
                    <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-amber-100 text-amber-700 font-bold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="font-display text-[1.25rem] font-bold text-navy-900">
                      {group.label}
                    </h3>
                    <p className="mt-1 text-xs text-ink-3 font-medium">
                      {countLeaves(group.children ?? [])} entries
                    </p>
                    <ul className="mt-5 space-y-1.5 border-t border-rule pt-4">
                      {(group.children ?? []).slice(0, 6).map((child) => (
                        <li key={child.label}>
                          <LibraryLink item={child} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}

function LibraryLink({
  item,
}: {
  item: { label: string; href: string; children?: { label: string; href: string }[] };
}) {
  // Category nodes have no page of their own; link to their first entry.
  const target = item.children?.length ? item.children[0].href : item.href;
  const external = target.startsWith("http");
  const cls =
    "inline-flex min-h-8 items-center gap-1.5 py-1 text-xs text-navy-900 font-medium transition-colors hover:text-amber-700 hover:underline";

  if (external) {
    return (
      <a href={target} target="_blank" rel="noopener noreferrer" className={cls}>
        {item.label}
        <ArrowUpRight className="h-3 w-3 shrink-0 text-amber-700" aria-hidden />
      </a>
    );
  }
  return (
    <Link href={target} className={cls}>
      {item.label}
    </Link>
  );
}

function Section({
  eyebrow,
  title,
  icon: Icon,
  count,
  alt,
  children,
}: {
  eyebrow: string;
  title: string;
  icon: typeof Calculator;
  count: number;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`${alt ? "bg-paper-2" : "bg-paper"} py-12 sm:py-16 lg:py-20`}>
      <div className="mx-auto max-w-[88rem] px-gutter">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3 text-amber-700 font-semibold tracking-wider">
                {eyebrow}
              </p>
              <h2 className="flex items-center gap-4 text-[length:var(--text-display-3)] text-navy-900">
                <Icon className="h-7 w-7 shrink-0 text-amber-700" aria-hidden />
                {title}
              </h2>
            </div>
            <p className="eyebrow text-navy-300 tnum">{count} entries</p>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
