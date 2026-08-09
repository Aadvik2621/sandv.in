"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Filter } from "lucide-react";
import type { ComplianceEvent } from "@/content/events";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Category filter + grouped due-date list. Filtering is instant and local. */
export default function ComplianceCalendar({
  events,
  categories,
}: {
  events: ComplianceEvent[];
  categories: string[];
}) {
  const [category, setCategory] = useState(categories[0]);
  const reduce = useReducedMotion();

  const groups = useMemo(() => {
    const filtered =
      category === categories[0]
        ? events
        : events.filter((e) => e.category === category);

    const byDate = new Map<string, ComplianceEvent[]>();
    for (const e of filtered) {
      const list = byDate.get(e.date) ?? [];
      list.push(e);
      byDate.set(e.date, list);
    }
    return [...byDate.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [category, categories, events]);

  const total = groups.reduce((n, [, list]) => n + list.length, 0);

  return (
    <div>
      {/* ---- Filter rail ---- */}
      <div className="mb-10 flex flex-col gap-5 border-b border-rule pb-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const on = c === category;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={on}
                className={`min-h-11 border px-4 text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 ${
                  on
                    ? "border-amber-500 bg-amber-500 text-white font-bold shadow-sm"
                    : "border-rule text-navy-900 hover:border-amber-500 hover:text-amber-700"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <p className="flex shrink-0 items-center gap-2 text-sm text-ink-3">
          <Filter className="h-4 w-4 text-amber-700" aria-hidden />
          <span className="tnum">{total}</span> due{" "}
          {total === 1 ? "date" : "dates"}
        </p>
      </div>

      {/* ---- Grouped list ---- */}
      <div aria-live="polite">
        {groups.length === 0 ? (
          <p className="py-16 text-center text-ink-3">
            No due dates in this category.
          </p>
        ) : (
          <ul className="space-y-px">
            <AnimatePresence initial={false}>
              {groups.map(([date, list]) => {
                const d = new Date(`${date}T00:00:00`);
                return (
                  <motion.li
                    key={date}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="grid gap-x-8 gap-y-4 border-b border-rule py-7 sm:grid-cols-[8rem_1fr]"
                  >
                    {/* Date plate */}
                    <div className="flex items-start gap-3 sm:block">
                      <span className="grid h-14 w-14 shrink-0 place-items-center border border-navy-900/15 sm:h-auto sm:w-auto sm:border-0">
                        <span className="block text-center">
                          <span className="block font-display text-[1.75rem] font-semibold leading-none text-navy-900 tnum sm:text-[2.5rem]">
                            {String(d.getDate()).padStart(2, "0")}
                          </span>
                        </span>
                      </span>
                      <span className="eyebrow pt-1 text-amber-700 sm:mt-2 sm:block sm:pt-0">
                        {MONTHS[d.getMonth()]} {d.getFullYear()}
                      </span>
                    </div>

                    {/* Entries for that date */}
                    <ul className="space-y-5">
                      {list.map((e) => (
                        <li key={e.form + e.description}>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="border border-amber-500/40 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-amber-700">
                              {e.category}
                            </span>
                            <h3 className="font-display text-[1.1rem] font-semibold text-navy-900">
                              {e.form}
                            </h3>
                          </div>
                          <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-3">
                            {e.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>

      <p className="mt-10 flex items-start gap-3 border-l border-amber-500/50 pl-5 text-sm leading-relaxed text-ink-3">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden />
        <span>
          Due dates are provided for general guidance. Confirm the applicable
          date for your circumstances with the firm before filing.
        </span>
      </p>
    </div>
  );
}
