import type { Metadata } from "next";
import ContactSection from "@/components/form/ContactSection";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Sekaran & Venkatesh, Chartered Accountants. Office 23 & 24, Golden Enclave, TNHB Complex No.4, Luz Church Road, Mylapore, Chennai - 600004. Phone 044 24988685/86/87.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Sekaran & Venkatesh, Chartered Accountants",
    description: contact.address,
    url: "/contact",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
