# KC Construction — Website

Premium one-page marketing site for **KC Construction**, a Dublin plastering &
electrical contractor. Static HTML + hand-written CSS + vanilla JS — no build
step, no framework, fast on any device.

## Stack
- `index.html` — markup, SEO meta, JSON-LD structured data
- `styles.css` — design system (eggshell + ink, trade-coded accent pops)
- `script.js` — scroll reveals, count-ups, header, mobile nav, FAQ, contact form
- `assets/` — `logo.svg`, `favicon.svg`, and (to add) `images/`

## Design
- **Palette:** warm eggshell `#F3EFE6` + near-black ink `#141414`, with bright
  accents used to *code each trade* — plastering = orange, electrical = blue,
  finishing = pink, emergency = red.
- **Type:** Clash Display (headings) + Satoshi (body), via Fontshare.
- **Motion:** IntersectionObserver reveals, count-up stats, condensing header,
  marquee — all transform/opacity based and disabled under
  `prefers-reduced-motion`.

## Before going live — swap these placeholders

| What | Where | Notes |
|------|-------|-------|
| **Photos & videos** | `index.html` — every `.media-frame` / `.gallery-item` | Replace each placeholder tile with your own `<img>`/`<video>`. Search `SWAP` in the HTML. Drop files in `assets/images/`. |
| **Formspree ID** | `index.html` — form `action="https://formspree.io/f/YOUR_FORM_ID"` | Create a form at [formspree.io](https://formspree.io) and paste your ID. |
| **Phone** | `01 234 5678` / `tel:+353123456789` | Find & replace across `index.html`, `script.js`, JSON-LD. |
| **Email** | `hello@kcconstruction.ie` | Find & replace. |
| **Domain** | canonical / `og:url` (commented in `<head>`), `robots.txt`, `sitemap.xml` | Uncomment & set once the domain is live. |
| **OG image** | `assets/images/og-cover.jpg` | 1200×630 social share image. |
| **Stats / reviews** | hero badge, `.stats-section`, JSON-LD `aggregateRating` | Set real figures. |

## Local preview
Open `index.html` directly, or serve the folder:
```bash
npx serve .
```

## Deploy (Vercel)
```bash
vercel        # preview
vercel --prod # production
```
`vercel.json` already sets clean URLs, asset caching and security headers.
