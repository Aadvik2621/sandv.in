/**
 * The eight service pages of www.sandv.in.
 *
 * `title` and `items` are reproduced verbatim from each live page's H1 and
 * body. Where the live page reads "Coming Soon...", that is preserved exactly.
 *
 * `image` and `imageAlt` are new — the original site used no per-service
 * imagery. `metaDescription` is assembled only from words already present on
 * the page (the original <meta> tags are empty).
 */

export type Service = {
  slug: string;
  /** Menu label, verbatim from the live navigation. */
  navLabel: string;
  /** Page H1, verbatim. */
  title: string;
  /** Body content, verbatim. Bullets on the live page stay bullets. */
  items: string[];
  /** True when the live page reads only "Coming Soon...". */
  comingSoon?: boolean;
  metaDescription: string;
  image: string;
  imageAlt: string;
};

const UNSPLASH = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;

export const services: Service[] = [
  {
    slug: "audit-and-advisory",
    navLabel: "Audit and Advisory",
    title: "Audit and Advisory",
    items: [
      "Audit and Assurance Advisory",
      "Internal Audits, Concurrent Audits and Stock Audits",
    ],
    metaDescription:
      "Audit and Assurance Advisory, Internal Audits, Concurrent Audits and Stock Audits from Sekaran & Venkatesh, Chartered Accountants, Chennai.",
    image: UNSPLASH("photo-1554224155-6726b3ff858f"),
    imageAlt:
      "Printed financial statements and an audit workpaper laid out on a desk",
  },
  {
    slug: "tax-advisory-and-management",
    navLabel: "Tax Advisory and Management",
    title: "Tax Advisory and Management",
    items: [
      "Advisory and filing services for Large, Small and Medium Enterprises",
      "Corporate tax management and consulting",
      "Transfer Pricing study and Certifications",
    ],
    metaDescription:
      "Advisory and filing services for Large, Small and Medium Enterprises, corporate tax management and consulting, and Transfer Pricing study and Certifications.",
    image: UNSPLASH("photo-1450101499163-c8848c66ca85"),
    imageAlt: "Tax documents and a calculator on a wooden desk",
  },
  {
    slug: "accounting-process-outsourcing",
    navLabel: "Accounting Process Outsourcing",
    title: "Accounting Process Outsourcing (APO)",
    items: [
      "Accounting Process Outsourcing (APO) including compliance of all statutory requirements and filings. Routine accounting department functions onsite or offsite as back office.",
    ],
    metaDescription:
      "Accounting Process Outsourcing including compliance of all statutory requirements and filings, and routine accounting department functions onsite or offsite.",
    image: UNSPLASH("photo-1460925895917-afdab827c52f"),
    imageAlt: "Accounting ledgers and reports open beside a laptop",
  },
  {
    slug: "management-consulting",
    navLabel: "Management Consulting",
    title: "Management Consulting",
    items: [
      "Start-up advisory and feasibility consulting coupled with all statutory registrations and filings.",
      "Risk Management",
      "Entrepreneurship Operations & Management Assistance",
      "Value Based Management Studies",
      "Cost Reduction Studies",
    ],
    metaDescription:
      "Start-up advisory and feasibility consulting, Risk Management, Entrepreneurship Operations & Management Assistance, Value Based Management and Cost Reduction Studies.",
    image: UNSPLASH("photo-1552664730-d307ca884978"),
    imageAlt: "A consulting team reviewing strategy documents around a table",
  },
  {
    slug: "virtual-cfos",
    navLabel: "Virtual CFOs",
    title: "Virtual CFO's",
    items: ["Coming Soon..."],
    comingSoon: true,
    metaDescription:
      "Virtual CFO's from Sekaran & Venkatesh, Chartered Accountants, Chennai. Coming soon.",
    image: UNSPLASH("photo-1507679799987-c73779587ccf"),
    imageAlt: "A finance executive reviewing reports in an office",
  },
  {
    slug: "financial-structuring-and-transaction",
    navLabel: "Financial Structuring and Transaction",
    title: "Financial Structuring and Transaction Advisory",
    items: [
      "Transaction structuring and sourcing",
      "Due Diligence - Financial, operational and marketing",
      "Business and Enterprise Valuation",
    ],
    metaDescription:
      "Transaction structuring and sourcing, Due Diligence — financial, operational and marketing — and Business and Enterprise Valuation.",
    image: UNSPLASH("photo-1590283603385-17ffb3a7f29f"),
    imageAlt: "Charts and transaction documents spread across a boardroom table",
  },
  {
    slug: "technology-consulting",
    navLabel: "Technology Consulting",
    title: "Technology Consulting",
    items: [
      "Information Systems Audit and Formulation of BCP, DRP and other IT policies",
      "Project Management",
    ],
    metaDescription:
      "Information Systems Audit and Formulation of BCP, DRP and other IT policies, and Project Management.",
    image: UNSPLASH("photo-1451187580459-43490279c0fa"),
    imageAlt: "Abstract network of connected points representing IT systems",
  },
  {
    slug: "company-secretarial-services",
    navLabel: "Company Secretarial Services",
    title: "Company Secretarial Services",
    items: ["Coming Soon..."],
    comingSoon: true,
    metaDescription:
      "Company Secretarial Services from Sekaran & Venkatesh, Chartered Accountants, Chennai. Coming soon.",
    image: UNSPLASH("photo-1568992687947-868a62a9f521"),
    imageAlt: "Statutory registers and corporate records on a shelf",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

/**
 * The two services the live home page promotes, with the exact bullet
 * wording used there (which differs slightly in punctuation from the
 * dedicated service pages).
 */
export const homeServiceCards = [
  {
    title: "Tax Advisory and Management",
    items: [
      "Advisory and filing services for Large, Small and Medium Enterprises.",
      "Corporate tax management and consulting.",
      "Transfer Pricing study and Certifications.",
    ],
    cta: "Read More",
    href: "/services/tax-advisory-and-management",
  },
  {
    title: "Management Consulting",
    items: [
      "Start-up advisory and feasibility consulting coupled with all statutory registrations and filings. Risk Management.",
      "Entrepreneurship Operations & Management Assistance",
    ],
    cta: "Read More",
    href: "/services/management-consulting",
  },
] as const;
