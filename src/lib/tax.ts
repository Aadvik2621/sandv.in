/**
 * Income tax and TDS computation.
 *
 * The slabs, rebates and TDS rates below are stated for the financial years
 * named in FINANCIAL_YEARS and TDS_FY. They are reproduced for general
 * reference; the authoritative tables the firm maintains are carried in the
 * Knowledge Bank under Rates of Income Tax and Rates of TDS.
 */

export type Slab = { upTo: number | null; rate: number };
export type Regime = "new" | "old";
export type AgeBand = "below60" | "senior" | "superSenior";

export const FINANCIAL_YEARS = [
  { value: "2025-26", label: "FY 2025-26 (AY 2026-27)" },
  { value: "2024-25", label: "FY 2024-25 (AY 2025-26)" },
] as const;

export type FinancialYear = (typeof FINANCIAL_YEARS)[number]["value"];

/* ---------------------------------------------------------------
   Slabs
   --------------------------------------------------------------- */

const NEW_REGIME: Record<FinancialYear, Slab[]> = {
  "2025-26": [
    { upTo: 400_000, rate: 0 },
    { upTo: 800_000, rate: 5 },
    { upTo: 1_200_000, rate: 10 },
    { upTo: 1_600_000, rate: 15 },
    { upTo: 2_000_000, rate: 20 },
    { upTo: 2_400_000, rate: 25 },
    { upTo: null, rate: 30 },
  ],
  "2024-25": [
    { upTo: 300_000, rate: 0 },
    { upTo: 700_000, rate: 5 },
    { upTo: 1_000_000, rate: 10 },
    { upTo: 1_200_000, rate: 15 },
    { upTo: 1_500_000, rate: 20 },
    { upTo: null, rate: 30 },
  ],
};

const oldRegime = (age: AgeBand): Slab[] => {
  const exemption =
    age === "superSenior" ? 500_000 : age === "senior" ? 300_000 : 250_000;
  return [
    { upTo: exemption, rate: 0 },
    { upTo: 500_000, rate: 5 },
    { upTo: 1_000_000, rate: 20 },
    { upTo: null, rate: 30 },
  ].filter((s, i, arr) => i === 0 || s.upTo === null || s.upTo > arr[0].upTo!);
};

/** Standard deduction available against salary income. */
export const STANDARD_DEDUCTION: Record<FinancialYear, Record<Regime, number>> = {
  "2025-26": { new: 75_000, old: 50_000 },
  "2024-25": { new: 75_000, old: 50_000 },
};

/** Section 87A rebate: [income ceiling, maximum rebate]. */
const REBATE: Record<FinancialYear, Record<Regime, [number, number]>> = {
  "2025-26": { new: [1_200_000, 60_000], old: [500_000, 12_500] },
  "2024-25": { new: [700_000, 25_000], old: [500_000, 12_500] },
};

/* ---------------------------------------------------------------
   Computation
   --------------------------------------------------------------- */

function slabTax(income: number, slabs: Slab[]) {
  let tax = 0;
  let lower = 0;
  const workings: { band: string; rate: number; tax: number }[] = [];

  for (const slab of slabs) {
    const upper = slab.upTo ?? Number.POSITIVE_INFINITY;
    const taxable = Math.max(0, Math.min(income, upper) - lower);
    if (taxable > 0 && slab.rate > 0) {
      const amount = (taxable * slab.rate) / 100;
      tax += amount;
      workings.push({
        band: `${lower.toLocaleString("en-IN")} – ${
          slab.upTo ? slab.upTo.toLocaleString("en-IN") : "above"
        }`,
        rate: slab.rate,
        tax: amount,
      });
    }
    lower = upper;
    if (income <= upper) break;
  }
  return { tax, workings };
}

function surcharge(tax: number, income: number, regime: Regime): number {
  let rate = 0;
  if (income > 50_000_000) rate = regime === "new" ? 25 : 37;
  else if (income > 20_000_000) rate = 25;
  else if (income > 10_000_000) rate = 15;
  else if (income > 5_000_000) rate = 10;
  return (tax * rate) / 100;
}

export type TaxInput = {
  financialYear: FinancialYear;
  regime: Regime;
  age: AgeBand;
  grossIncome: number;
  isSalaried: boolean;
  /** Chapter VI-A deductions — old regime only. */
  deductions: number;
};

export function computeTax(input: TaxInput) {
  const { financialYear, regime, age, grossIncome, isSalaried } = input;

  const standard = isSalaried ? STANDARD_DEDUCTION[financialYear][regime] : 0;
  const chapterVIA = regime === "old" ? input.deductions : 0;
  const taxable = Math.max(0, grossIncome - standard - chapterVIA);

  const slabs = regime === "new" ? NEW_REGIME[financialYear] : oldRegime(age);
  const { tax, workings } = slabTax(taxable, slabs);

  const [ceiling, maxRebate] = REBATE[financialYear][regime];
  const rebate = taxable <= ceiling ? Math.min(tax, maxRebate) : 0;

  const afterRebate = Math.max(0, tax - rebate);
  const sur = surcharge(afterRebate, taxable, regime);
  const cess = (afterRebate + sur) * 0.04;
  const total = afterRebate + sur + cess;

  return {
    standard,
    chapterVIA,
    taxable,
    slabTax: tax,
    workings,
    rebate,
    surcharge: sur,
    cess,
    total,
    effectiveRate: grossIncome > 0 ? (total / grossIncome) * 100 : 0,
  };
}

