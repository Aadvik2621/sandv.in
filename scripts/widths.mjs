import { chromium } from "playwright-core";
const CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE="http://localhost:4321";
const xml=await (await fetch(`${BASE}/sitemap.xml`)).text();
const routes=[...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname))];
const b=await chromium.launch({executablePath:CHROME});
let bad=0;
for(const w of [320,768,1024,1440]){
  const c=await b.newContext({viewport:{width:w,height:900}});
  const p=await c.newPage();
  const offenders=[];
  for(const r of routes){
    await p.goto(BASE+r,{waitUntil:"domcontentloaded"});
    await p.waitForTimeout(250);
    const x=await p.evaluate(()=>{window.scrollTo(9999,0);const v=window.scrollX;window.scrollTo(0,0);return v;});
    if(x>0){offenders.push(`${r} (scrolled ${x}px)`);bad++;}
  }
  console.log(`${w}px: ${offenders.length?"✗ "+offenders.join(", "):"✓ no page-level horizontal scroll ("+routes.length+" routes)"}`);
  await c.close();
}
await b.close();
console.log(bad?`\n${bad} violations`:"\nAll widths clean.");
