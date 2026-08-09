import { chromium } from "playwright-core";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath: CHROME });
const ctx = await browser.newContext({ viewport: { width: 375, height: 900 } });
const page = await ctx.newPage();

page.on("console", (m) => console.log(`[${m.type()}]`, m.text().slice(0, 300)));
page.on("pageerror", (e) => console.log("[pageerror]", e.message.slice(0, 400)));

const url = process.argv[2];
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

const info = await page.evaluate(() => {
  const out = { body: document.body.scrollWidth, doc: document.documentElement.scrollWidth };
  const wrappers = [...document.querySelectorAll("div")]
    .filter((d) => getComputedStyle(d).overflowX === "auto")
    .map((d) => ({
      cls: d.className.slice(0, 70),
      clientW: d.clientWidth,
      scrollW: d.scrollWidth,
      rectW: Math.round(d.getBoundingClientRect().width),
    }));
  // Widest element that is not inside an overflow-auto ancestor.
  let widest = null;
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    let scrollable = false;
    for (let p = el.parentElement; p; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflowX === "auto" || cs.overflowX === "scroll" || cs.overflowX === "hidden") {
        scrollable = true;
        break;
      }
    }
    if (scrollable) continue;
    if (!widest || r.right > widest.right) {
      widest = { tag: el.tagName, cls: el.className.toString().slice(0, 70), right: Math.round(r.right) };
    }
  }
  return { ...out, wrappers, widest };
});

console.log(JSON.stringify(info, null, 2));
await browser.close();
