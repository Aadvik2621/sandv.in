import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
for (const [route, w] of [["/knowledge/calculators/gst-calculator",375],["/knowledge/calculators/hra",375],["/",375]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:4321"+route, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => {
    window.scrollTo(9999, 0);
    return { scrollX: window.scrollX, docScroll: document.documentElement.scrollWidth, bodyScroll: document.body.scrollWidth, clientW: document.documentElement.clientWidth };
  });
  console.log(route, w, JSON.stringify(r));
  await ctx.close();
}
await browser.close();
