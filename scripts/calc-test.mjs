/**
 * Functional checks on the calculators, driven through the real UI.
 * Expected values are worked independently from the underlying formulae.
 */
import { chromium } from "playwright-core";

const BASE = "http://localhost:4321/knowledge/calculators";
const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();

let pass = 0;
let fail = 0;

const check = (name, actual, expected) => {
  const ok = String(actual).includes(expected);
  console.log(`${ok ? "✓" : "✗"} ${name.padEnd(42)} got "${actual}"${ok ? "" : `  expected to contain "${expected}"`}`);
  ok ? pass++ : fail++;
};

const resultText = () => page.locator('[aria-live="polite"]').first().innerText();

/* ---- EMI: ₹10,00,000 at 9% p.a. over 120 monthly instalments ---- */
await page.goto(`${BASE}/emi`, { waitUntil: "networkidle" });
await page.fill("#calc-principal", "1000000");
await page.fill("#calc-count", "120");
await page.fill("#calc-rate", "9");
await page.waitForTimeout(300);
check("EMI instalment (expect ₹12,667.58)", await resultText(), "12,667.58");

/* ---- GST: intra-state supply of ₹1,00,000 at 18% ---- */
await page.goto(`${BASE}/gst-calculator`, { waitUntil: "networkidle" });
await page.fill('input[aria-label="Taxable amount, line 1"]', "100000");
await page.waitForTimeout(300);
{
  const t = await page.locator('[aria-live="polite"]').innerText();
  check("GST total amount (expect ₹1,18,000)", t.match(/Total Amount :\n([^\n]+)/)?.[1] ?? t, "1,18,000.00");
  check("GST CGST + SGST (expect ₹9,000 each)", (t.match(/9,000\.00/g) ?? []).length >= 2 ? "two 9,000.00 entries" : t, "two 9,000.00 entries");
  check("GST total tax (expect ₹18,000)", t, "18,000.00");
}

/* ---- HRA: metro, salary 50,000 · HRA 20,000 · rent 25,000 for April ---- */
await page.goto(`${BASE}/hra`, { waitUntil: "networkidle" });
await page.check('input[type="checkbox"] >> nth=0'); // metro for every month
await page.fill('input[aria-label="salary for April"]', "50000");
await page.fill('input[aria-label="hra for April"]', "20000");
await page.fill('input[aria-label="rent for April"]', "25000");
await page.waitForTimeout(300);
{
  const row = await page.locator("tbody tr").first().innerText();
  check("HRA April exempt (expect ₹20,000)", row.replace(/\n/g, " "), "20,000.00");
}

/* ---- Income tax: new regime, FY 2025-26, salaried, gross ₹15,00,000 ---- */
await page.goto(`${BASE}/tax-calculator`, { waitUntil: "networkidle" });
await page.fill("#gross", "1500000");
await page.waitForTimeout(300);
{
  const t = await resultText();
  check("Income tax total (expect ₹97,500)", t, "97,500.00");
  check("Income tax taxable (expect ₹14,25,000)", t, "14,25,000.00");
}

/* ---- TDS: 194J professional fees, ₹2,00,000 with PAN → 10% ---- */
await page.goto(`${BASE}/tds-calculator`, { waitUntil: "networkidle" });
await page.selectOption("#tds-section", "194j-prof");
await page.fill("#tds-amount", "200000");
await page.waitForTimeout(300);
check("TDS 194J (expect ₹20,000)", await resultText(), "20,000.00");

/* ---- Net worth: 10,00,000 + 5,00,000 − 1,00,000 − 50,000 − 25,000 ---- */
await page.goto(`${BASE}/calculate-net-worth`, { waitUntil: "networkidle" });
for (const [id, v] of [
  ["#calc-capital", "1000000"],
  ["#calc-reserves", "500000"],
  ["#calc-losses", "100000"],
  ["#calc-deferred", "50000"],
  ["#calc-misc", "25000"],
]) await page.fill(id, v);
await page.waitForTimeout(300);
check("Net worth (expect ₹13,25,000)", await resultText(), "13,25,000.00");

/* ---- GST MRP: old MRP 118 at 18% moving to 5% → 105 ---- */
await page.goto(`${BASE}/gst-mrp-calculator`, { waitUntil: "networkidle" });
await page.fill("#calc-oldMrp", "118");
await page.fill("#calc-oldRate", "18");
await page.fill("#calc-newRate", "5");
await page.waitForTimeout(300);
check("New MRP (expect ₹105.00)", await resultText(), "105.00");

await browser.close();
console.log(`\n${pass} passed · ${fail} failed`);
process.exit(fail ? 1 : 0);
