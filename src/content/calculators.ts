/**
 * Knowledge Bank — Calculators.
 *
 * Titles, field labels and select options are reproduced from the
 * corresponding pages on www.sandv.in, including their original spelling
 * (for example "Quaterly"). The arithmetic is implemented in
 * src/lib/calculators.ts.
 */

export type CalcField = {
  name: string;
  label: string;
  kind?: "number" | "select" | "date";
  options?: { label: string; value: string }[];
  suffix?: string;
  defaultValue?: string;
  /** Full-width on the two-column form grid. */
  wide?: boolean;
};

export type CalcSpec = {
  slug: string;
  title: string;
  /** Menu label, verbatim from the live navigation. */
  navLabel: string;
  intro?: string;
  fields: CalcField[];
  /** Rendered by a bespoke component rather than the generic engine. */
  custom?: "hra" | "gst" | "income-tax" | "tds";
  notes?: string[];
};

const PERIODS = [
  { label: "Monthly", value: "12" },
  { label: "Quaterly", value: "4" },
  { label: "Half Yearly", value: "2" },
  { label: "Yearly", value: "1" },
];

export const calculators: CalcSpec[] = [
  /* ---------------- Loans ---------------- */
  {
    slug: "emi",
    title: "EMI Calculator",
    navLabel: "EMI",
    intro:
      "Work out the instalment payable on a loan from its amount, term and rate of interest.",
    fields: [
      { name: "principal", label: "Loan Amount", suffix: "₹" },
      { name: "count", label: "No. Of Instalment" },
      { name: "rate", label: "Interest Rate (P.A.)", suffix: "%" },
      {
        name: "frequency",
        label: "Select Instalment Type",
        kind: "select",
        options: PERIODS,
        defaultValue: "12",
      },
    ],
  },
  {
    slug: "get-no-of-installment",
    title: "Get Number of Installments",
    navLabel: "Get No. Of Installment",
    intro:
      "Work out how many instalments are needed to repay a loan at a chosen instalment amount.",
    fields: [
      { name: "principal", label: "Loan Amount", suffix: "₹" },
      { name: "instalment", label: "Installment Amount(Rs.)", suffix: "₹" },
      { name: "rate", label: "Interest Rate (P.A.)", suffix: "%" },
      {
        name: "frequency",
        label: "Select Installment Type",
        kind: "select",
        options: PERIODS,
        defaultValue: "12",
      },
    ],
  },
  {
    slug: "auto-loan-calculator",
    title: "Auto Loan Calculator",
    navLabel: "Auto Loan Calculator",
    intro:
      "Work out the instalment on a vehicle loan, including tax on the purchase price and any down payment.",
    fields: [
      {
        name: "price",
        label: "Total Purchase Price (Before Tax)(Rs.)",
        suffix: "₹",
      },
      { name: "gst", label: "GST (%)", suffix: "%" },
      { name: "down", label: "Down Payment or Rebates(Rs.)", suffix: "₹" },
      { name: "rate", label: "Interest Rate (p.a.) (%)", suffix: "%" },
      { name: "count", label: "Number of payments" },
      {
        name: "frequency",
        label: "Payments are made",
        kind: "select",
        options: PERIODS,
        defaultValue: "12",
      },
    ],
  },
  {
    slug: "home-loan-calculator",
    title: "Home Loan Calculator",
    navLabel: "Home Loan Calculator",
    intro:
      "Work out the payment, total interest and total outgo on a home loan over its amortization period.",
    fields: [
      { name: "principal", label: "Loan Amount(Rs.)", suffix: "₹" },
      { name: "rate", label: "Loan Rate(%)", suffix: "%" },
      { name: "years", label: "Amortization Period (in years)" },
      {
        name: "frequency",
        label: "Payment Frequency",
        kind: "select",
        options: [
          { label: "Monthly", value: "12" },
          { label: "Semi-Monthly", value: "24" },
          { label: "Bi-Weekly", value: "26" },
          { label: "Weekly", value: "52" },
          { label: "Quarterly", value: "4" },
          { label: "Semi-Annually", value: "2" },
          { label: "Annually", value: "1" },
        ],
        defaultValue: "12",
      },
      { name: "extra", label: "Extra Payment(Rs.)", suffix: "₹" },
    ],
  },

  /* ---------------- Company law measures ---------------- */
  {
    slug: "calculate-net-worth",
    title: "Net Worth Calculator",
    navLabel: "Calculate Net Worth",
    intro:
      "Net worth as aggregate paid-up share capital and reserves out of profit, less accumulated losses and deferred or miscellaneous expenditure.",
    fields: [
      { name: "capital", label: "Paid Up Share Capital", suffix: "₹" },
      {
        name: "reserves",
        label: "Reserves Out of Profit (including securities premium)",
        suffix: "₹",
        wide: true,
      },
      { name: "losses", label: "Accumulated Losses", suffix: "₹" },
      { name: "deferred", label: "Deferred Expenditure", suffix: "₹" },
      { name: "misc", label: "Miscellaneous Expenses", suffix: "₹" },
    ],
  },
  {
    slug: "effective-capital",
    title: "Effective Capital",
    navLabel: "Effective Capital",
    intro:
      "Effective capital for the purposes of managerial remuneration under the Companies Act.",
    fields: [
      { name: "capital", label: "Paid Share Capital", suffix: "₹" },
      { name: "premium", label: "Share Premium (in Rs.)", suffix: "₹" },
      {
        name: "reserves",
        label: "Reserves & Surplus (excluding revaluation reserves) (in Rs.)",
        suffix: "₹",
        wide: true,
      },
      { name: "loans", label: "Long Term Loans (in Rs.)", suffix: "₹" },
      { name: "deposits", label: "Deposits(in Rs.)", suffix: "₹" },
      { name: "investments", label: "Investments (in Rs.)", suffix: "₹" },
      { name: "losses", label: "Accumulated Losses (in Rs.)", suffix: "₹" },
      { name: "preliminary", label: "Preliminary Expenses (in Rs.)", suffix: "₹" },
    ],
  },
  {
    slug: "calculate-net-profit",
    title: "Calculate Net Profit",
    navLabel: "Calculate Net Profit",
    intro:
      "Net profit under section 198 of the Companies Act — profit before tax, adjusted for the sums added back and the credits not allowed.",
    fields: [
      { name: "pbt", label: "Net Profit before Tax", suffix: "₹", wide: true },
      {
        name: "lossFixedAssets",
        label: "Loss On Sale of Fixed Assets/ Undertaking (Net)",
        suffix: "₹",
        wide: true,
      },
      { name: "doubtfulDebts", label: "Provision for Doubtful Debts", suffix: "₹" },
      { name: "charity", label: "Charity & Donations", suffix: "₹" },
      { name: "miscExpenses", label: "Misc Expenses", suffix: "₹" },
      { name: "assetsWrittenOff", label: "Fixed Assets Written Off", suffix: "₹" },
      {
        name: "leaseAmortization",
        label: "Amortization of Lease Hold Land Premium",
        suffix: "₹",
        wide: true,
      },
      { name: "newsPrint", label: "News Print Claim Written-off", suffix: "₹" },
      {
        name: "amalgamation",
        label: "Amalgamation Expenses Written Off",
        suffix: "₹",
      },
      {
        name: "commercialPapers",
        label: "Discount on Commercial Papers",
        suffix: "₹",
      },
      {
        name: "otherExpenses",
        label: "Any other expenses, which has been deducted from the profits",
        suffix: "₹",
        wide: true,
      },
      {
        name: "sharePremium",
        label: "Profit by way of premium on issue of shares",
        suffix: "₹",
        wide: true,
      },
      {
        name: "forfeitedShares",
        label: "Profit on sale of forefited shares",
        suffix: "₹",
      },
      {
        name: "capitalProfit",
        label: "Profit of capital nature including profit from sale of undertaking",
        suffix: "₹",
        wide: true,
      },
      {
        name: "immovableProfit",
        label:
          "Profit from sale of immovable property /fixed assets of capital nature",
        suffix: "₹",
        wide: true,
      },
    ],
  },

  /* ---------------- GST ---------------- */
  {
    slug: "gst-calculator",
    title: "GST Calculator",
    navLabel: "GST Calculator",
    intro:
      "Split the tax on a supply into IGST, or CGST and SGST, with cess where it applies.",
    custom: "gst",
    fields: [],
  },
  {
    slug: "gst-mrp-calculator",
    title: "New MRP Calculator",
    navLabel: "GST MRP Calculator",
    intro: "Calculate new MRP after GST Rate change",
    fields: [
      { name: "oldMrp", label: "OLD MRP", suffix: "₹" },
      { name: "oldRate", label: "Old GST Rate", suffix: "%" },
      { name: "newRate", label: "New GST Rate", suffix: "%" },
    ],
  },
  {
    slug: "gst-rate-calculator",
    title: "GST Rate Calculator",
    navLabel: "GST Rate Calculator",
    intro:
      "In case of Rate Change wef 22 Sep, 2025, find out applicable rate in different scenarios.",
    fields: [
      { name: "invoiceDate", label: "Invoice Date", kind: "date" },
      { name: "supplyDate", label: "Supply Date", kind: "date" },
      { name: "paymentDate", label: "Payment Date", kind: "date" },
      { name: "oldRate", label: "Old Rate (Upto 21.09.2025)", suffix: "%" },
      { name: "newRate", label: "New Rate (wef 22.09.2025)", suffix: "%" },
    ],
    notes: [
      "If date of any two of invoice, supply or payment occur before the rate change, old rate applies; otherwise, the new rate applies.",
      "Date of Receipt of Payment: Date of credit in books of account or date of payment in bank, whichever is earlier.",
      "Date of Supply for Services: Date of Invoice or Date of Payment, whichever is earlier.",
    ],
  },

  /* ---------------- Income tax ---------------- */
  {
    slug: "hra",
    title: "HRA Calculator",
    navLabel: "HRA",
    intro:
      "House rent allowance exempt under section 10(13A), computed month by month.",
    custom: "hra",
    fields: [],
  },
  {
    slug: "tax-calculator",
    title: "Income Tax Calculator",
    navLabel: "Tax Calculator",
    custom: "income-tax",
    fields: [],
  },
  {
    slug: "tds-calculator",
    title: "TDS Calculator",
    navLabel: "TDS Calculator",
    custom: "tds",
    fields: [],
  },

  /* ---------------- Savings ---------------- */
  {
    slug: "nsc",
    title: "NSC Calculator",
    navLabel: "NSC",
    intro:
      "Interest and maturity value on a National Savings Certificate, compounded annually.",
    fields: [
      { name: "amount", label: "Investment Amount", suffix: "₹" },
      {
        name: "issue",
        label: "Please Select",
        kind: "select",
        wide: true,
        options: [
          {
            label: "National Saving Certificates (VIII Issue)",
            value: "viii",
          },
          {
            label: "National Saving Certificates (IX Issue)",
            value: "ix",
          },
        ],
        defaultValue: "viii",
      },
      { name: "rate", label: "Rate of Interest (P.A.)", suffix: "%", defaultValue: "7.7" },
    ],
    notes: [
      "The VIII Issue matures in 5 years; the IX Issue matured in 10 years and is no longer on sale.",
      "Interest is compounded annually and reinvested until maturity.",
    ],
  },

  /* ---------------- RERA ---------------- */
  {
    slug: "developers-calculator",
    title: "Developers Calculator",
    navLabel: "Developers Calculator",
    intro:
      "Amount a promoter may withdraw from the RERA designated account against a project.",
    fields: [
      {
        name: "estimatedCost",
        label:
          "Total Estimated Cost Of Real Estate Project (Only includes the ASR value of the Land and not the actual Purchase Cost of the Land)",
        suffix: "₹",
        wide: true,
      },
      {
        name: "incurred",
        label:
          "Total Cost Incurred As On Date For The Project(Excluding Marketing, Advertising And Brokerage Expenses)",
        suffix: "₹",
        wide: true,
      },
      {
        name: "withdrawn",
        label: "Amount Withdrawn Till Date For The Project",
        suffix: "₹",
        wide: true,
      },
    ],
  },
  {
    slug: "home-buyer-delay-interest",
    title: "For Home Buyers (Delay Interest)",
    navLabel: "Home Buyer Delay Interest",
    intro:
      "Interest payable to an allottee where possession is delayed beyond the date of completion in the agreement for sale.",
    fields: [
      {
        name: "completionDate",
        label: "Date Of Completion As Mentioned In Agreement For Sale",
        kind: "date",
        wide: true,
      },
      {
        name: "amountBefore",
        label:
          "Amount to be Paid Towards The Flat Cost Till The Date Of Completion As Mentioned In The Agreement For Sale (Excluding The Amount For Stamp Duty, Registration And Other Taxes)",
        suffix: "₹",
        wide: true,
      },
      {
        name: "amountAfter",
        label:
          "Any Amount to be Paid After The Date Of Completion Of The Project As Per Agreement For Sale (Excluding The Amount For Stamp Duty, Registration And Other Taxes)",
        suffix: "₹",
        wide: true,
      },
      {
        name: "afterPaidDate",
        label: "Date On Which The Above Amount Is Paid",
        kind: "date",
      },
      { name: "currentDate", label: "Current Date", kind: "date" },
      {
        name: "mclr",
        label: "MCLR Rate (Please fill this as per your bank)",
        suffix: "%",
        wide: true,
      },
    ],
    notes: [
      "Interest is charged at the bank's MCLR plus 2 percent, as prescribed under the RERA rules.",
    ],
  },
  {
    slug: "home-buyer-refund",
    title: "For Home Buyers (Refund Of Amount)",
    navLabel: "Home Buyer Refund",
    intro:
      "Amount refundable to an allottee on withdrawal from a project, with interest.",
    fields: [
      {
        name: "amountPaid",
        label:
          "Amount Paid Towards Flat Cost (Excluding The Amount For Stamp Duty, Registration And Other Taxes)",
        suffix: "₹",
        wide: true,
      },
      { name: "paymentDate", label: "Date Of Payment", kind: "date" },
      { name: "currentDate", label: "Current Date", kind: "date" },
      { name: "stampDuty", label: "Amount Of Stamp Duty", suffix: "₹" },
      {
        name: "interestRate",
        label: "% of Interest Rate For Refund Of Paid Amount Towards Flat Cost",
        suffix: "%",
        wide: true,
      },
      {
        name: "stampRefund",
        label: "% Refund Of Stamp Duty (As Per Your State, If Applicable)",
        suffix: "%",
        wide: true,
      },
    ],
  },
];

export const calculatorBySlug = (slug: string) =>
  calculators.find((c) => c.slug === slug);
