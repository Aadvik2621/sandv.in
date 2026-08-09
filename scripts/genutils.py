"""Extract each Utilities page's content region, sanitised, into a TS module."""
import json, re, html, pathlib, sys

sys.path.insert(0, "/private/tmp/claude-502/-Users-sowmitra-Desktop-Sandv-in/69003760-ef8b-4d56-9b84-7c9de4f292ca/scratchpad")
from normalize import normalize, promote_headers

ROOT = pathlib.Path("/Users/sowmitra/Desktop/Sandv.in")
KB = json.load(open("/private/tmp/claude-502/-Users-sowmitra-Desktop-Sandv-in/69003760-ef8b-4d56-9b84-7c9de4f292ca/scratchpad/kb.json"))

# Tags we keep; everything else is unwrapped. All attributes are dropped
# except table spans, which carry real structure.
KEEP = {
    "table", "thead", "tbody", "tfoot", "tr", "td", "th",
    "p", "br", "ul", "ol", "li", "strong", "b", "em", "i",
    "h2", "h3", "h4", "sup", "sub",
}
KEEP_ATTR = {"colspan", "rowspan"}

TAG = re.compile(r"<(/?)([a-zA-Z0-9]+)([^>]*)>")
ATTR = re.compile(r'([a-zA-Z-]+)\s*=\s*"([^"]*)"')


def sanitise(fragment: str) -> str:
    fragment = re.sub(r"(?is)<(script|style|form|noscript)[^>]*>.*?</\1>", " ", fragment)
    fragment = re.sub(r"(?is)<(input|select|option|img|iframe|button)[^>]*>", " ", fragment)
    fragment = re.sub(r"(?is)</(select|option|button)>", " ", fragment)
    fragment = re.sub(r"(?s)<!--.*?-->", " ", fragment)

    def repl(m):
        close, tag, attrs = m.group(1), m.group(2).lower(), m.group(3)
        if tag not in KEEP:
            return ""
        if close:
            return f"</{tag}>"
        kept = " ".join(
            f'{k.lower()}="{v}"'
            for k, v in ATTR.findall(attrs)
            if k.lower() in KEEP_ATTR and v.strip() not in ("", "1")
        )
        return f"<{tag}{' ' + kept if kept else ''}>"

    out = TAG.sub(repl, fragment)
    out = re.sub(r"&nbsp;", " ", out)
    out = re.sub(r"[ \t\xa0]+", " ", out)
    out = re.sub(r"\n\s*\n+", "\n", out)
    # Drop empty paragraphs left behind by stripping.
    out = re.sub(r"<p>\s*</p>", "", out)
    return out.strip()


def text_of(fragment: str) -> str:
    t = re.sub(r"(?s)<[^>]+>", " ", fragment)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


pages = []
for slug, label, href in KB["utilities"]:
    f = ROOT / ".crawl" / "kb" / f"utilities_{slug}.html"
    d = f.read_text(encoding="utf-8", errors="ignore")
    d = re.sub(r'(?is)<input[^>]*>', '', d)
    marker = d.find("HomepagecontentControl_C")
    # The marker sits inside an attribute; begin after that tag closes.
    i = d.find(">", marker) + 1 if marker != -1 else -1
    j = d.find("FooterrControl1_tbl")
    body = d[i:j] if i > 0 else ""
    # Strip the RadDock scaffolding wrapper down to the inner content table.
    k = body.find("tbl_forcss")
    if k != -1:
        body = body[body.find(">", k) + 1:]

    clean = promote_headers(normalize(sanitise(body)))
    plain = text_of(clean)

    # Heading: the live pages print the title as the first strong line.
    pages.append(
        {
            "slug": slug,
            "title": label,
            "html": clean,
            "chars": len(clean),
            "words": len(plain.split()),
        }
    )
    print(f"{slug:42s} {len(clean):>8,} chars  {len(plain.split()):>6,} words")

with open(ROOT / "src/content/utilities.ts", "w") as fh:
    fh.write(
        '''/**
 * Knowledge Bank — Utilities.
 *
 * Each entry is the content region of the corresponding page on
 * www.sandv.in, carried over verbatim. The markup has been reduced to
 * semantic tags only (tables, rows, cells, lists, emphasis); every
 * presentational attribute from the original was dropped so the tables
 * inherit this site's typography and respond properly on small screens.
 *
 * GENERATED from the live-site crawl.
 */

export type UtilityPage = {
  slug: string;
  title: string;
  html: string;
};

export const utilityPages: UtilityPage[] = '''
    )
    fh.write(
        json.dumps(
            [{"slug": p["slug"], "title": p["title"], "html": p["html"]} for p in pages],
            indent=2,
            ensure_ascii=False,
        )
    )
    fh.write(";\n\nexport const utilityBySlug = (slug: string) =>\n  utilityPages.find((p) => p.slug === slug);\n")

print("\ntotal pages:", len(pages))
