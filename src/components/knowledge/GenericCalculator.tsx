"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import CalculatorShell from "@/components/knowledge/CalculatorShell";
import { compute, type Values } from "@/lib/calculators";
import type { CalcSpec } from "@/content/calculators";

const control =
  "w-full min-h-12 border border-rule bg-paper px-4 py-3 text-[0.95rem] text-ink transition-colors duration-200 hover:border-navy-300 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-500/40 tnum";

/** Renders any spec-driven calculator and recomputes on every keystroke. */
export default function GenericCalculator({ spec }: { spec: CalcSpec }) {
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(
      spec.fields.map((f) => [f.name, f.defaultValue ?? ""]),
    ),
  );

  const results = useMemo(
    () => compute(spec.slug, values),
    [spec.slug, values],
  );

  const set = (name: string, value: string) =>
    setValues((v) => ({ ...v, [name]: value }));

  return (
    <CalculatorShell
      results={results}
      notes={spec.notes ? [...spec.notes] : undefined}
      inputs={spec.fields.map((f) => {
        const id = `calc-${f.name}`;
        return (
          <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
            <label
              htmlFor={id}
              className="mb-2 block text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.08em] text-navy-800"
            >
              {f.label}
              {f.suffix && (
                <span className="ml-1.5 font-normal normal-case tracking-normal text-amber-700">
                  ({f.suffix})
                </span>
              )}
            </label>

            {f.kind === "select" ? (
              <div className="relative">
                <select
                  id={id}
                  value={values[f.name] ?? ""}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={`${control} appearance-none pr-11`}
                >
                  {f.options?.map((o) => (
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
            ) : (
              <input
                id={id}
                type={f.kind === "date" ? "date" : "number"}
                inputMode={f.kind === "date" ? undefined : "decimal"}
                step="any"
                min={f.kind === "date" ? undefined : "0"}
                value={values[f.name] ?? ""}
                onChange={(e) => set(f.name, e.target.value)}
                placeholder={f.kind === "date" ? undefined : "0"}
                className={control}
              />
            )}
          </div>
        );
      })}
    />
  );
}
