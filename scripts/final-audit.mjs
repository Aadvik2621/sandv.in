/**
 * Final pre-push audit.
 *
 *   node scripts/final-audit.mjs
 *
 * Walks every route reachable from the sitemap and from in-page links, then
 * for each one records: HTTP status, console errors, failed sub-resources,
 * broken images, <title>/<meta description>, h1 count, and any element that
 * overflows the viewport at 375px. Every internal link found anywhere on the
 * site is resolved; every external link is HEAD-checked once.
 */
import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.BASE ?? "http://localhost:4321";

/* ---------- 1. Collect routes from the sitemap ---------- */
const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const routes = [
  ...new Set(
    [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => new URL(m[1]).pathname)
      .concat("/"),
  ),
].sort();

console.log(`Sitemap lists ${routes.length} routes.\n`);

const browser = await chromium.launch({ executablePath: CHROME });
const results = [];
const internalLinks = new Map(); // href -> Set(found on)
const externalLinks = new Map();

for (const route of routes) {
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 200));
  });
  page.on("pageerror", (e) => pageErrors.push(String(e).slice(0, 200)));
  page.on("requestfailed", (r) =>
    failedRequests.push(`${r.url().slice(0, 120)} — ${r.failure()?.errorText}`),
  );
  page.on("response", (r) => {
    if (r.status() >= 400) {
      failedRequests.push(`${r.status()} ${r.url().slice(0, 120)}`);
    }
  });

  let status = 0;
  try {
    const resp = await page.goto(`${BASE}${route}`, {
      waitUntil: "networkidle",
      timeout: 45000,
    });
    status = resp?.status() ?? 0;
  } catch (e) {
    pageErrors.push(`NAVIGATION: ${String(e).slice(0, 160)}`);
  }

  // Let reveal animations settle so lazy content is in the DOM.
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(900);

  const data = await page.evaluate(() => {
    const overflow = [];
    const vw = document.documentElement.clientWidth;
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 1 || r.left < -1) {
        overflow.push(
          `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} right=${Math.round(r.right)}`,
        );
      }
    }

    const imgs = [...document.querySelectorAll("img")];
    return {
      title: document.title,
      description:
        document.querySelector('meta[name="description"]')?.content ?? "",
      canonical:
        document.querySelector('link[rel="canonical"]')?.getAttribute("href") ??
        "",
      ogTitle:
        document.querySelector('meta[property="og:title"]')?.content ?? "",
      h1s: [...document.querySelectorAll("h1")].map((h) =>
        h.textContent.trim().slice(0, 70),
      ),
      headingOrder: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(
        (h) => Number(h.tagName[1]),
      ),
      imgTotal: imgs.length,
      imgBroken: imgs
        .filter((i) => i.complete && i.naturalWidth === 0)
        .map((i) => i.src.slice(0, 100)),
      imgNoAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
      docScrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      overflow: [...new Set(overflow)].slice(0, 6),
      links: [...document.querySelectorAll("a[href]")].map((a) => ({
        href: a.getAttribute("href"),
        text: (a.textContent || "").trim().slice(0, 50),
        blankName: !(a.textContent || "").trim() && !a.getAttribute("aria-label"),
      })),
      buttonsNoName: [...document.querySelectorAll("button")].filter(
        (b) =>
          !(b.textContent || "").trim() &&
          !b.getAttribute("aria-label") &&
          !b.getAttribute("title"),
      ).length,
    };
  });

  for (const l of data.links) {
    const href = l.href;
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    if (href.startsWith("http")) {
      if (!externalLinks.has(href)) externalLinks.set(href, new Set());
      externalLinks.get(href).add(route);
    } else {
      const clean = href.split("#")[0];
      if (!clean) continue;
      if (!internalLinks.has(clean)) internalLinks.set(clean, new Set());
      internalLinks.get(clean).add(route);
    }
  }

  results.push({
    route,
    status,
    ...data,
    consoleErrors,
    pageErrors,
    failedRequests: [...new Set(failedRequests)],
  });

  const bad =
    status !== 200 ||
    consoleErrors.length ||
    pageErrors.length ||
    failedRequests.length ||
    data.imgBroken.length ||
    data.overflow.length ||
    data.h1s.length !== 1;
  console.log(`${bad ? "✗" : "✓"} ${String(status).padEnd(4)} ${route}`);
  await context.close();
}

