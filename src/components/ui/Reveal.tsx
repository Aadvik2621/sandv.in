"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll-triggered reveal. Fires once, respects prefers-reduced-motion
 * (in which case content simply appears), and never animates layout-
 * affecting properties — only transform and opacity.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "header";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];

  return (
    <M
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </M>
  );
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

/** Parent that staggers its <RevealItem> children into view. */
export function RevealGroup({
  children,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
}) {
  const M = motion[as];
  return (
    <M
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-64px" }}
      className={className}
    >
      {children}
    </M>
  );
}

export function RevealItem({
  children,
  className = "",
  as = "div",
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  y?: number;
}) {
  const reduce = useReducedMotion();
  const M = motion[as];

  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: EASE },
    },
  };

  return (
    <M variants={variants} className={className}>
      {children}
    </M>
  );
}