/* ---------------------------------------------------------------
   TDS
   --------------------------------------------------------------- */

export const TDS_FY = "FY 2025-26";

export type TdsSection = {
  id: string;
  label: string;
  /** Rate where the deductee has furnished a PAN. */
  rate: number;
  /** Rate where no PAN is furnished (section 206AA). */
  noPanRate: number;
  threshold: number;
  thresholdNote: string;
};

export const TDS_SECTIONS: TdsSection[] = [
  { id: "192a", label: "Premature EPF Withdrawal (Sec 192A)", rate: 10, noPanRate: 20, threshold: 50_000, thresholdNote: "Aggregate withdrawal in the year" },
  { id: "193", label: "Interest on Securities (Sec 193)", rate: 10, noPanRate: 20, threshold: 10_000, thresholdNote: "Per financial year" },
  { id: "194", label: "Dividend (Sec 194)", rate: 10, noPanRate: 20, threshold: 10_000, thresholdNote: "Per financial year, per shareholder" },
  { id: "194a-bank", label: "Interest — Banks / Post Office / Co-op (Sec 194A)", rate: 10, noPanRate: 20, threshold: 50_000, thresholdNote: "₹1,00,000 where the payee is a senior citizen" },
  { id: "194a-other", label: "Interest — Other than banks (Sec 194A)", rate: 10, noPanRate: 20, threshold: 10_000, thresholdNote: "Per financial year" },
  { id: "194b", label: "Lottery / Crossword / Gambling (Sec 194B)", rate: 30, noPanRate: 30, threshold: 10_000, thresholdNote: "Per single transaction" },
  { id: "194bb", label: "Horse Racing Winnings (Sec 194BB)", rate: 30, noPanRate: 30, threshold: 10_000, thresholdNote: "Per single transaction" },
  { id: "194c-ind", label: "Contractor — Individual / HUF (Sec 194C)", rate: 1, noPanRate: 20, threshold: 30_000, thresholdNote: "₹30,000 single payment or ₹1,00,000 aggregate" },
  { id: "194c-other", label: "Contractor — Company / Firm (Sec 194C)", rate: 2, noPanRate: 20, threshold: 30_000, thresholdNote: "₹30,000 single payment or ₹1,00,000 aggregate" },
  { id: "194d", label: "Insurance Commission (Sec 194D)", rate: 2, noPanRate: 20, threshold: 20_000, thresholdNote: "Per financial year" },
  { id: "194h", label: "Commission or Brokerage (Sec 194H)", rate: 2, noPanRate: 20, threshold: 20_000, thresholdNote: "Per financial year" },
  { id: "194i-a", label: "Rent — Plant & Machinery (Sec 194I)", rate: 2, noPanRate: 20, threshold: 600_000, thresholdNote: "Per financial year" },
  { id: "194i-b", label: "Rent — Land, Building or Furniture (Sec 194I)", rate: 10, noPanRate: 20, threshold: 600_000, thresholdNote: "Per financial year" },
  { id: "194j-prof", label: "Professional Fees (Sec 194J)", rate: 10, noPanRate: 20, threshold: 50_000, thresholdNote: "Per financial year" },
  { id: "194j-tech", label: "Technical Services (Sec 194J)", rate: 2, noPanRate: 20, threshold: 50_000, thresholdNote: "Per financial year" },
  { id: "194k", label: "Mutual Fund Units Income (Sec 194K)", rate: 10, noPanRate: 20, threshold: 10_000, thresholdNote: "Per financial year" },
  { id: "194q", label: "Purchase of Goods (Sec 194Q)", rate: 0.1, noPanRate: 5, threshold: 5_000_000, thresholdNote: "On value exceeding ₹50,00,000" },
  { id: "194o", label: "E-commerce Participants (Sec 194O)", rate: 0.1, noPanRate: 5, threshold: 500_000, thresholdNote: "Individual / HUF, per financial year" },
];

export function computeTds(section: TdsSection, amount: number, hasPan: boolean) {
  const rate = hasPan ? section.rate : section.noPanRate;
  // 194Q deducts on the value above the threshold; the rest on the whole sum.
  const base =
    section.id === "194q" ? Math.max(0, amount - section.threshold) : amount;
  const liable = amount >= section.threshold;
  const tds = liable ? (base * rate) / 100 : 0;
  return { rate, base, liable, tds, net: amount - tds };
}
