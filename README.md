# LeadFlow CRM — High-Converting SaaS Landing Page

A fully responsive, SEO-optimised, single-page marketing landing page for the fictional SaaS product **LeadFlow CRM**.
Built to demonstrate conversion-focused frontend design, structured on-page SEO, and analytics event tracking — suitable for a web designer/developer or digital marketing portfolio.

---

## Target Audience

**Business:** Growth-stage SaaS companies and service businesses selling to other businesses.

**End user:**
- Heads of Sales and VP Sales at companies with 5–50 reps
- Revenue Operations leaders evaluating CRM consolidation
- Sales Directors frustrated by CRM complexity and low rep adoption

**Paid ad targeting:**
- Job title keywords: "VP Sales", "Head of Revenue", "Sales Director"
- Intent keywords: "CRM software", "sales pipeline tool", "CRM alternative to Salesforce"
- Retargeting: product comparison blog visitors and competitor category pages

---

## Conversion Strategy

| Layer | Tactic |
|---|---|
| **Top-of-page urgency** | Dismissible announcement bar with a dated discount offer |
| **Early email capture** | Hero CTA uses an email field + button to reduce friction |
| **Trust reinforcement** | "No credit card required · 14-day free trial · Cancel anytime" beneath every primary CTA |
| **Social proof** | Company logo strip, star-rated testimonials, 2,000+ teams stat |
| **Metric-backed benefits** | Dark results section with specific non-rounded numbers (47%, 3.2×, $28K) |
| **Visual hierarchy** | Pricing middle card is elevated, scaled, and uses an inverted colour treatment |
| **Annual billing nudge** | Monthly/annual toggle surfaces 20% discount and updates prices live |
| **Objection removal** | FAQ section with 7 common objections (trial, data, compliance, cancellation) |
| **Progressive commitment** | Short 4-field form with inline validation; no phone number asked upfront |
| **Mobile stickiness** | Fixed bottom CTA bar appears on mobile after hero scrolls out of view |
| **Repeated CTAs** | 12 individually labelled CTA touchpoints tracked across the full page |

---

## SEO Decisions

### Meta and structured data
- Unique `<title>` optimised for high-intent query: "Close More Deals Without the Chaos"
- Meta description includes primary benefit and trial offer within 155 characters
- Canonical tag pointing to root domain
- Open Graph and Twitter Card tags for social sharing previews

### Schema markup
- **`SoftwareApplication`** schema with name, category, operating system, features, pricing offers, and aggregate rating — enables rich snippets in search results
- **`FAQPage`** schema matching the visible FAQ accordion — enables FAQ rich results with expanded answer previews directly in Google SERP

### Content structure
- Single `<h1>` per specification, with gradient text on keyword-carrying phrase
- Logical `h2 → h3` hierarchy across all sections
- Descriptive `alt` text on the product screenshot covering visible UI elements (KPIs, chart, pipeline)
- Company logo strip uses `aria-label` instead of image alt since the logos are text nodes
- `robots.txt` and `sitemap.xml` included and cross-linked

### Performance considerations
- Tailwind via CDN Play (suitable for demo/portfolio; in production, run `npx tailwindcss --minify`)
- Custom CSS is < 7KB; main.js is < 5KB; analytics.js is < 3KB
- SVG dashboard illustration (~12KB) replaces a PNG screenshot
- Google Fonts loaded with `&display=swap` to prevent render-blocking
- `loading="eager"` on the hero image as it is above the fold

---

## Tracked Analytics Events

Events are dispatched via `window.LeadFlowAnalytics.track()` and stored in
`localStorage['lf_analytics']` (capped at 100 events). In production, replace the
`track()` body in `assets/js/analytics.js` with your GA4 `gtag()`, Segment
`analytics.track()`, or Plausible call.

| Category | Action | Label | Value | Trigger |
|---|---|---|---|---|
| `CTA` | `click` | `announcement-claim` | — | Announcement bar "Claim discount" link |
| `CTA` | `click` | `nav-cta` | — | Sticky navbar "Start free trial" |
| `CTA` | `click` | `mobile-nav-cta` | — | Mobile hamburger menu CTA |
| `CTA` | `click` | `hero-primary` | — | Hero "Start free trial →" button |
| `CTA` | `click` | `how-it-works-cta` | — | How It Works section CTA |
| `CTA` | `click` | `pricing-starter` | — | Starter plan CTA button |
| `CTA` | `click` | `pricing-growth` | — | Growth plan CTA button |
| `CTA` | `click` | `pricing-enterprise` | — | Enterprise "Contact sales" button |
| `CTA` | `click` | `form-submit` | — | Lead capture form submit button |
| `CTA` | `click` | `final-cta-primary` | — | Final section "Start free trial" |
| `CTA` | `click` | `final-cta-demo` | — | Final section "See how it works" |
| `CTA` | `click` | `sticky-mobile-cta` | — | Mobile sticky bottom bar CTA |
| `Form` | `submit` | `trial-signup` | `1` | Successful form submission (conversion) |
| `Form` | `error` | `[field names]` | — | Form validation failure; label = comma-joined invalid fields |
| `Pricing` | `plan-click` | `starter` / `growth` / `enterprise` | — | Pricing card CTA click |
| `Pricing` | `billing-toggle` | `monthly` / `annual` | — | Monthly/annual billing toggle |
| `FAQ` | `open` | `[question text]` | — | FAQ accordion item opened |
| `UI` | `dismiss-announcement` | — | — | Announcement bar dismissed |

### Viewing events in browser DevTools
1. Open DevTools → Console (events are logged with coloured labels on every interaction)
2. Open DevTools → Application → Local Storage → your origin → `lf_analytics` to inspect the stored event log

---

## Project Structure

```text
leadflow-crm/
  index.html              Main landing page (~670 lines)
  robots.txt
  sitemap.xml
  assets/
    css/
      style.css           Custom styles, animations, component overrides
    js/
      analytics.js        Mock event tracker with localStorage + console logging
      main.js             All page interactivity (nav, FAQ, form, toggle, reveal)
    images/
      product-screenshot.svg   SVG CRM dashboard illustration (hero visual)
```

---

## How to Run Locally

1. Open the `leadflow-crm` folder.
2. Open `index.html` in any modern browser, or serve via a static file server:

```bash
# Using Node.js (npx)
npx serve .

# Using Python
python -m http.server 8080
```

---

## Deployment Steps

1. Upload the `leadflow-crm` folder to any static host:
   - **Netlify**: drag-and-drop the folder into the Netlify dashboard
   - **Vercel**: `vercel --cwd leadflow-crm`
   - **GitHub Pages**: push to a repo and enable Pages on the `main` branch
   - **Cloudflare Pages**: connect the repo and set `leadflow-crm` as the build output directory
2. Update `canonical`, `og:url`, `og:image`, and the sitemap `<loc>` to match your production domain.
3. Submit `sitemap.xml` in Google Search Console post-launch.

### Production Tailwind build (recommended before going live)

The CDN Play version is suitable for portfolio/demo. For production, compile and purge Tailwind:

```bash
npm install -D tailwindcss
npx tailwindcss -i ./assets/css/style.css -o ./assets/css/compiled.css --minify
```

Then replace the `<script src="https://cdn.tailwindcss.com">` tag with a `<link>` to `compiled.css`.
