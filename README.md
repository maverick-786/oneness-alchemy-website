# Oneness Alchemy — 5-Stage Website Design Pipeline Rebuild

Clean, accessible, fast static rebuild of [onenessalchemy.in](https://www.onenessalchemy.in/) engineered through the 5-Stage Website Design Pipeline (`BRIEF.md` → `DESIGN.md` → Modular Semantic Multi-Page Build → 60fps GPU Motion → WCAG 2.2 AA & Multi-Viewport QA).

## Architecture & Artifacts
- [`BRIEF.md`](BRIEF.md) — Stage 1 design brief, homepage wireframe, and competitive UX hypotheses
- [`DESIGN.md`](DESIGN.md) — Stage 2 WCAG 2.2 AA design system, color contrast matrix, fluid type scale, and motion tokens
- `assets/css/tokens.css` & `assets/css/styles.css` — Shared design tokens and modular responsive styles
- `assets/js/main.js` — Auto-measuring responsive Popover navigation, GPU scroll reveals, and `:user-invalid` + ARIA form validation
- `assets/brand/` — Production transparent SVG brand kit (`oneness-alchemy-badge.svg`, `oneness-alchemy-favicon.svg`, `oneness-alchemy-lockup.svg`, `oneness-alchemy-pastel-crest.svg`)
- `assets/images/` — 9 real photos/illustrations converted to WebP (`84%` smaller payload, explicit `width`/`height` for `0` CLS)

## Pages Included (All Subpath-Safe)
- `/` — Home (`index.html`)
- `/about-me/` — About Kusumaa Kanumuri
- `/services/` — All 7 Healing Pathways
- `/contact-me/` — Real Confidential Enquiry Form + Calendly + WhatsApp + Instagram
- `/blog/` — Reflections & Insights
- `/inner-child-healing/`, `/inner-critic-healing/`, `/trauma-recovery-healing/`, `/narcissistic-abuse-coaching/`, `/mindfulness-coaching/`, `/manifestation/`, `/conscious-parenting/`

## Before Publishing Live
1. Replace `91XXXXXXXXXX` in the HTML files with Kusumaa's actual WhatsApp Business number.
2. Connect the `#guide-email` lead magnet form and Contact enquiry form to your preferred email/form provider (e.g., Brevo, Mailchimp, Kit, or Formspree).

## Running Locally
```bash
python3 -m http.server 8080
```
