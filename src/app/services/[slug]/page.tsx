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
        crumbs={[
          { label: "Services", href: "/#services" },
          { label: service.navLabel },
        ]}
      />

      {/* ---- Body ---- */}
      <section className="bg-paper py-12 sm:py-16 lg:py-20 relative overflow-hidden">
        {/* Subtle background element */}
        <div className="absolute -top-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-amber-50/50 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-[88rem] px-gutter">
          <div className="grid gap-y-16 lg:grid-cols-12 lg:items-start lg:gap-x-16">
            <div className="lg:col-span-7">
              {service.comingSoon ? (
                <Reveal>
                  <div className="flex items-start gap-5 rounded-2xl border border-rule bg-white p-8 shadow-sm sm:p-10">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-50 text-amber-600">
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
                        <div className="grid grid-cols-[auto_1fr] items-start gap-5 border-b border-rule py-6 sm:gap-7 sm:py-8">
                          <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-100/50 text-amber-700 font-bold">
                            <Check className="h-4 w-4" aria-hidden />
                          </span>
                          <div>
                            <p className="text-[1.05rem] leading-relaxed text-navy-900">
                              {item}
                            </p>
                          </div>
                        </div>
                      </RevealItem>
                    ))}
                  </RevealGroup>

                  <Reveal delay={0.15}>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                      <Button href="/query">Raise a Query</Button>
                      <Button href="/contact" variant="outline">
                        Contact Us
                      </Button>
                    </div>
                  </Reveal>
                </>
              )}
            </div>

            {/* ---- Premium Image Presentation ---- */}
            <Reveal delay={0.1} className="lg:col-span-5 w-full">
              <div className="lg:sticky lg:top-36 relative mt-4 lg:mt-0">
                {/* Decorative backplate */}
                <div className="absolute -bottom-4 -right-4 z-0 h-full w-full rounded-3xl border-2 border-amber-100/60" aria-hidden />
                
                <figure className="relative z-10 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/5">
                  <Image
                    src={`${service.image}&w=1200`}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10" />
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
