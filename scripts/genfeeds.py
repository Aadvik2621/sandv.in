"""Extract the compliance-calendar events and What's New headlines into TS content modules."""
import re, html, json

ROOT = "/Users/sowmitra/Desktop/Sandv.in"

# ---------- Events ----------
d = open(f"{ROOT}/.crawl/ALLEVENT.aspx", encoding="utf-8", errors="ignore").read()

objs = re.findall(
    r'\{"id":\d+,"date":"[^"]*","category":"[^"]*","form":"(?:[^"\\]|\\.)*","description":"(?:[^"\\]|\\.)*"',
    d,
)
events = []
seen = set()
for o in objs:
    try:
        rec = json.loads(o + "}")
    except json.JSONDecodeError:
        continue
    key = (rec["date"], rec["form"], rec["description"])
    if key in seen:
        continue
    seen.add(key)
    events.append(
        {
            "date": rec["date"],
            "category": rec["category"],
            "form": rec["form"],
            # Some source rows wrap the description in literal quotes.
            "description": re.sub(
                r"\s+", " ", html.unescape(rec["description"]).strip().strip('"')
            ).strip(),
        }
    )

events.sort(key=lambda e: (e["date"], e["form"]))

with open(f"{ROOT}/src/content/events.ts", "w") as f:
    f.write(
        '''/**
 * Tax and Compliance Calendar — due dates extracted from the live
 * /ALLEVENT.aspx dataset. Dates, categories, form names and descriptions
 * are verbatim.
 *
 * GENERATED from the live-site crawl.
 */

export type ComplianceEvent = {
  date: string;
  category: string;
  form: string;
  description: string;
};

export const complianceEvents: ComplianceEvent[] = '''
    )
    f.write(json.dumps(events, indent=2, ensure_ascii=False))
    f.write(";\n\nexport const eventCategories = ")
    cats = sorted({e["category"] for e in events})
    f.write(json.dumps(["All Categories"] + cats, indent=2, ensure_ascii=False))
    f.write(";\n")

print("events:", len(events), "categories:", len(cats))

# ---------- What's New ----------
b = open(f"{ROOT}/.crawl/bulletin.html", encoding="utf-8", errors="ignore").read()
b = re.sub(r"(?is)<input[^>]*>", "", b)
b = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", b)
i, j = b.find("HomepagecontentControl_C"), b.find("FooterrControl1_tbl")
seg = b[i:j]
seg = re.sub(r"(?is)</(p|div|li|h[1-6]|tr|td)>", "\n", seg)
seg = re.sub(r"(?s)<[^>]+>", " ", seg)
seg = html.unescape(seg)

heads, hseen = [], set()
for line in seg.split("\n"):
    line = re.sub(r"[ \t\xa0]+", " ", line).strip()
    if 30 < len(line) < 200 and line not in hseen and not line.startswith("What"):
        hseen.add(line)
        heads.append(line)

with open(f"{ROOT}/src/content/whatsnew.ts", "w") as f:
    f.write(
        '''/**
 * What's New — the headline list carried on /newthemebulletin.aspx,
 * captured verbatim from the live site.
 *
 * This is a point-in-time snapshot of a rolling feed. Wire it to the
 * upstream source to keep it current.
 *
 * GENERATED from the live-site crawl.
 */

export const whatsNewHeadlines: string[] = '''
    )
    f.write(json.dumps(heads, indent=2, ensure_ascii=False))
    f.write(";\n")

print("headlines:", len(heads))
