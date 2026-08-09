"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";

/** Tab labels exactly as they appear on /News.aspx. */
const TABS = ["Business News", "National News", "International News"] as const;

export default function NewsTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]>(TABS[0]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="News categories"
        className="flex flex-wrap gap-1 border-b border-rule"
      >
        {TABS.map((t) => {
          const on = t === active;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={on}
              aria-controls={`panel-${t.replace(/\s/g, "-")}`}
              id={`tab-${t.replace(/\s/g, "-")}`}
              onClick={() => setActive(t)}
              className={`relative min-h-12 px-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                on ? "text-navy-900" : "text-ink-3 hover:text-navy-900"
              }`}
            >
              {t}
              {on && (
                <motion.span
                  layoutId="news-tab"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-amber-500"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.replace(/\s/g, "-")}`}
        aria-labelledby={`tab-${active.replace(/\s/g, "-")}`}
        className="py-16 text-center sm:py-24"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center border border-rule text-navy-300">
          <Newspaper className="h-6 w-6" aria-hidden />
        </span>
        <p className="mt-6 font-display text-[1.4rem] font-semibold text-navy-900">
          No {active.toLowerCase()} published yet
        </p>
        <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-3">
          Professional updates the firm is currently carrying are collected
          under Whats New.
        </p>
        <Link
          href="/whats-new"
          className="mt-8 inline-flex min-h-12 items-center border border-navy-900/25 px-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors duration-300 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
        >
          Go to Whats New
        </Link>
      </div>
    </div>
  );
}
