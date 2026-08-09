/**
 * Content fidelity check.
 *
 * For each rebuilt page, compares its rendered text against the text of the
 * corresponding page crawled from www.sandv.in, and reports any source
 * content that did not make it across.
 */
import { chromium } from "playwright-core";
import { readFileSync, readdirSync } from "node:fs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = "http://localhost:4321";
const CRAWL = ".crawl";

/** Rebuilt route -> crawled source file. */
const PAGES = [
  ["/", "resource_home.aspx"],
  ["/partners", "resource_Partners.aspx"],
  ["/contact", "resource_Contact_Us.aspx"],
  ["/careers", "resource_Career.aspx"],
  ["/query", "NewThemeQuerysheet.aspx"],
  ["/services/audit-and-advisory", "svc_Audit_Advisory.html"],
  ["/services/tax-advisory-and-management", "svc_Tax_Advisory.html"],
  ["/services/accounting-process-outsourcing", "svc_Accounting_Process_Outsourcing.html"],
  ["/services/management-consulting", "svc_Management_Consulting.html"],
  ["/services/virtual-cfos", "svc_Virtual_CFOs.html"],
  ["/services/financial-structuring-and-transaction", "svc_Financial_Structuring.html"],
  ["/services/technology-consulting", "svc_Technology_Consulting.html"],
  ["/services/company-secretarial-services", "svc_Company_Secretarial.html"],
];

// Every Utilities page, matched to its crawl by slug.
for (const f of readdirSync(`${CRAWL}/kb`)) {
  if (!f.startsWith("utilities_")) continue;
  const slug = f.replace("utilities_", "").replace(".html", "");
  PAGES.push([`/knowledge/utilities/${slug}`, `kb/${f}`]);
}

/** Text of the content region of a crawled ASP.NET page. */
function sourceText(file) {
  let d = readFileSync(`${CRAWL}/${file}`, "utf8");
  d = d.replace(/<input[^>]*>/gi, "");
  d = d.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ");
  const marker = d.indexOf("HomepagecontentControl_C");
  if (marker === -1) return "";
  // The marker sits inside an attribute; start after that tag closes so the
  // comparison sees content rather than markup.
  const i = d.indexOf(">", marker) + 1;
  let j = d.indexOf("FooterrControl1_tbl");
  // That marker also sits inside an attribute; stop before its tag opens.
  if (j !== -1) j = d.lastIndexOf("<", j);
  return normalize(d.slice(i, j === -1 ? undefined : j).replace(/<[^>]+>/g, " "));
}

function normalize(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

/** Comparable tokens: words and numbers, lowercased, punctuation removed. */
function tokens(s) {
  return normalize(s)
    .toLowerCase()
    .split(/[^a-z0-9%./-]+/)
    .filter((t) => t.length > 1 && t !== "..." && !/^[-./]+$/.test(t));
}

const browser = await chromium.launch({ executablePath: CHROME });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();

let failures = 0;
let checked = 0;

for (const [route, file] of PAGES) {
  const src = sourceText(file);
  if (!src) {
    console.log(`?  ${route} — no source content region found in ${file}`);
    continue;
  }

  await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);
  const rendered = await page.evaluate(() => document.body.innerText);

  const have = new Set(tokens(rendered));
  const want = tokens(src);

  // Count how often each token is missing, keeping duplicates collapsed.
  const missing = [...new Set(want.filter((t) => !have.has(t)))];
  const coverage = want.length ? (1 - missing.length / new Set(want).size) * 100 : 100;

  checked++;
  const ok = missing.length === 0;
  if (!ok) failures++;

  console.log(
    `${ok ? "✓" : "✗"} ${route.padEnd(46)} ${coverage.toFixed(1)}% of source terms present` +
      (ok ? "" : ` — ${missing.length} missing`),
  );
  if (!ok) console.log(`     ${missing.slice(0, 18).join(" · ")}`);
}

await browser.close();
console.log(
  `\n${checked} pages checked · ${checked - failures} complete · ${failures} with gaps`,
);
