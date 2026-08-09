/**
 * Firm-level content extracted verbatim from www.sandv.in.
 * Spelling and punctuation are reproduced exactly as they appear on the
 * live site, including "Event Calender" and "Honarary" — these are the
 * client's own words and are not corrected here.
 */

export const site = {
  name: "SEKARAN & VENKATESH",
  descriptor: "CHARTERED ACCOUNTANTS",
  shortName: "Sekaran & Venkatesh",
  url: "https://www.sandv.in",
  established: "24th May 1990",
} as const;

export const contact = {
  heading: "CONTACT INFORMATION",
  firm: "SEKARAN & VENKATESH",
  descriptor: "CHARTERED ACCOUNTANTS",
  address:
    "Office 23 & 24, Golden Enclave, TNHB Complex No.4, Luz Church Road, Mylapore, Chennai - 600004.",
  addressFooter:
    "Office 23 & 24, Golden Enclave, TNHB Complex No.4, Luz Church Road, Mylapore, Chennai-600004.",
  phoneLabel: "Phone: 044 24988685/86/87",
  phoneFooter: "044-24988685 /86 /87",
  phoneHref: "tel:+914424988685",
  phoneNote: "We feel happy to talk",
  emailLabel: "E-mail: info@sandv.in",
  email: "info@sandv.in",
  emailHref: "mailto:info@sandv.in",
  messageCta: "Write Your Message",
} as const;

export const about = {
  heading: "About Us",
  paragraphs: [
    "The firm was established on 24th May 1990 and has 4 partners. Mr.S.Chandrasekaran B.Com., FCA and Mr.P.R.Venkateswaran B.Sc., FCA., DISA are the Founder Partners.",
    "In the year 2005, the Firm added one more partner Mr.B.Ganesh MFM.,FCA., DISA., DipIFRS who had completed his professional training in the firm. He has done IFRS and IndAS specialization along with Direct and Indirect Tax Matters. Also done systems audits for Banks and MF AMC. He is Certified in Forensic Accounting and Fraud Detection.",
    "In the year 2012, the Firm added one more partner, Mr. P.V.Dinesh B.Com., FCA., CISA. who had completed his professional training in the firm. He has done IS audits for Banks and MF AMC and Cybersecurity Assurance Audit for Insurance Companies.",
    "Founder partners have more than three decades of rich professional expertise in all areas of Audit, Banking, Consulting and Taxation. The Firm has Senior professionals, experienced in banking sector, who under the guidance of senior partners manage the clients in financial sector of the firm.",
  ],
} as const;

/** The three teaser cards on the original home page. */
export const homeTeasers = [
  {
    title: "Whats New",
    body: "Expedite GST practitioners registration: CBIC chief. IT dept cautions TDS deductors against quarterly filing",
    href: "/whats-new",
    icon: "megaphone",
  },
  {
    title: "Event Calender",
    body: "Tax payers with annual aggregate turnover more than Rs. 1.5 crore need to file GSTR-1",
    href: "/events",
    icon: "calendar",
  },
  {
    title: "Our Team",
    body: "Our dedicated team comprises of competent people with extensive knowledge and experience.",
    href: "/partners",
    icon: "users",
  },
] as const;

export const footerUsefulLinks = [
  { label: "Income Tax Dept.", href: "http://incometaxindia.gov.in/Pages/default.aspx" },
  { label: "Central Board of Excise & Customs", href: "http://cbec.gov.in/" },
  { label: "E-Tax Information Network", href: "https://www.tin-nsdl.com/" },
  { label: "Ministry of Company Affairs", href: "http://mca.gov.in/" },
  { label: "Employees Provident Fund", href: "http://epfindia.com/site_en/" },
] as const;

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Our Partners", href: "/partners" },
  { label: "News", href: "/news" },
  { label: "Query", href: "/query" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/login", icon: "facebook" },
  { label: "Twitter", href: "https://twitter.com/login?lang=en", icon: "twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/uas/login", icon: "linkedin" },
] as const;

export const visitorCount = 192673;
export const visitorCountLabel = "Times Visited";
export const copyright = "© 2026 Sekaran & Venkatesh, Chartered Accountants. All rights reserved.";
