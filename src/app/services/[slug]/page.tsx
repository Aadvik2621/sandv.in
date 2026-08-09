import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { services, serviceBySlug } from "@/content/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Sekaran & Venkatesh, Chartered Accountants`,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={service.title}
        standfirst={service.comingSoon ? undefined : service.items[0]}
        crumbs={[
          { label: "Services", href: "/#services" },
          { label: service.navLabel },
        ]}
      />

      {/* ---- Body ---- */}
      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              {service.comingSoon ? (
                <Reveal>
                  <div className="flex items-start gap-5 border border-rule bg-paper-2 p-8 sm:p-10 rounded-2xl">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700">
                      <Clock className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-display text-[1.5rem] font-bold text-navy-900">
                        {service.items[0]}
                      </p>
                      <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-3">
                        In the meantime, our partners are glad to discuss this
                        service directly.
                      </p>
                      <div className="mt-7">
                        <Button href="/query" variant="outline">
                          Raise a Query
                        </Button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ) : (
                <>
                  <Reveal>
                    <p className="eyebrow mb-6 text-amber-700 font-semibold tracking-wider">
                      What this covers
                    </p>
                  </Reveal>

                  <RevealGroup as="ul" className="border-t border-rule">
                    {service.items.map((item, i) => (
                      <RevealItem key={item} as="li" y={14}>
                        <div className="grid grid-cols-[auto_1fr] items-start gap-5 border-b border-rule py-5 sm:gap-7 sm:py-6">
                          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700 font-bold">
                            <Check className="h-4 w-4" aria-hidden />
                          </span>
                          <div>
                            <p className="text-[length:var(--text-lead)] leading-relaxed text-ink font-medium">
                              {item}
                            </p>
                            <span className="eyebrow mt-1.5 block text-amber-700 tnum font-semibold">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                      </RevealItem>
                    ))}
                  </RevealGroup>

                  <Reveal delay={0.15}>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                      <Button href="/query">Raise a Query</Button>
                      <Button href="/contact" variant="outline">
                        Contact Us
                      </Button>
                    </div>
                  </Reveal>
                </>
              )}
            </div>

            {/* ---- Framed Service Image ---- */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="lg:sticky lg:top-36">
                <figure className="relative overflow-hidden border-2 border-amber-500 bg-white p-2 shadow-xl">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={`${service.image}&w=1200`}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="bg-navy-900 px-5 py-3 text-white flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {service.title}
                    </span>
                    <span className="text-[0.7rem] uppercase tracking-wider text-amber-200">
                      Mylapore, Chennai
                    </span>
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Other services ---- */}
      <section className="bg-paper-2 py-16 sm:py-20 lg:py-24 border-t border-rule">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <Reveal>
            <p className="eyebrow mb-10 text-amber-700 font-semibold tracking-wider">
              Other services
            </p>
          </Reveal>

          <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <RevealItem key={s.slug} as="li">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 border border-rule bg-white p-7 shadow-sm transition-all duration-300 hover:border-amber-500 hover:shadow-md"
                >
                  <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-navy-900 transition-colors group-hover:text-amber-600">
                    {s.title}
                  </h3>
                  <ArrowUpRight
                    className="h-5 w-5 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-600"
                    aria-hidden
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
