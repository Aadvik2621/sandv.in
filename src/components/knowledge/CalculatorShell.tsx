"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Result } from "@/lib/calculators";

/**
 * Shared chrome for every calculator: inputs on the left, a sticky results
 * plate on the right. Results update live, so there is no submit button
 * and the output is announced politely to assistive technology.
 */
export default function CalculatorShell({
  inputs,
  results,
  notes,
  footnote,
}: {
  inputs: React.ReactNode;
  results: Result[];
  notes?: string[];
  footnote?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const primary = results.find((r) => r.primary);
  const rest = results.filter((r) => !r.primary);

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
      {/* ---- Inputs ---- */}
      <div className="lg:col-span-7">
        <div className="grid gap-5 sm:grid-cols-2">{inputs}</div>

        {notes && notes.length > 0 && (
          <div className="mt-10 border-t border-rule pt-7">
            <p className="eyebrow mb-4 text-amber-700">Important Notes</p>
            <ul className="space-y-3">
              {notes.map((n) => (
                <li key={n} className="flex gap-3 text-sm leading-relaxed text-ink-3">
                  <span className="mt-2 h-1 w-3 shrink-0 bg-amber-500" aria-hidden />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* ---- Results ---- */}
      <div className="lg:col-span-5">
        <div
          aria-live="polite"
          className="bg-amber-50/80 border-2 border-amber-500 p-8 text-navy-900 shadow-md lg:sticky lg:top-40"
        >
          <p className="eyebrow mb-7 text-amber-700 font-semibold tracking-wider">
            Result
          </p>

          {primary && (
            <div className="mb-8 border-b border-rule pb-8">
              <p className="text-[0.8rem] leading-snug text-ink-3">
                {primary.label}
              </p>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={primary.value}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2 break-words font-display text-[clamp(1.75rem,1.2rem+1.8vw,2.5rem)] font-bold leading-tight text-amber-600 tnum"
                >
                  {primary.value}
                </motion.p>
              </AnimatePresence>
            </div>
          )}

          <dl className="space-y-4">
            {rest.map((r) => (
              <div
                key={r.label}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
              >
                <dt
                  className={`text-[0.82rem] leading-snug ${
                    r.muted ? "text-ink-3" : "text-navy-900"
                  }`}
                >
                  {r.label}
                </dt>
                <dd
                  className={`shrink-0 tnum ${
                    r.muted
                      ? "text-[0.85rem] text-ink-3"
                      : "text-[0.95rem] font-semibold text-navy-900"
                  }`}
                >
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>

          {footnote && (
            <div className="mt-8 border-t border-rule pt-6 text-[0.78rem] leading-relaxed text-ink-3">
              {footnote}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
