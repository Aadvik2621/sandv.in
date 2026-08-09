import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SiteForm from "@/components/form/SiteForm";
import ExperienceFields from "@/components/form/ExperienceFields";
import { Reveal } from "@/components/ui/Reveal";
import { careerFields, careerIntro } from "@/content/forms";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "We nurture and cultivate a sense of pride in the work and create team leaders. Apply to join Sekaran & Venkatesh, Chartered Accountants, Chennai.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | Sekaran & Venkatesh, Chartered Accountants",
    description: careerIntro.body,
    url: "/careers",
  },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Join The Firm"
        title="Careers at Sekaran & Venkatesh"
        standfirst={careerIntro.body}
        crumbs={[{ label: "Careers" }]}
      />

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Framed Executive Photo & Culture Note */}
            <div className="lg:col-span-5">
              <Reveal>
                <figure className="relative overflow-hidden border-2 border-amber-500 bg-white p-2 shadow-xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1200"
                      alt="Sekaran & Venkatesh Chartered Accountants team meeting"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="bg-navy-900 px-5 py-3 text-white flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      Work Environment
                    </span>
                    <span className="text-[0.7rem] uppercase tracking-wider text-amber-200">
                      Mylapore, Chennai
                    </span>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.08} className="mt-8 rounded-2xl border border-rule bg-white p-6 shadow-sm">
                <p className="eyebrow mb-2 flex items-center gap-2.5 text-amber-700 font-semibold">
                  <span className="h-0.5 w-6 bg-amber-500" aria-hidden />
                  Growth & Principles
                </p>
                <p className="text-xs leading-relaxed text-ink-2">
                  Your growth chart will be governed by well-defined, transparent policies of the firm. Apply via the form and meet us for a face-to-face interaction.
                </p>
              </Reveal>
            </div>

            {/* Right: Application Form Card */}
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <div className="rounded-3xl border border-rule bg-white p-8 sm:p-10 shadow-sm">
                  <h2 className="mb-6 font-display text-2xl font-bold text-navy-900 pb-3 border-b border-rule flex items-center justify-between">
                    <span>Career Application Form</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">Apply Here</span>
                  </h2>
                  <SiteForm
                    fields={careerFields}
                    subjectPrefix="Career Application"
                    submitLabel="Submit Application"
                    successMessage="Application Submitted Successfully"
                    extra={<ExperienceFields />}
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
