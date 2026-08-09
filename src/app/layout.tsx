import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { site, contact } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sekaran & Venkatesh | Chartered Accountants, Chennai",
    template: "%s | Sekaran & Venkatesh, Chartered Accountants",
  },
  description:
    "Sekaran & Venkatesh, Chartered Accountants. Established on 24th May 1990 with 4 partners, offering audit, tax advisory, accounting process outsourcing and management consulting from Mylapore, Chennai.",
  applicationName: site.shortName,
  authors: [{ name: site.shortName }],
  keywords: [
    "Chartered Accountants Chennai",
    "Audit and Advisory",
    "Tax Advisory and Management",
    "Accounting Process Outsourcing",
    "Management Consulting",
    "Transfer Pricing",
    "Mylapore",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Sekaran & Venkatesh, Chartered Accountants",
    title: "Sekaran & Venkatesh | Chartered Accountants, Chennai",
    description:
      "Established on 24th May 1990. Audit, tax advisory, accounting process outsourcing and management consulting from Mylapore, Chennai.",
    locale: "en_IN",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sekaran & Venkatesh | Chartered Accountants, Chennai",
    description:
      "Established on 24th May 1990. Audit, tax advisory, accounting process outsourcing and management consulting from Mylapore, Chennai.",
  },
  icons: {
    icon: [
      { url: "/sandvlogo.png", type: "image/png" },
    ],
    shortcut: "/sandvlogo.png",
    apple: "/sandvlogo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#012951",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Sekaran & Venkatesh, Chartered Accountants",
  alternateName: "Sekaran & Venkatesh",
  url: site.url,
  email: contact.email,
  telephone: "+91-44-24988685",
  foundingDate: "1990-05-24",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Office 23 & 24, Golden Enclave, TNHB Complex No.4, Luz Church Road, Mylapore",
    addressLocality: "Chennai",
    postalCode: "600004",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsAbout: [
    "Audit and Assurance Advisory",
    "Tax Advisory and Management",
    "Accounting Process Outsourcing",
    "Management Consulting",
    "Financial Structuring and Transaction Advisory",
    "Technology Consulting",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
        <SmoothScroll>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-navy-900 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
