/**
 * Calculation engines for the Knowledge Bank calculators.
 *
 * Each function takes the raw form values keyed by field name and returns
 * the result rows to display. Everything is pure so it can be unit tested
 * and runs entirely in the browser.
 */

export type Result = {
  label: string;
  value: string;
  /** The headline figure of the calculator. */
  primary?: boolean;
  /** A working step rather than an output. */
  muted?: boolean;
};

export type Values = Record<string, string>;

/* ---------------------------------------------------------------
   Formatting
   --------------------------------------------------------------- */

export const num = (v: string | undefined): number => {
  const n = Number.parseFloat((v ?? "").toString().replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export const rupees = (n: number): string =>
  Number.isFinite(n)
    ? `₹ ${n.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    : "—";

const plain = (n: number, dp = 2): string =>
  Number.isFinite(n)
    ? n.toLocaleString("en-IN", {
        minimumFractionDigits: dp,
        maximumFractionDigits: dp,
      })
    : "—";

const pct = (n: number): string => `${plain(n, 2)} %`;

const days = (a: string, b: string): number => {
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  if (!Number.isFinite(d1) || !Number.isFinite(d2)) return 0;
  return Math.max(0, Math.round((d2 - d1) / 86_400_000));
};

/* ---------------------------------------------------------------
   Amortization
   --------------------------------------------------------------- */

/** Level instalment on a reducing-balance loan. */
export function instalment(
  principal: number,
  annualRatePct: number,
  periods: number,
  periodsPerYear: number,
): number {
  if (principal <= 0 || periods <= 0) return 0;
  const i = annualRatePct / 100 / periodsPerYear;
  if (i === 0) return principal / periods;
  return (principal * i) / (1 - Math.pow(1 + i, -periods));
}

/* ---------------------------------------------------------------
   Engines
   --------------------------------------------------------------- */

const engines: Record<string, (v: Values) => Result[]> = {
  emi(v) {
    const p = num(v.principal);
    const n = num(v.count);
    const r = num(v.rate);
    const f = num(v.frequency) || 12;
    const emi = instalment(p, r, n, f);
    const total = emi * n;
    return [
      { label: "Instalment Amount", value: rupees(emi), primary: true },
      { label: "Rate per instalment", value: pct(r / f), muted: true },
      { label: "Total Payments", value: rupees(total) },
      { label: "Total Interest", value: rupees(Math.max(0, total - p)) },
    ];
  },

  "get-no-of-installment"(v) {
    const p = num(v.principal);
    const a = num(v.instalment);
    const r = num(v.rate);
    const f = num(v.frequency) || 12;
    const i = r / 100 / f;

    let n: number;
    if (p <= 0 || a <= 0) n = 0;
    else if (i === 0) n = p / a;
    else if (a <= p * i) n = Number.POSITIVE_INFINITY;
    else n = -Math.log(1 - (p * i) / a) / Math.log(1 + i);

    const feasible = Number.isFinite(n) && n > 0;
    return [
      {
        label: "No. Of Installment",
        value: feasible ? plain(Math.ceil(n), 0) : "Not repayable",
        primary: true,
      },
      {
        label: "Exact instalments",
        value: feasible ? plain(n) : "—",
        muted: true,
      },
      {
        label: "Total Payments",
        value: feasible ? rupees(a * Math.ceil(n)) : "—",
      },
      {
        label: "Total Interest",
        value: feasible ? rupees(Math.max(0, a * Math.ceil(n) - p)) : "—",
      },
    ];
  },

  "auto-loan-calculator"(v) {
    const price = num(v.price);
    const gst = num(v.gst);
    const afterTax = price * (1 + gst / 100);
    const loan = Math.max(0, afterTax - num(v.down));
    const n = num(v.count);
    const f = num(v.frequency) || 12;
    const pay = instalment(loan, num(v.rate), n, f);
    return [
      {
        label: "Total Purchase Price (After Tax)",
        value: rupees(afterTax),
        muted: true,
      },
      { label: "Loan Amount", value: rupees(loan), muted: true },
      {
        label: "Auto Payment Installment",
        value: rupees(pay),
        primary: true,
      },
      { label: "Total Payments", value: rupees(pay * n) },
      { label: "Total Interest", value: rupees(Math.max(0, pay * n - loan)) },
    ];
  },

  "home-loan-calculator"(v) {
    const p = num(v.principal);
    const r = num(v.rate);
    const f = num(v.frequency) || 12;
    const n = Math.round(num(v.years) * f);
    const extra = num(v.extra);
    const base = instalment(p, r, n, f);
    const pay = base + extra;

    // Run the schedule down so extra payments shorten the term.
    const i = r / 100 / f;
    let balance = p;
    let periods = 0;
    let interest = 0;
    while (balance > 0.01 && periods < n * 4 && pay > balance * i) {
      const charge = balance * i;
      interest += charge;
      balance = balance + charge - pay;
      periods++;
    }

    const paid = pay * periods - Math.max(0, -balance);
    return [
      { label: "Payment", value: rupees(pay), primary: true },
      { label: "Interest Rate (per payment)", value: pct(r / f), muted: true },
      { label: "Number of payments", value: plain(periods, 0) },
      { label: "Total Payments (Rs.)", value: rupees(paid) },
      { label: "Total Interest (Rs.)", value: rupees(interest) },
    ];
  },

  "calculate-net-worth"(v) {
    const add = num(v.capital) + num(v.reserves);
    const less = num(v.losses) + num(v.deferred) + num(v.misc);
    return [
      { label: "Aggregate of paid-up capital and reserves", value: rupees(add), muted: true },
      { label: "Less: losses and deferred expenditure", value: rupees(less), muted: true },
      { label: "Net Worth", value: rupees(add - less), primary: true },
    ];
  },

  "effective-capital"(v) {
    const add =
      num(v.capital) +
      num(v.premium) +
      num(v.reserves) +
      num(v.loans) +
      num(v.deposits);
    const less = num(v.investments) + num(v.losses) + num(v.preliminary);
    return [
      { label: "Aggregate of capital, reserves, loans and deposits", value: rupees(add), muted: true },
      { label: "Less: investments, losses and preliminary expenses", value: rupees(less), muted: true },
      { label: "Total Effective Capital", value: rupees(add - less), primary: true },
    ];
  },

  "calculate-net-profit"(v) {
    const addBacks =
      num(v.lossFixedAssets) +
      num(v.doubtfulDebts) +
      num(v.charity) +
      num(v.miscExpenses) +
      num(v.assetsWrittenOff) +
      num(v.leaseAmortization) +
      num(v.newsPrint) +
      num(v.amalgamation) +
      num(v.commercialPapers) +
      num(v.otherExpenses);
    const deductions =
      num(v.sharePremium) +
      num(v.forfeitedShares) +
      num(v.capitalProfit) +
      num(v.immovableProfit);
    const pbt = num(v.pbt);
    return [
      { label: "Net Profit before Tax", value: rupees(pbt), muted: true },
      { label: "Add: sums added back", value: rupees(addBacks), muted: true },
      { label: "Less: credits not allowed", value: rupees(deductions), muted: true },
      {
        label: "Net Profit u/s 198",
        value: rupees(pbt + addBacks - deductions),
        primary: true,
      },
    ];
  },

  "gst-mrp-calculator"(v) {
    const old = num(v.oldMrp);
    const oldRate = num(v.oldRate);
    const newRate = num(v.newRate);
    const base = old / (1 + oldRate / 100);
    const fresh = base * (1 + newRate / 100);
    return [
      { label: "Value excluding GST", value: rupees(base), muted: true },
      { label: "New MRP", value: rupees(fresh), primary: true },
      {
        label: "Change in MRP",
        value: `${fresh >= old ? "+" : "−"} ${rupees(Math.abs(fresh - old)).replace("₹ ", "₹ ")}`,
      },
    ];
  },

  "gst-rate-calculator"(v) {
    const CHANGE = new Date("2025-09-22").getTime();
    const dates = [
      { label: "Invoice Date", value: v.invoiceDate },
      { label: "Supply Date", value: v.supplyDate },
      { label: "Payment Date", value: v.paymentDate },
    ];
    const supplied = dates.filter((d) => d.value);
    if (supplied.length < 3) {
      return [
        {
          label: "Applicable GST",
          value: "Enter all three dates",
          primary: true,
        },
      ];
    }
    const before = supplied.filter(
      (d) => new Date(d.value as string).getTime() < CHANGE,
    );
    const oldApplies = before.length >= 2;
    const rate = oldApplies ? num(v.oldRate) : num(v.newRate);
    return [
      {
        label: "Events before 22.09.2025",
        value: `${before.length} of 3`,
        muted: true,
      },
      {
        label: "Rate that applies",
        value: oldApplies
          ? "Old Rate (Upto 21.09.2025)"
          : "New Rate (wef 22.09.2025)",
        muted: true,
      },
      { label: "Applicable GST", value: pct(rate), primary: true },
    ];
  },

  nsc(v) {
    const amount = num(v.amount);
    const rate = num(v.rate);
    const years = v.issue === "ix" ? 10 : 5;
    const maturity = amount * Math.pow(1 + rate / 100, years);
    return [
      { label: "Term", value: `${years} years`, muted: true },
      { label: "TOTAL INTEREST", value: rupees(maturity - amount) },
      { label: "MATURITY AMOUNT", value: rupees(maturity), primary: true },
    ];
  },

  "developers-calculator"(v) {
    const estimated = num(v.estimatedCost);
    const incurred = num(v.incurred);
    const withdrawn = num(v.withdrawn);
    const proportion = estimated > 0 ? incurred / estimated : 0;
    const gross = proportion * estimated * 0.7;
    return [
      {
        label: "Proportion of cost incurred",
        value: pct(proportion * 100),
        muted: true,
      },
      {
        label: "Gross Amount That Can Be Withdrawn From RERA A/C (70%)",
        value: rupees(gross),
      },
      {
        label: "Net Amount That Can Be Withdrawn From The Project",
        value: rupees(Math.max(0, gross - withdrawn)),
        primary: true,
      },
    ];
  },

  "home-buyer-delay-interest"(v) {
    const rate = num(v.mclr) + 2;
    const completion = v.completionDate;
    const current = v.currentDate;
    const beforeDays = days(completion, current);
    const afterDays = days(v.afterPaidDate, current);
    const interestBefore = (num(v.amountBefore) * rate * beforeDays) / (100 * 365);
    const interestAfter = (num(v.amountAfter) * rate * afterDays) / (100 * 365);
    return [
      { label: "Rate of interest (MCLR + 2%)", value: pct(rate), muted: true },
      { label: "Days of delay", value: plain(beforeDays, 0), muted: true },
      { label: "Interest on amount paid till completion", value: rupees(interestBefore) },
      { label: "Interest on amount paid after completion", value: rupees(interestAfter) },
      {
        label: "DELAY INTEREST WORKING (IN RS.)",
        value: rupees(interestBefore + interestAfter),
        primary: true,
      },
    ];
  },

  "home-buyer-refund"(v) {
    const paid = num(v.amountPaid);
    const d = days(v.paymentDate, v.currentDate);
    const interest = (paid * num(v.interestRate) * d) / (100 * 365);
    const stamp = (num(v.stampDuty) * num(v.stampRefund)) / 100;
    return [
      { label: "Days held", value: plain(d, 0), muted: true },
      { label: "Interest on amount paid", value: rupees(interest) },
      { label: "Refund of stamp duty", value: rupees(stamp) },
      {
        label: "REFUND AMOUNT (IN RS.)",
        value: rupees(paid + interest + stamp),
        primary: true,
      },
    ];
  },
};

export function compute(slug: string, values: Values): Result[] {
  const engine = engines[slug];
  return engine ? engine(values) : [];
}

/* ---------------------------------------------------------------
   HRA — section 10(13A), computed month by month
   --------------------------------------------------------------- */

export type HraMonth = {
  month: string;
  salary: number;
  hra: number;
  rent: number;
  metro: boolean;
};

export const HRA_MONTHS = [
  "April", "May", "June", "July", "August", "September",
  "October", "November", "December", "January", "February", "March",
];

/** The least of: HRA received, rent paid over 10% of salary, 50/40% of salary. */
export function hraExempt(m: HraMonth): { exempt: number; taxable: number } {
  const cap = m.salary * (m.metro ? 0.5 : 0.4);
  const overTen = Math.max(0, m.rent - m.salary * 0.1);
  const exempt = Math.max(0, Math.min(m.hra, overTen, cap));
  return { exempt, taxable: Math.max(0, m.hra - exempt) };
}

/* ---------------------------------------------------------------
   GST — split of tax on a supply
   --------------------------------------------------------------- */

export type GstRow = {
  id: string;
  interState: boolean;
  rate: number;
  amount: number;
  cessRate: number;
};

export function gstSplit(row: GstRow) {
  const tax = (row.amount * row.rate) / 100;
  const cess = (row.amount * row.cessRate) / 100;
  return {
    igst: row.interState ? tax : 0,
    cgst: row.interState ? 0 : tax / 2,
    sgst: row.interState ? 0 : tax / 2,
    cess,
    tax,
    total: row.amount + tax + cess,
  };
}
