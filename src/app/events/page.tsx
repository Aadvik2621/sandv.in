import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ComplianceCalendar from "@/components/knowledge/ComplianceCalendar";
import { complianceEvents, eventCategories } from "@/content/events";

export const metadata: Metadata = {
  title: "Event Calender",
  description:
    "Tax and Compliance Calendar — statutory due dates for Income Tax, GST, ESI, Provident Fund and FEMA filings, from Sekaran & Venkatesh, Chartered Accountants.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Event Calender | Sekaran & Venkatesh, Chartered Accountants",
    description:
      "Statutory due dates for Income Tax, GST, ESI, Provident Fund and FEMA filings.",
    url: "/events",
  },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance"
        title="Tax and Compliance Calendar"
        standfirst="Tax payers with annual aggregate turnover more than Rs. 1.5 crore need to file GSTR-1"
        crumbs={[{ label: "Event Calender" }]}
      />

      <section className="bg-paper py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <ComplianceCalendar
            events={complianceEvents}
            categories={eventCategories}
          />
        </div>
      </section>
    </>
  );
}
