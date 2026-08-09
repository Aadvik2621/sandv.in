import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import NewsTabs from "@/components/knowledge/NewsTabs";

export const metadata: Metadata = {
  title: "News",
  description:
    "Business News, National News and International News carried by Sekaran & Venkatesh, Chartered Accountants, Chennai.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News | Sekaran & Venkatesh, Chartered Accountants",
    description: "Business News, National News and International News.",
    url: "/news",
  },
};

/**
 * The live /News.aspx carries three category tabs with an empty feed.
 * The tab labels are reproduced exactly; the empty state is honest about
 * there being nothing published rather than inventing filler.
 */
export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Press"
        title="News"
        standfirst="Business News, National News and International News."
        crumbs={[{ label: "News" }]}
      />

      <section className="bg-paper py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <NewsTabs />
        </div>
      </section>
    </>
  );
}
