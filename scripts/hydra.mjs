import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const p = await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
p.on("pageerror", e => console.log("[pageerror]", e.message));
await p.goto("http://localhost:4322/knowledge/utilities/cost-inflation-index", { waitUntil: "networkidle", timeout: 90000 });
await p.waitForTimeout(3000);
await b.close();
