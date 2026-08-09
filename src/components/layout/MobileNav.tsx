"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Mail, Phone, X } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { navigation, type NavItem } from "@/content/navigation";
import { contact } from "@/content/site";

const isExternal = (href: string) => href.startsWith("http");

/**
 * Full-screen drawer. The live site's menu runs three levels deep and
 * roughly 200 items, so the mobile pattern is a nested accordion — only
 * one branch open at a time, every row a 48px touch target.
 */
export default function MobileNav({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [openL1, setOpenL1] = useState<string | null>(null);
  const [openL2, setOpenL2] = useState<string | null>(null);

  // Lock the page behind the drawer without losing scroll position.
  useEffect(() => {
    const y = window.scrollY;
    const { body } = document;
    const prev = body.style.cssText;
    body.style.cssText = `position:fixed;top:${-y}px;left:0;right:0;overflow:hidden;`;
    return () => {
      body.style.cssText = prev;
      window.scrollTo(0, y);
    };
  }, []);

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[60] flex flex-col bg-paper xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      {/* Drawer header */}
      <div className="flex shrink-0 items-center justify-between border-b border-rule px-gutter py-4">
        <Logo />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-11 w-11 place-items-center border border-rule text-navy-900 transition-colors hover:border-amber-500 hover:text-amber-600"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* Scrolling menu */}
      <nav
        aria-label="Mobile"
        className="flex-1 overflow-y-auto overscroll-contain px-gutter py-4"
      >
        <ul className="divide-y divide-rule">
          {navigation.map((item, i) => (
            <motion.li
              key={item.label}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.045, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Row
                item={item}
                level={1}
                isOpen={openL1 === item.label}
                onToggle={() => {
                  setOpenL1(openL1 === item.label ? null : item.label);
                  setOpenL2(null);
                }}
                openChild={openL2}
                onToggleChild={(l) => setOpenL2(openL2 === l ? null : l)}
                onNavigate={onClose}
              />
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Drawer footer */}
      <div className="shrink-0 space-y-3 border-t border-rule px-gutter py-5 bg-paper-2">
        <Link
          href="/query"
          onClick={onClose}
          className="flex h-12 w-full items-center justify-center gap-2 bg-amber-500 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white shadow-sm hover:bg-amber-600"
        >
          Raise a Query
        </Link>
        <div className="flex flex-col gap-1 pt-1">
          <a
            href={contact.emailHref}
            className="flex min-h-11 items-center gap-3 text-sm text-navy-900"
          >
            <Mail className="h-4 w-4 text-amber-600" aria-hidden />
            {contact.email}
          </a>
          <a
            href={contact.phoneHref}
            className="flex min-h-11 items-center gap-3 text-sm text-navy-900"
          >
            <Phone className="h-4 w-4 text-amber-600" aria-hidden />
            {contact.phoneFooter}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function Row({
  item,
  level,
  isOpen,
  onToggle,
  openChild,
  onToggleChild,
  onNavigate,
}: {
  item: NavItem;
  level: 1 | 2;
  isOpen: boolean;
  onToggle: () => void;
  openChild?: string | null;
  onToggleChild?: (label: string) => void;
  onNavigate: () => void;
}) {
  const kids = item.children ?? [];
  const size =
    level === 1
      ? "text-[1.0625rem] font-medium text-navy-900"
      : "text-[0.9rem] text-ink-2";

  if (!kids.length) {
    return <Leaf href={item.href} label={item.label} cls={size} onNavigate={onNavigate} />;
  }

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left ${size}`}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-amber-400 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <ul className="ml-3 space-y-0 border-l border-navy-800 pb-2 pl-4">
          {kids.map((kid) =>
            kid.children?.length && level === 1 ? (
              <li key={kid.label}>
                <Row
                  item={kid}
                  level={2}
                  isOpen={openChild === kid.label}
                  onToggle={() => onToggleChild?.(kid.label)}
                  onNavigate={onNavigate}
                />
              </li>
            ) : (
              <li key={kid.href + kid.label}>
                <Leaf
                  href={kid.href}
                  label={kid.label}
                  cls="text-[0.875rem] text-navy-200"
                  onNavigate={onNavigate}
                />
              </li>
            ),
          )}
        </ul>
      </motion.div>
    </div>
  );
}

function Leaf({
  href,
  label,
  cls,
  onNavigate,
}: {
  href: string;
  label: string;
  cls: string;
  onNavigate: () => void;
}) {
  const base = `flex min-h-12 items-center justify-between gap-3 py-2.5 transition-colors hover:text-amber-400 ${cls}`;

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
        <span>{label}</span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
      </a>
    );
  }
  return (
    <Link href={href} onClick={onNavigate} className={base}>
      <span>{label}</span>
    </Link>
  );
}
