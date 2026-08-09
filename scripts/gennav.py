"""Emit src/content/navigation.ts from the parsed live mega-menu, rewriting routes."""
import json, re

LEGACY = "https://www.sandv.in"

BESPOKE = {
    "/resource/home.aspx": "/",
    "/resource/Partners.aspx": "/partners",
    "/NewThemeQuerysheet.aspx": "/query",
    "/resource/Career.aspx": "/careers",
    "/resource/Contact_Us.aspx": "/contact",
    "/Login.aspx": "/login",
    "/News.aspx": "/news",
    "/newthemebulletin.aspx": "/whats-new",
    "/ALLEVENT.aspx": "/events",
}

SERVICE_SLUG = {
    "Audit_Advisory": "audit-and-advisory",
    "Tax_Advisory": "tax-advisory-and-management",
    "Accounting_Process_Outsourcing": "accounting-process-outsourcing",
    "Management_Consulting": "management-consulting",
    "Virtual_CFOs": "virtual-cfos",
    "Financial_Structuring": "financial-structuring-and-transaction",
    "Technology_Consulting": "technology-consulting",
    "Company_Secretarial": "company-secretarial-services",
}


def slug(label):
    s = label.lower()
    s = s.replace("&", " and ")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


calcs, utils = [], []


def rewrite(href, label):
    if href in ("#", "", None):
        return "#"
    if href.startswith("http"):
        return href
    if href in BESPOKE:
        return BESPOKE[href]
    m = re.match(r"/resource/Services/(\w+)\.aspx", href)
    if m and m.group(1) in SERVICE_SLUG:
        return "/services/" + SERVICE_SLUG[m.group(1)]
    if href.startswith("/resources/Calculators/"):
        s = slug(label)
        calcs.append((s, label, href))
        return "/knowledge/calculators/" + s
    if href.startswith("/resources/Utilities/"):
        s = slug(label)
        utils.append((s, label, href))
        return "/knowledge/utilities/" + s
    # Acts, Rules, Forms, Bulletins, Links, notification search -> legacy reference
    return LEGACY + href


def walk(nodes):
    out = []
    for n in nodes:
        item = {"label": n["label"], "href": rewrite(n["href"], n["label"])}
        if n.get("children"):
            item["children"] = walk(n["children"])
        out.append(item)
    return out


tree = json.load(open("/private/tmp/claude-502/-Users-sowmitra-Desktop-Sandv-in/69003760-ef8b-4d56-9b84-7c9de4f292ca/scratchpad/nav.json"))
nav = walk(tree)

header = '''/**
 * Site navigation — the complete 200-item menu tree of www.sandv.in.
 *
 * Every label is reproduced verbatim from the live site. Routes are rewritten
 * to the rebuilt pages where one exists; Acts, Rules, Forms, Bulletins and
 * Links resolve to the legacy reference library on www.sandv.in.
 *
 * GENERATED from the live-site crawl — do not hand-edit labels.
 */

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = '''

with open("/Users/sowmitra/Desktop/Sandv.in/src/content/navigation.ts", "w") as f:
    f.write(header)
    f.write(json.dumps(nav, indent=2, ensure_ascii=False))
    f.write(";\n")

json.dump({"calculators": calcs, "utilities": utils},
          open("/private/tmp/claude-502/-Users-sowmitra-Desktop-Sandv-in/69003760-ef8b-4d56-9b84-7c9de4f292ca/scratchpad/kb.json", "w"), indent=2)

print("calculators:", len(calcs))
for s, l, h in calcs:
    print("  ", s, "|", l)
print("utilities:", len(utils))
for s, l, h in utils:
    print("  ", s, "|", l)
