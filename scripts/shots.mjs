import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const shots = [
  ["/partners", 1440, "partners"],
  ["/knowledge", 1440, "knowledge"],
  ["/knowledge/calculators/emi", 1440, "calc-emi"],
  ["/knowledge/utilities/cost-inflation-index", 1440, "util-cii"],
  ["/services/tax-advisory-and-management", 1440, "service"],
  ["/contact", 375, "contact-mobile"],
];
for (const [route, w, name] of shots) {
  const ctx = await b.newContext({ viewport: { width: w, height: w === 375 ? 900 : 1100 } });
  const p = await ctx.newPage();
  await p.goto("http://localhost:4321" + route, { waitUntil: "networkidle" });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(800);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(700);
  await p.screenshot({ path: `shots/final-${name}.png`, fullPage: w === 375 });
  await ctx.close();
}
// Mobile menu open
const ctx = await b.newContext({ viewport: { width: 375, height: 812 } });
const p = await ctx.newPage();
await p.goto("http://localhost:4321/", { waitUntil: "networkidle" });
await p.click('button[aria-label="Open menu"]');
await p.waitForTimeout(900);
await p.getByRole('dialog').getByRole('button', { name: 'Knowledge Bank' }).click();
await p.waitForTimeout(700);
await p.screenshot({ path: "shots/final-mobile-menu.png" });
await b.close();
console.log("done");
