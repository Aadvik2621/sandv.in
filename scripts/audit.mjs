/**
 * Responsive + console audit.
 *   node scripts/audit.mjs <route...>
 * Reports horizontal overflow, the elements causing it, console errors,
 * failed requests, and small touch targets. Writes screenshots to shots/.
 */
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const CHROME =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = process.env.OUT ?? "shots";
const routes = process.argv.slice(2);
const widths = (process.env.WIDTHS ?? "375,768,1440").split(",").map(Number);

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME });
let problems = 0;

for (const route of routes) {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    const errors = [];
    const failed = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("requestfailed", (r) =>
      failed.push(`${r.url()} — ${r.failure()?.errorText}`),
    );

    await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
    // Let scroll-triggered reveals settle.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);

    const report = await page.evaluate((vw) => {
      // The authoritative test: can the visitor actually scroll sideways?
      window.scrollTo(9999, 0);
      const scrolled = window.scrollX;
      window.scrollTo(0, 0);
      const overflow = scrolled > 0 ? document.body.scrollWidth - vw : 0;

      const insideScroller = (el) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const ox = getComputedStyle(p).overflowX;
          if (ox === "auto" || ox === "scroll" || ox === "hidden" || ox === "clip") return true;
        }
        return false;
      };

      const culprits = [];
      if (overflow > 0) {
        for (const el of document.querySelectorAll("body *")) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (insideScroller(el)) continue;
          if (r.right > vw + 1 || r.left < -1) {
            const cs = getComputedStyle(el);
            if (cs.position === "fixed") continue;
            culprits.push({
              tag: el.tagName.toLowerCase(),
              cls: (el.className?.toString?.() ?? "").slice(0, 90),
              left: Math.round(r.left),
              right: Math.round(r.right),
              w: Math.round(r.width),
            });
          }
        }
      }

      // WCAG 2.2 AA (2.5.8 Target Size, Minimum) requires 24px; primary
      // controls are held to 44px separately by design.
      const small = [];
      for (const el of document.querySelectorAll(
        "a, button, input, select, textarea, [role=tab], [role=button]",
      )) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (el.closest(".sr-only") || el.classList.contains("sr-only")) continue;
        // A control wrapped in a large label takes the label as its target.
        const label = el.closest("label");
        if (label && label.getBoundingClientRect().height >= 24) continue;
        if (r.height < 24) {
          small.push({
            tag: el.tagName.toLowerCase(),
            text: (el.textContent ?? "").trim().slice(0, 40),
            h: Math.round(r.height),
          });
        }
      }

      // Headings, for hierarchy checking.
      const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(
        (h) => `${h.tagName} ${(h.textContent ?? "").trim().slice(0, 55)}`,
      );

      return {
        overflow,
        culprits: culprits.slice(0, 12),
        small: small.slice(0, 10),
        h1Count: document.querySelectorAll("h1").length,
        headings: headings.slice(0, 14),
        title: document.title,
        desc:
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute("content")
            ?.slice(0, 80) ?? "(none)",
      };
    }, width);

    const name = `${route === "/" ? "home" : route.replace(/\//g, "-").slice(1)}-${width}`;
    await page.screenshot({
      path: `${OUT}/${name}.png`,
      fullPage: width !== 1440,
    });

    const bad =
      report.overflow > 1 ||
      errors.length ||
      failed.length ||
      report.small.length ||
      report.h1Count !== 1;
    if (bad) problems++;

    console.log(`\n${bad ? "✗" : "✓"} ${route} @ ${width}`);
    if (width === widths[0]) {
      console.log(`   title: ${report.title}`);
      console.log(`   desc:  ${report.desc}`);
      console.log(`   h1:    ${report.h1Count}`);
    }
    if (report.overflow > 1) {
      console.log(`   OVERFLOW +${report.overflow}px`);
      for (const c of report.culprits)
        console.log(`     <${c.tag}> l=${c.left} r=${c.right} w=${c.w} .${c.cls}`);
    }
    if (report.small.length)
      console.log(
        `   SMALL TARGETS: ${report.small.map((s) => `${s.tag}(${s.h}px)"${s.text}"`).join(", ")}`,
      );
    if (errors.length) console.log(`   CONSOLE: ${errors.join(" | ")}`);
    if (failed.length) console.log(`   FAILED REQ: ${failed.join(" | ")}`);

    await context.close();
  }
}

await browser.close();
console.log(`\n${problems === 0 ? "All clean." : `${problems} viewport(s) with issues.`}`);
