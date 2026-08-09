"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { gstSplit, rupees, type GstRow } from "@/lib/calculators";

const RATES = [0, 0.25, 3, 5, 12, 18, 28, 40];

const cell =
  "w-full min-h-11 border border-rule bg-paper px-2.5 py-2 text-right text-[0.85rem] tnum transition-colors hover:border-amber-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40";

let seq = 0;
const blank = (): GstRow => ({
  id: `row-${seq++}`,
  interState: false,
  rate: 18,
  amount: 0,
  cessRate: 0,
});

/** Multi-line GST working: each line splits into IGST, or CGST and SGST. */
export default function GstCalculator() {
  const [rows, setRows] = useState<GstRow[]>(() => [blank()]);

  const computed = useMemo(
    () => rows.map((r) => ({ row: r, ...gstSplit(r) })),
    [rows],
  );

  const totals = computed.reduce(
    (a, c) => ({
      amount: a.amount + c.row.amount,
      igst: a.igst + c.igst,
      cgst: a.cgst + c.cgst,
      sgst: a.sgst + c.sgst,
      cess: a.cess + c.cess,
      tax: a.tax + c.tax + c.cess,
      total: a.total + c.total,
    }),
    { amount: 0, igst: 0, cgst: 0, sgst: 0, cess: 0, tax: 0, total: 0 },
  );

  const update = (id: string, patch: Partial<GstRow>) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <div>
      <div className="-mx-gutter overflow-x-auto px-gutter sm:mx-0 sm:px-0">
        <table className="w-full min-w-[52rem] border-collapse text-sm">
          <caption className="sr-only">GST working by line of supply</caption>
          <thead>
            <tr>
              {[
                "Type Of Sale",
                "Rate OF Tax",
                "Taxable Amount",
                "Rate of Cess",
                "IGST",
                "CGST",
                "SGST",
                "CESS",
                "",
              ].map((h, i) => (
                <th
                  key={h + i}
                  scope="col"
                  className="border border-amber-600 bg-amber-500 px-3 py-2.5 text-left text-[0.68rem] font-bold uppercase tracking-[0.08em] text-white"
                >
                  {h || <span className="sr-only">Remove</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {computed.map((c, i) => (
              <tr key={c.row.id} className={i % 2 ? "bg-paper-2" : ""}>
                <td className="border border-rule p-1">
                  <select
                    aria-label={`Type of sale, line ${i + 1}`}
                    value={c.row.interState ? "inter" : "intra"}
                    onChange={(e) =>
                      update(c.row.id, { interState: e.target.value === "inter" })
                    }
                    className={`${cell} text-left`}
                  >
                    <option value="intra">Intra State Sale</option>
                    <option value="inter">Inter State Sale</option>
                  </select>
                </td>
                <td className="border border-rule p-1">
                  <select
                    aria-label={`Rate of tax, line ${i + 1}`}
                    value={c.row.rate}
                    onChange={(e) =>
                      update(c.row.id, { rate: Number(e.target.value) })
                    }
                    className={`${cell} text-left`}
                  >
                    {RATES.map((r) => (
                      <option key={r} value={r}>
                        {r} %
                      </option>
                    ))}
                  </select>
                </td>
                <td className="border border-rule p-1">
                  <input
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    aria-label={`Taxable amount, line ${i + 1}`}
                    value={c.row.amount || ""}
                    onChange={(e) =>
                      update(c.row.id, { amount: Number(e.target.value) || 0 })
                    }
                    placeholder="0"
                    className={cell}
                  />
                </td>
                <td className="border border-rule p-1">
                  <input
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    aria-label={`Rate of cess, line ${i + 1}`}
                    value={c.row.cessRate || ""}
                    onChange={(e) =>
                      update(c.row.id, { cessRate: Number(e.target.value) || 0 })
                    }
                    placeholder="0"
                    className={cell}
                  />
                </td>
                <td className="border border-rule px-3 py-2 text-right tnum text-navy-900 font-medium">
                  {c.igst ? rupees(c.igst) : "—"}
                </td>
                <td className="border border-rule px-3 py-2 text-right tnum text-navy-900 font-medium">
                  {c.cgst ? rupees(c.cgst) : "—"}
                </td>
                <td className="border border-rule px-3 py-2 text-right tnum text-navy-900 font-medium">
                  {c.sgst ? rupees(c.sgst) : "—"}
                </td>
                <td className="border border-rule px-3 py-2 text-right tnum text-navy-900 font-medium">
                  {c.cess ? rupees(c.cess) : "—"}
                </td>
                <td className="border border-rule p-1 text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setRows((rs) =>
                        rs.length > 1 ? rs.filter((r) => r.id !== c.row.id) : rs,
                      )
                    }
                    disabled={rows.length === 1}
                    aria-label={`Remove line ${i + 1}`}
                    className="grid h-11 w-11 place-items-center text-navy-400 transition-colors hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={() => setRows((rs) => [...rs, blank()])}
        className="mt-5 inline-flex min-h-12 items-center gap-2 border border-amber-500 bg-amber-50 px-6 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-amber-700 transition-colors duration-300 hover:border-amber-600 hover:bg-amber-500 hover:text-white"
      >
        <Plus className="h-4 w-4" aria-hidden />
        Add line
      </button>

      {/* ---- Summaries ---- */}
      <div aria-live="polite" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Total Amount :", value: totals.total, big: true },
          { label: "Total Tax :", value: totals.tax, big: true },
          { label: "Total IGST :", value: totals.igst },
          { label: "Total CGST :", value: totals.cgst },
          { label: "Total SGST :", value: totals.sgst },
          { label: "Total CESS :", value: totals.cess },
        ].map((t) => (
          <div
            key={t.label}
            className={
              t.big
                ? "bg-amber-50/90 border-2 border-amber-500 p-7 text-navy-900 shadow-sm"
                : "bg-paper-2 border border-rule p-7 text-navy-900"
            }
          >
            <p className={`text-[0.8rem] ${t.big ? "text-amber-800 font-semibold" : "text-ink-3"}`}>
              {t.label}
            </p>
            <p
              className={`mt-2 font-display font-semibold leading-none tnum ${
                t.big
                  ? "text-[1.75rem] text-amber-600 font-bold"
                  : "text-[1.4rem] text-navy-900"
              }`}
            >
              {rupees(t.value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
