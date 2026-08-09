"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * The live site prints a raw hit counter in its footer. Kept — the number
 * and its label are the client's own — but counted up once on entry so it
 * reads as a proof point rather than a leftover widget.
 */
export default function VisitorCounter({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-48px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const duration = 1600;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // ease-out-expo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <div ref={ref} className="md:text-right">
      <p className="font-display text-[2.75rem] font-semibold leading-none text-amber-400 tnum">
        {display.toLocaleString("en-IN")}
      </p>
      <p className="eyebrow mt-2 text-navy-400">{label}</p>
    </div>
  );
}
