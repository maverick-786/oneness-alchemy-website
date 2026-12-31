# Oneness Alchemy — Stage 2 Design System & Tokens (`DESIGN.md`)

## 1. Visual Direction & Anti-Slop Principles
- **Aesthetic:** Warm Editorial Sanctuary — sunlit cream parchment, soft botanical lavender, blush mist, deep royal amethyst, sage earth accents, and warm champagne gold.
- **Anti-Slop Guardrails:**
  - Zero generic dark-mode neon gradients, zero stock corporate blue, zero heavy drop shadows, zero fake countdowns or cluttered emoji walls.
  - Strict typography hierarchy: `Playfair Display` (editorial serif, italic emphasis for emotional resonance) + `Jost` (airy geometric sans-serif for effortless reading).
  - Generous whitespace, deliberate 65ch reading line lengths, soft organic radii (`16px`–`28px`), and calm GPU-only motion (`transform`/`opacity`) respecting `prefers-reduced-motion`.

---

## 2. Color Tokens & WCAG 2.2 AA Contrast Verification

| Token | Hex | Role | Contrast Check |
| :--- | :--- | :--- | :--- |
| `--oa-cream` | `#FDF6EE` | Primary page canvas | Base light surface |
| `--oa-surface` | `#FFFFFF` | Elevated cards & form surfaces | Base card surface |
| `--oa-blush` | `#F5E0EE` | Soft section gradient tint | Decorative surface |
| `--oa-lavender-soft` | `#E4D8F5` | Tag fills, table headers, borders | Decorative surface |
| `--oa-peach-soft` | `#F9DDC5` | Warm orb & glow tint | Decorative surface |
| `--oa-sage-soft` | `#D7E6D9` | Healing outcome & success surface | Decorative surface |
| `--oa-ink-dark` | `#2E1F3E` | Primary headings & high-emphasis text | **13.9:1** on `#FDF6EE` (AAA) |
| `--oa-ink-body` | `#4E3963` | Primary body copy | **9.1:1** on `#FDF6EE` (AAA) |
| `--oa-ink-muted` | `#66507C` | Eyebrows, captions, hints | **6.5:1** on `#FDF6EE` (AA+) |
| `--oa-amethyst` | `#664894` | Primary buttons, active links, icons | **6.9:1** on `#FDF6EE` / **7.3:1** white text (AA+) |
| `--oa-amethyst-deep` | `#4D3374` | Primary button hover & dark pill | **10.4:1** white text (AAA) |
| `--oa-lavender-accent` | `#7A56AD` | Editorial italic emphasis (`<em>`) | **5.5:1** on `#FDF6EE` (AA+) |
| `--oa-sage-ink` | `#2F5036` | Healing column & WhatsApp text | **8.4:1** on `#FFFFFF` (AAA) |
| `--oa-gold` | `#B8862D` | Hairline accents, stars, badges | **3.2:1** non-text graphic on `#FDF6EE` (AA) |
| `--oa-error` | `#B42318` | Form validation error text/border | **5.8:1** on `#FEF3F2` (AA+) |

> Note: We intentionally darkened body/muted lavender ink (`#9C84B0` → `#66507C`) and primary CTA amethyst (`#7B5EA7` → `#664894`) slightly from the legacy site so **every single text element and button passes WCAG 2.2 AA (`>= 4.5:1`)** while preserving the exact visual feel!

---

## 3. Typography & Fluid Scale
- **Display / Headings:** `'Playfair Display', Georgia, 'Times New Roman', serif` (`400`, `600`, `italic 400`)
- **Body / UI / Navigation:** `'Jost', system-ui, -apple-system, sans-serif` (`300`, `400`, `500`, `600`)
- **Fluid Scale (`clamp`):**
  - `--text-display`: `clamp(2.25rem, 4.8vw, 3.65rem)` · line-height `1.14`
  - `--text-h2`: `clamp(1.75rem, 3.4vw, 2.6rem)` · line-height `1.2`
  - `--text-h3`: `clamp(1.22rem, 2vw, 1.48rem)` · line-height `1.3`
  - `--text-body`: `clamp(0.98rem, 1.1vw, 1.05rem)` · line-height `1.72`
  - `--text-sm`: `0.875rem` · `--text-xs`: `0.78rem` (eyebrow uppercase, `0.16em` tracking)

---

## 4. Layout, Spacing, Radius & Motion Tokens
- **Container widths:** `--container-xl: 1140px`, `--container-md: 860px`, `--container-prose: 68ch`
- **Responsive targets:** Desktop `1440px`, Tablet `768px`, Mobile `375px` (fluid grid + container queries + auto-measuring popover navigation)
- **Radii:** `--radius-sm: 12px`, `--radius-md: 18px`, `--radius-lg: 26px`, `--radius-pill: 999px`
- **Touch targets:** Minimum `44×44px` on all interactive controls (`>= 24×24px` WCAG 2.5.8 Level AA)
- **Motion (Stage 4):** GPU-composited `transform` and `opacity` only (`cubic-bezier(0.22, 1, 0.36, 1)`), staggered IntersectionObserver reveals, calm ambient orb breathe, and complete `@media (prefers-reduced-motion: reduce)` disablement.
