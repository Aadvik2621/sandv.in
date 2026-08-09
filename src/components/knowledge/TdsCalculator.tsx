"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import CalculatorShell from "@/components/knowledge/CalculatorShell";
import { rupees } from "@/lib/calculators";
import { computeTds, TDS_FY, TDS_SECTIONS } from "@/lib/tax";

const control =
  "w-full min-h-12 border border-rule bg-paper px-4 py-3 text-[0.95rem] text-ink transition-colors duration-200 hover:border-navy-300 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-500/40 tnum";

const labelCls =
  "mb-2 block text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.08em] text-navy-800";

export default function TdsCalculator() {
  const [sectionId, setSectionId] = useState(TDS_SECTIONS[0].id);
  const [amount, setAmount] = useState("");
  const [hasPan, setHasPan] = useState(true);

  const section =
    TDS_SECTIONS.find((s) => s.id === sectionId) ?? TDS_SECTIONS[0];

  const result = useMemo(
    () => computeTds(section, Number(amount) || 0, hasPan),
    [section, amount, hasPan],
  );

  return (
    <CalculatorShell
      results={[
        { label: "TDS Deductible", value: rupees(result.tds), primary: true },
        { label: "Rate applied", value: `${result.rate} %`, muted: true },
        {
          label: "Threshold",
          value: rupees(section.threshold),
          muted: true,
        },
        {
          label: "Status",
          value: result.liable ? "Above threshold" : "Below threshold — no TDS",
        },
        { label: "Amount on which deducted", value: rupees(result.base) },
        { label: "Net Payable to deductee", value: rupees(result.net) },
      ]}
      notes={[
        section.thresholdNote,
        "Where the deductee has not furnished a PAN, tax is deducted at the higher rate under section 206AA.",
      ]}
      footnote={
        <>
          Rates stated for {TDS_FY}. The firm&rsquo;s full section-wise table is
          under{" "}
          <Link
            href="/knowledge/utilities/rates-of-tds"
            className="inline-block py-1 text-amber-400 underline underline-offset-2"
          >
            Rates of TDS
          </Link>
          .
        </>
      }
      inputs={
        <>
          <div className="sm:col-span-2">
            <label htmlFor="tds-section" className={labelCls}>
              Nature of Payment
            </label>
            <div className="relative">
              <select
                id="tds-section"
                value={sectionId}
                onChange={(e) => setSectionId(e.target.value)}
                className={`${control} appearance-none pr-11`}
              >
                {TDS_SECTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
                aria-hidden
              />
            </div>
          </div>

          <div>
            <label htmlFor="tds-amount" className={labelCls}>
              Amount of Payment{" "}
              <span className="font-normal normal-case tracking-normal text-amber-700">
                (₹)
              </span>
            </label>
            <input
              id="tds-amount"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className={control}
            />
          </div>

          <div className="flex items-end">
            <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-[0.95rem] text-navy-900">
              <input
                type="checkbox"
                checked={hasPan}
                onChange={(e) => setHasPan(e.target.checked)}
                className="h-4 w-4 accent-amber-600"
              />
              Deductee has furnished a PAN
            </label>
          </div>
        </>
      }
    />
  );
}
