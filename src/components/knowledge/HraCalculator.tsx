"use client";

import { useMemo, useState } from "react";
import { HRA_MONTHS, hraExempt, rupees, type HraMonth } from "@/lib/calculators";

const cell =
  "w-full min-h-11 border border-rule bg-paper px-2.5 py-2 text-right text-[0.85rem] tnum transition-colors hover:border-navy-300 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-500/40";

/**
 * HRA exemption under section 10(13A), month by month — the same twelve-row
 * working the original page used, rebuilt as a responsive table that scrolls
 * inside its own container.
 */
export default function HraCalculator() {
  const [rows, setRows] = useState<HraMonth[]>(() =>
    HRA_MONTHS.map((month) => ({
      month,
      salary: 0,
      hra: 0,
      rent: 0,
      metro: false,
    })),
  );
  const [allMetro, setAllMetro] = useState(false);

  const computed = useMemo(
    () => rows.map((r) => ({ row: r, ...hraExempt(r) })),
    [rows],
  );

  const totals = computed.reduce(
    (acc, c) => ({
      salary: acc.salary + c.row.salary,
      hra: acc.hra + c.row.hra,
      rent: acc.rent + c.row.rent,
      exempt: acc.exempt + c.exempt,
      taxable: acc.taxable + c.taxable,
    }),
    { salary: 0, hra: 0, rent: 0, exempt: 0, taxable: 0 },
  );

  const update = (i: number, patch: Partial<HraMonth>) =>
    setRows((rs) => rs.map((r, j) => (i === j ? { ...r, ...patch } : r)));

  const toggleAllMetro = (on: boolean) => {
    setAllMetro(on);
    setRows((rs) => rs.map((r) => ({ ...r, metro: on })));
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-[0.9rem] text-navy-900">
          <input
            type="checkbox"
            checked={allMetro}
            onChange={(e) => toggleAllMetro(e.target.checked)}
            className="h-4 w-4 accent-amber-600"
          />
          Metro City for every month
        </label>
        <p className="text-sm text-ink-3">
          Enter figures for each month; totals update as you type.
        </p>
      </div>

      {/* The table scrolls inside this container, never the page. */}
      <div className="-mx-gutter overflow-x-auto px-gutter sm:mx-0 sm:px-0">
        <table className="w-full min-w-[46rem] border-collapse text-sm">
          <caption className="sr-only">
            Monthly house rent allowance exemption working
          </caption>
          <thead>
            <tr>
              {[
                "Month",
                "Salary",
                "HRA Received",
                "Rent Paid",
                "Metro City",
                "Exempted",
                "Taxable",
              ].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="border border-amber-600 bg-amber-500 px-3 py-2.5 text-left text-[0.68rem] font-bold uppercase tracking-[0.08em] text-white"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {computed.map((c, i) => (
              <tr key={c.row.month} className={i % 2 ? "bg-paper-2" : ""}>
                <th
                  scope="row"
                  className="border border-rule px-3 py-1.5 text-left text-[0.85rem] font-medium text-navy-900"
                >
                  {c.row.month}:
                </th>
                {(["salary", "hra", "rent"] as const).map((key) => (
                  <td key={key} className="border border-rule p-1">
                    <input
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      aria-label={`${key} for ${c.row.month}`}
                      value={c.row[key] || ""}
                      onChange={(e) =>
                        update(i, { [key]: Number(e.target.value) || 0 })
                      }
                      className={cell}
                      placeholder="0"
                    />
                  </td>
                ))}
                <td className="border border-rule p-0 text-center">
                  <label className="flex min-h-11 cursor-pointer items-center justify-center">
                    <span className="sr-only">Metro city for {c.row.month}</span>
                    <input
                      type="checkbox"
                      checked={c.row.metro}
                      onChange={(e) => update(i, { metro: e.target.checked })}
                      className="h-5 w-5 accent-amber-600"
                    />
                  </label>
                </td>
                <td className="border border-rule px-3 py-2 text-right tnum text-navy-900">
                  {c.exempt ? rupees(c.exempt) : "—"}
                </td>
                <td className="border border-rule px-3 py-2 text-right tnum text-ink-2">
                  {c.taxable ? rupees(c.taxable) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-amber-600 text-white">
              <th scope="row" className="border border-amber-700 px-3 py-3 text-left text-[0.8rem] uppercase tracking-[0.08em]">
                Total:
              </th>
              <td className="border border-amber-700 px-3 py-3 text-right tnum">{rupees(totals.salary)}</td>
              <td className="border border-amber-700 px-3 py-3 text-right tnum">{rupees(totals.hra)}</td>
              <td className="border border-amber-700 px-3 py-3 text-right tnum">{rupees(totals.rent)}</td>
              <td className="border border-amber-700" />
              <td className="border border-amber-700 px-3 py-3 text-right font-bold tnum text-amber-100">
                {rupees(totals.exempt)}
              </td>
              <td className="border border-amber-700 px-3 py-3 text-right font-bold tnum">
                {rupees(totals.taxable)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="bg-amber-50/90 border-2 border-amber-500 p-7 text-navy-900 shadow-sm">
          <p className="text-[0.8rem] text-amber-800 font-semibold">Total HRA exempt u/s 10(13A)</p>
          <p className="mt-2 font-display text-[2rem] font-bold leading-none text-amber-600 tnum">
            {rupees(totals.exempt)}
          </p>
        </div>
        <div className="bg-paper-2 border border-rule p-7">
          <p className="text-[0.8rem] text-ink-3">Total Taxable HRA</p>
          <p className="mt-2 font-display text-[2rem] font-semibold leading-none text-navy-900 tnum">
            {rupees(totals.taxable)}
          </p>
        </div>
      </div>

      <p className="mt-8 border-l border-amber-500/50 pl-5 text-sm leading-relaxed text-ink-3">
        The exemption for each month is the least of: the house rent allowance
        actually received; rent paid over 10 percent of salary; and 50 percent
        of salary for a metro city, or 40 percent otherwise. Salary here means
        basic pay together with dearness allowance forming part of retirement
        benefits and any commission on turnover.
      </p>
    </div>
  );
}
