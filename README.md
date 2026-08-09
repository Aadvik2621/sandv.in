# Sekaran & Venkatesh — Chartered Accountants

A complete frontend rebuild of [www.sandv.in](https://www.sandv.in).

**Every word of content comes from the original site. Everything else — layout,
typography, imagery, interaction — is new.**

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export of all 58 routes
npm start        # serve the production build
```

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`) |
| Motion | Framer Motion — scroll reveals, drawer, mega menu |
| Icons | Lucide |
| Type | Fraunces (display) · Inter (text), self-hosted via `next/font` |
| Images | Unsplash, through `next/image` |

Every route is statically prerendered.

---

## Design

The original used amber `#ce8300` as a flat fill on the nav, footer and every
heading, which is what made it read as dated. The logo tells the truer story:
**navy is the brand, amber is the signal.** Both colours are preserved exactly;
only their proportion changed. Navy `#012951` now carries structure, amber marks
what deserves attention — calls to action, active states, rules, numerals. Each
is extended into a 50→950 ramp for surfaces, borders and states.

Direction: **Editorial Institutional** — navy grounds, Fraunces display type,
hairline amber rules, asymmetric grids, generous whitespace.

---

## Content

Extracted content lives in `src/content/` as typed modules, so nothing is
retyped into JSX and every string is traceable to the crawl:

| Module | Contents |
|---|---|
| `site.ts` | Firm details, About Us, contact, footer links |
| `services.ts` | All 8 service pages |
| `partners.ts` | All 4 partner profiles |
| `forms.ts` | Career and Query sheets, field for field |
| `navigation.ts` | The complete 200-item menu tree *(generated)* |
| `events.ts` | 32 compliance due dates *(generated)* |
| `whatsnew.ts` | 87 headlines *(generated)* |
| `utilities.ts` | 17 reference pages, ~30,000 words of tables *(generated)* |
| `calculators.ts` | 17 calculator specifications |

Original spelling is preserved verbatim, including *"Event Calender"*,
*"Honarary Positions"* and *"Query Submitted Sucessfully..."*. These are the
client's own words and are not silently corrected.

---

## Routes — 58 total

```
/                                    Home
/services/[slug]                     8 service pages
/partners  /contact  /careers  /query
/news  /whats-new  /events  /login
/knowledge                           Knowledge Bank index
/knowledge/calculators/[slug]        17 working calculators
/knowledge/utilities/[slug]          17 reference table pages
/sitemap.xml  /robots.txt  /icon.svg
```

Acts, Rules, Forms and Bulletins (≈150 entries) keep their full place in the
navigation and resolve to the firm's existing reference library on sandv.in.

---

## Verification

Four scripts check the build. Start the production server first
(`npm run build && npm start -- -p 4321`), then:

```bash
node scripts/fidelity.mjs     # rendered text vs. the original site, page by page
node scripts/audit.mjs / ...  # overflow, console errors, touch targets, headings
node scripts/calc-test.mjs    # calculator arithmetic, driven through the UI
node scripts/probe.mjs <url>  # inspect a single page's layout
```

Current results:

- **Content fidelity** — 100% of source terms present on all 30 comparable
  pages. The four residual differences are artefacts of the *source* markup
  splitting words across tags (e.g. `108<span>9</span>`), where this build
  renders the whole word correctly.
- **Responsive** — 156 checks across 53 routes × 375 / 768 / 1440: no horizontal
  overflow, no console errors, no failed requests, exactly one `<h1>` per page,
  every target ≥ 24px (WCAG 2.2 AA), primary controls ≥ 44px.
- **Calculators** — 10 checks against independently worked expected values.
- **Lighthouse** — desktop 100 / 100 / 100 / 100; mobile 92 / 100 / 100 / 100.

---

## Known limitations

1. **Forms have no backend.** The original posts to an ASP.NET handler that
   does not exist here. Rather than silently discard a submission, the Query and
   Career forms validate in the browser and hand the completed enquiry to the
   visitor's mail client addressed to `info@sandv.in`. Point `SiteForm`'s submit
   at a route handler when a backend is available; the validation and success
   states need no change.

2. **Login is a façade.** `/Login.aspx` authenticates against the firm's ASP.NET
   back end. The form is presented faithfully and submits to the existing system.

3. **What's New is a snapshot.** The 87 headlines were captured from a rolling
   feed at crawl time. Wire `whatsnew.ts` to the upstream source to keep current.

4. **Tax rates are stated, not inferred.** `src/lib/tax.ts` carries income-tax
   slabs for FY 2024-25 and FY 2025-26 and TDS rates for FY 2025-26, each
   labelled in the UI and linked to the firm's own authoritative rate tables.
   Review these each Budget.

5. **Mobile LCP is the hero image.** At 3.5s on Lighthouse's simulated slow 4G
   it is the one thing holding mobile performance at 92 rather than ~99.
   Replacing the backdrop with a pure CSS gradient would remove it entirely.

6. **Social links are the original placeholders** — they point at Facebook,
   Twitter and LinkedIn *login* pages, exactly as the live site does today.
   Replace with the firm's real profiles when they exist.

---

## Provenance

`.crawl/` holds the raw HTML captured from www.sandv.in, and the generator
scripts that produced the `*(generated)*` content modules read from it. It is
kept so any content question can be settled against the source.
