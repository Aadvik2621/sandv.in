"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import { site } from "@/content/site";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The original home page opened on an untitled three-image slideshow.
 * Here the firm's own facts carry the hero instead — established 1990,
 * four partners, three decades — with a single still image parallaxing
 * gently behind an asymmetric type lockup.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-paper border-b border-rule"
    >
      {/* Backdrop */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=60&w=1600"
          alt=""
          aria-hidden
          fill
          priority
          quality={40}
          sizes="(max-width: 768px) 640px, (max-width: 1280px) 1200px, 1600px"
          className="object-cover object-center opacity-10"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-br from-paper via-paper/95 to-amber-50/50"
      />

      <div className="mx-auto max-w-[88rem] px-gutter pb-12 pt-10 sm:pb-16 sm:pt-12 lg:pb-16 lg:pt-14">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-center">
          {/* ---- Left: Type lockup ---- */}
          <div className="lg:col-span-6">
            <motion.p
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="eyebrow mb-4 text-amber-700 font-semibold tracking-wider"
            >
              Established {site.established}
            </motion.p>

            <h1 className="text-[length:var(--text-display-1)] text-navy-900 font-bold">
              {["Chartered", "Accountants", "since 1990."].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.12 + i * 0.11,
                      ease: EASE,
                    }}
                    className={`block ${i === 2 ? "text-amber-500 italic font-semibold" : ""}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className="mt-5 border-l-4 border-amber-500 pl-6 text-[length:var(--text-lead)] leading-relaxed text-ink-2 max-w-xl"
            >
              Four partners. More than three decades of professional expertise
              across Audit, Banking, Consulting and Taxation.
            </motion.p>

            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Button href="#services" variant="amber">
                Our Services
              </Button>
              <Button href="/contact" variant="outline">
                Contact Us
              </Button>
            </motion.div>
          </div>

          {/* ---- Right: Expanded Hero Image with Golden Amber Frame ---- */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="relative lg:col-span-6"
          >
            <div className="relative w-full">
              {/* Background amber glow */}
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 rounded-3xl bg-amber-500/15 blur-2xl"
              />

              <figure className="relative overflow-hidden border-2 border-amber-500 bg-white p-2.5 shadow-2xl rounded-2xl">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/hero.png"
                    alt="Sekaran & Venkatesh Chartered Accountants team discussing client strategy in Chennai"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <figcaption className="bg-navy-900 px-6 py-3.5 text-white flex items-center justify-between font-medium rounded-b-xl mt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Mylapore, Chennai
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-wider text-amber-200">
                    Since 1990
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* ---- Stat rail ---- */}
        <motion.dl
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
          className="mt-12 grid grid-cols-2 divide-rule border-t border-rule pt-6 sm:mt-14 sm:grid-cols-4 sm:divide-x"
        >
          {[
            { n: "1990", l: "Established" },
            { n: "4", l: "Partners" },
            { n: "3+", l: "Decades" },
            { n: "8", l: "Service Lines" },
          ].map((s, i) => (
            <div
              key={s.l}
              className={`px-0 py-3 sm:px-8 ${i === 0 ? "sm:pl-0" : ""}`}
            >
              <dt className="font-display text-[2.25rem] font-bold leading-none text-amber-600 tnum sm:text-[2.65rem]">
                {s.n}
              </dt>
              <dd className="eyebrow mt-2.5 text-navy-900 font-medium">{s.l}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
