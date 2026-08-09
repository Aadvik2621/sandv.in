import type { Metadata } from "next";
import QuerySection from "@/components/form/QuerySection";

export const metadata: Metadata = {
  title: "Query",
  description:
    "Raise a query with Sekaran & Venkatesh, Chartered Accountants — Income Tax, Audit, Service Tax, Company Law, Excise Duty, Customs, FEMA, RBI, Labour Law and more.",
  alternates: { canonical: "/query" },
  openGraph: {
    title: "Query | Sekaran & Venkatesh, Chartered Accountants",
    description:
      "Send your professional query to Sekaran & Venkatesh, Chartered Accountants, Chennai.",
    url: "/query",
  },
};

export default function QueryPage() {
  return <QuerySection />;
}
