"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import CalculatorShell from "@/components/knowledge/CalculatorShell";
import { rupees } from "@/lib/calculators";
import {
  computeTax,
  FINANCIAL_YEARS,
  type AgeBand,
  type FinancialYear,
  type Regime,
} from "@/lib/tax";

const control =
  "w-full min-h-12 border border-rule bg-paper px-4 py-3 text-[0.95rem] text-ink transition-colors duration-200 hover:border-navy-300 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-500/40 tnum";

const labelCls =
  "mb-2 block text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.08em] text-navy-800";

export default function IncomeTaxCalculator() {
  const [name, setName] = useState("");
  const [fy, setFy] = useState<FinancialYear>("2025-26");
  const [regime, setRegime] = useState<Regime>("new");
  const [age, setAge] = useState<AgeBand>("below60");
  const [gross, setGross] = useState("");
  const [salaried, setSalaried] = useState(true);
  const [deductions, setDeductions] = useState("");

  const tax = useMemo(
    () =>
      computeTax({
        financialYear: fy,
        regime,
        age,
        grossIncome: Number(gross) || 0,
        isSalaried: salaried,
        deductions: Number(deductions) || 0,
      }),
    [fy, regime, age, gross, salaried, deductions],
  );

  return (
    <CalculatorShell
      results={[
        { label: "Total Tax Payable", value: rupees(tax.total), primary: true },
        { label: "Taxable Income", value: rupees(tax.taxable), muted: true },
        { label: "Standard Deduction", value: rupees(tax.standard), muted: true },
        ...(regime === "old"
          ? [{ label: "Chapter VI-A Deductions", value: rupees(tax.chapterVIA), muted: true }]
          : []),
        { label: "Tax on slabs", value: rupees(tax.slabTax) },
        ...(tax.rebate > 0
          ? [{ label: "Less: Rebate u/s 87A", value: `− ${rupees(tax.rebate)}` }]
          : []),
        ...(tax.surcharge > 0
          ? [{ label: "Surcharge", value: rupees(tax.surcharge) }]
          : []),
        { label: "Health & Education Cess (4%)", value: rupees(tax.cess) },
        {
          label: "Effective rate on gross income",
          value: `${tax.effectiveRate.toFixed(2)} %`,
          muted: true,
        },
      ]}
      footnote={
        <>
          Computed on the slabs for {fy === "2025-26" ? "FY 2025-26" : "FY 2024-25"}{" "}
          for an individual or HUF. Surcharge and cess are applied where they
          arise. The firm&rsquo;s full rate tables are under{" "}
          <Link
            href="/knowledge/utilities/rates-of-income-tax"
            className="inline-block py-1 text-amber-400 underline underline-offset-2"
          >
            Rates of Income Tax
          </Link>
          .
        </>
      }
      inputs={
        <>
          <div className="sm:col-span-2">
            <label htmlFor="assessee" className={labelCls}>
              Assessee Name
            </label>
            <input
              id="assessee"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={control}
            />
          </div>

          <Select
            id="fy"
            label="Financial Year"
            value={fy}
            onChange={(v) => setFy(v as FinancialYear)}
            options={FINANCIAL_YEARS.map((y) => ({ value: y.value, label: y.label }))}
          />

          <Select
            id="regime"
            label="Tax Regime"
            value={regime}
            onChange={(v) => setRegime(v as Regime)}
            options={[
              { value: "new", label: "New Regime (Sec 115BAC)" },
              { value: "old", label: "Old Regime" },
            ]}
          />

          <Select
            id="age"
            label="Status of Tax Payer"
            value={age}
            onChange={(v) => setAge(v as AgeBand)}
            options={[
              { value: "below60", label: "Individual — Not Senior Citizen" },
              { value: "senior", label: "Senior Citizen (60 years or more)" },
              { value: "superSenior", label: "Very Senior Citizen (80 years or more)" },
            ]}
          />

          <div>
            <label htmlFor="gross" className={labelCls}>
              Gross Total Income <span className="font-normal normal-case tracking-normal text-amber-700">(₹)</span>
            </label>
            <input
              id="gross"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={gross}
              onChange={(e) => setGross(e.target.value)}
              placeholder="0"
              className={control}
            />
          </div>

          {regime === "old" && (
            <div>
              <label htmlFor="deductions" className={labelCls}>
                Chapter VI-A Deductions <span className="font-normal normal-case tracking-normal text-amber-700">(₹)</span>
              </label>
              <input
                id="deductions"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={deductions}
                onChange={(e) => setDeductions(e.target.value)}
                placeholder="0"
                className={control}
              />
            </div>
          )}

          <div className="sm:col-span-2">
            <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-[0.95rem] text-navy-900">
              <input
                type="checkbox"
                checked={salaried}
                onChange={(e) => setSalaried(e.target.checked)}
                className="h-4 w-4 accent-amber-600"
              />
              Income includes salary or pension (standard deduction applies)
            </label>
          </div>
        </>
      }
    />
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${control} appearance-none pr-11`}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
          aria-hidden
        />
      </div>
    </div>
  );
}
