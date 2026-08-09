"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Facebook,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Twitter,
} from "lucide-react";
import Logo from "@/components/brand/Logo";
import MobileNav from "@/components/layout/MobileNav";
import { navigation, type NavItem } from "@/content/navigation";
import { contact } from "@/content/site";

const socialIcons = { facebook: Facebook, twitter: Twitter, linkedin: Linkedin };

const social = [
  { label: "Facebook", href: "https://www.facebook.com/login", icon: "facebook" },
  { label: "Twitter", href: "https://twitter.com/login?lang=en", icon: "twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/uas/login", icon: "linkedin" },
] as const;

const isExternal = (href: string) => href.startsWith("http");

export default function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Any navigation closes every layer of the menu.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (label: string, item: NavItem) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
    const firstGroup = item.children?.find((c) => c.children?.length);
    setActiveGroup(firstGroup ? firstGroup.label : null);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href) && href !== "#";

  return (
    <header className="sticky top-0 z-50">
      {/* ---- Utility bar ---------------------------------------- */}
      <div className="grain bg-navy-950 text-navy-100">
        <div className="mx-auto flex h-11 max-w-[88rem] items-center justify-between px-gutter">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={contact.emailHref}
              className="flex h-11 items-center gap-2 text-[0.7rem] tracking-wide transition-colors hover:text-amber-300 sm:text-xs"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden />
              <span>{contact.email}</span>
            </a>
            <span className="hidden h-3 w-px bg-navy-700 sm:block" aria-hidden />
            <a
              href={contact.phoneHref}
              className="hidden h-11 items-center gap-2 text-xs tracking-wide transition-colors hover:text-amber-300 sm:flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden />
              <span>{contact.phoneFooter}</span>
            </a>
          </div>

        </div>
      </div>

      {/* ---- Main bar ------------------------------------------- */}
      <div
        className={`border-b bg-paper/90 backdrop-blur-md transition-[border-color,box-shadow] duration-500 ${
          scrolled
            ? "border-rule shadow-[0_1px_24px_-12px_rgba(1,41,81,0.35)]"
            : "border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-gutter">
          <div
            className={`flex items-center transition-[height] duration-500 ${
              scrolled ? "h-20 sm:h-24" : "h-24 sm:h-28 lg:h-32"
            }`}
          >
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 xl:flex"
            onMouseLeave={scheduleClose}
          >
            {navigation.map((item) => {
              const hasChildren = !!item.children?.length;
              const active = openMenu === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => setOpenMenu(null)}
                    className={`relative flex min-h-11 items-center whitespace-nowrap px-2.5 text-[0.75rem] font-medium uppercase tracking-[0.07em] transition-colors 2xl:px-3 2xl:text-[0.78rem] 2xl:tracking-[0.1em] ${
                      isActive(item.href)
                        ? "text-amber-700"
                        : "text-navy-900 hover:text-amber-700"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span className="absolute inset-x-2.5 bottom-1 h-0.5 bg-amber-500" />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => open(item.label, item)}
                >
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-haspopup="true"
                    onClick={() =>
                      active ? setOpenMenu(null) : open(item.label, item)
                    }
                    className={`flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2.5 text-[0.75rem] font-medium uppercase tracking-[0.07em] transition-colors 2xl:px-3 2xl:text-[0.78rem] 2xl:tracking-[0.1em] ${
                      active ? "text-amber-700" : "text-navy-900 hover:text-amber-700"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        active ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence>
                    {active && (
                      <MegaPanel
                        item={item}
                        activeGroup={activeGroup}
                        setActiveGroup={setActiveGroup}
                        reduce={!!reduce}
                        onClose={() => setOpenMenu(null)}
                      />
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/query"
              className="hidden min-h-11 items-center gap-2 whitespace-nowrap bg-amber-500 px-5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white shadow-sm transition-colors duration-300 hover:bg-amber-600 lg:inline-flex 2xl:text-[0.72rem] 2xl:tracking-[0.14em]"
            >
              Raise a Query
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="grid h-11 w-11 place-items-center border border-rule text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}

/* ================================================================
   MEGA PANEL
   Two layouts: a simple column list for short menus (Services,
   Admin), and a two-pane category browser for Knowledge Bank —
   which carries roughly 180 links across three levels.
   ================================================================ */

function MegaPanel({
  item,
  activeGroup,
  setActiveGroup,
  reduce,
  onClose,
}: {
  item: NavItem;
  activeGroup: string | null;
  setActiveGroup: (v: string) => void;
  reduce: boolean;
  onClose: () => void;
}) {
  const children = item.children ?? [];
  const isDeep = children.some((c) => c.children?.length);

  const motionProps = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: -8 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: -8 },
    transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] as const },
  };

  /* ---- Simple dropdown (Services, Admin) ---- */
  if (!isDeep) {
    return (
      <motion.div
        {...motionProps}
        className="absolute left-0 top-full z-50 w-[22rem] border border-rule bg-paper shadow-[0_24px_60px_-24px_rgba(1,41,81,0.4)]"
      >
        <ul className="py-2">
          {children.map((child, i) => (
            <li key={child.label}>
              <PanelLink href={child.href} onClose={onClose}>
                <span className="eyebrow w-6 shrink-0 text-amber-500/80 tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{child.label}</span>
              </PanelLink>
            </li>
          ))}
        </ul>
      </motion.div>
    );
  }

  /* ---- Two-pane browser (Knowledge Bank) ---- */
  const active = children.find((c) => c.label === activeGroup) ?? children[0];
  const leaves = active.children ?? [];
  const nested = leaves.some((l) => l.children?.length);

  return (
    <motion.div
      {...motionProps}
      className="fixed left-1/2 top-[7.5rem] z-50 w-[min(72rem,calc(100vw-3rem))] -translate-x-1/2 border border-rule bg-paper shadow-[0_32px_80px_-32px_rgba(1,41,81,0.45)]"
    >
      <div className="grid grid-cols-[16rem_1fr]">
        {/* Categories */}
        <ul className="border-r border-rule bg-paper-2 py-3">
          {children.map((group) => {
            const on = group.label === active.label;
            return (
              <li key={group.label}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveGroup(group.label)}
                  onFocus={() => setActiveGroup(group.label)}
                  className={`flex w-full items-center justify-between gap-2 px-6 py-3 text-left text-sm font-medium transition-colors ${
                    on
                      ? "bg-paper text-amber-700"
                      : "text-navy-900 hover:text-amber-700"
                  }`}
                >
                  {group.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 -rotate-90 transition-opacity ${
                      on ? "opacity-100" : "opacity-30"
                    }`}
                    aria-hidden
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Links for the active category */}
        <div className="max-h-[min(30rem,calc(100vh-12rem))] overflow-y-auto p-7">
          <p className="eyebrow mb-5 text-navy-400">{active.label}</p>

          {nested ? (
            <div className="grid grid-cols-3 gap-x-8 gap-y-7">
              {leaves.map((sub) => (
                <div key={sub.label}>
                  <p className="mb-2 border-b border-rule pb-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-amber-700">
                    {sub.label}
                  </p>
                  <ul className="space-y-0.5">
                    {(sub.children ?? []).map((leaf) => (
                      <li key={leaf.href + leaf.label}>
                        <CompactLink href={leaf.href} onClose={onClose}>
                          {leaf.label}
                        </CompactLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ul className="grid grid-cols-3 gap-x-8 gap-y-0.5">
              {leaves.map((leaf) => (
                <li key={leaf.href + leaf.label}>
                  <CompactLink href={leaf.href} onClose={onClose}>
                    {leaf.label}
                  </CompactLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function PanelLink({
  href,
  children,
  onClose,
}: {
  href: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const cls =
    "flex items-center gap-3 px-6 py-3 text-sm text-navy-900 transition-colors hover:bg-paper-2 hover:text-amber-700";
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClose} className={cls}>
      {children}
    </Link>
  );
}

function CompactLink({
  href,
  children,
  onClose,
}: {
  href: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const cls =
    "block py-1 text-[0.82rem] leading-snug text-ink-2 transition-colors hover:text-amber-700";
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClose} className={cls}>
      {children}
    </Link>
  );
}