/* ---------- 2. Resolve every internal link ---------- */
console.log(`\nResolving ${internalLinks.size} distinct internal links…`);
const brokenInternal = [];
for (const [href, sources] of internalLinks) {
  const url = href.startsWith("/") ? `${BASE}${href}` : `${BASE}/${href}`;
  const r = await fetch(url, { redirect: "follow" });
  if (r.status !== 200) {
    brokenInternal.push({ href, status: r.status, sources: [...sources] });
    console.log(`  ✗ ${r.status} ${href}  ← ${[...sources].join(", ")}`);
  }
}
if (!brokenInternal.length) console.log("  ✓ all internal links resolve 200");

/* ---------- 3. Check external links ---------- */
console.log(`\nChecking ${externalLinks.size} distinct external links…`);
const badExternal = [];
await Promise.all(
  [...externalLinks.keys()].map(async (href) => {
    try {
      const ctl = AbortSignal.timeout(15000);
      let r = await fetch(href, { method: "HEAD", redirect: "follow", signal: ctl });
      if (r.status === 405 || r.status === 403) {
        r = await fetch(href, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(15000) });
      }
      if (r.status >= 400) badExternal.push({ href, status: r.status });
    } catch (e) {
      badExternal.push({ href, status: `ERR ${String(e.message).slice(0, 40)}` });
    }
  }),
);
for (const b of badExternal) console.log(`  ⚠ ${b.status} ${b.href}`);
if (!badExternal.length) console.log("  ✓ all external links reachable");

/* ---------- 4. 404 page ---------- */
const notFound = await fetch(`${BASE}/this-route-does-not-exist-xyz`);
console.log(`\n404 handling: ${notFound.status} (expected 404)`);

await browser.close();
writeFileSync(
  "shots/audit-report.json",
  JSON.stringify({ results, brokenInternal, badExternal }, null, 2),
);

/* ---------- 5. Summary ---------- */
const fail = results.filter(
  (r) =>
    r.status !== 200 ||
    r.consoleErrors.length ||
    r.pageErrors.length ||
    r.failedRequests.length ||
    r.imgBroken.length ||
    r.overflow.length,
);
console.log("\n" + "=".repeat(64));
console.log(`Routes audited     : ${results.length}`);
console.log(`Routes with issues : ${fail.length}`);
console.log(`Broken internal    : ${brokenInternal.length}`);
console.log(`Unreachable extern : ${badExternal.length}`);
console.log(`Missing <title>    : ${results.filter((r) => !r.title).length}`);
console.log(`Missing meta desc  : ${results.filter((r) => !r.description).length}`);
console.log(`Not exactly one h1 : ${results.filter((r) => r.h1s.length !== 1).length}`);
console.log(`Images missing alt : ${results.reduce((n, r) => n + r.imgNoAlt, 0)}`);
console.log(`Unnamed buttons    : ${results.reduce((n, r) => n + r.buttonsNoName, 0)}`);
console.log("=".repeat(64));

for (const r of fail) {
  console.log(`\n${r.route}  [${r.status}]`);
  for (const e of r.pageErrors) console.log(`   pageerror : ${e}`);
  for (const e of r.consoleErrors) console.log(`   console   : ${e}`);
  for (const e of r.failedRequests) console.log(`   request   : ${e}`);
  for (const e of r.imgBroken) console.log(`   img broken: ${e}`);
  for (const e of r.overflow) console.log(`   overflow  : ${e}`);
}
