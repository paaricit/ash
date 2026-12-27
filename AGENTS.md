# Inner Voice Therapy — Project Context

> Cursor: read this file before every change. It is the source of truth for design tokens,
> component contracts and the rules that keep this site clinically and legally sound.
> Do not invent colours, font sizes, spacing values or copy.

## What this site is

The practice website for a registered psychotherapist and counsellor. Visual reference is the
Squarespace template "Grace" by Sommerful Studio. The written voice is restrained, literary and
deliberately anti-promise — it refuses to guarantee transformation. **The design must not
out-promise the words.** No superlatives, no "transform your life", no testimonials, no urgency.
The primary CTA is "Book a free consultation" and links to the enquiry form.

## Hard rules

1. **Never invent clinical content.** No symptom lists, no treatment claims, no outcome statistics,
   no article bodies. If content is missing, insert a `[TODO]` placeholder and stop.
2. **Never invent credentials.** Names, degrees, institutions, years, registration numbers and
   professional titles come from `src/content/site.ts` only.
3. **All copy lives in `src/content/site.ts` or a per-page content constant.** Never inline prose in JSX.
4. **Never log enquiry form bodies** — not to console, Vercel logs, or any error tracker.
5. **No testimonials or review sections.** Restricted for therapists in many jurisdictions.
6. **No Meta Pixel, Google Ads tag, GA4 or reCAPTCHA.** Analytics is Plausible only. Bot defence is
   a honeypot plus server-side rate limiting.
7. **No `schema.org/Psychologist`** unless the registered title is literally "Psychologist".
   Use `ProfessionalService` + `Person`.
8. **The crisis notice renders in the footer on every route.** Never remove it, never gate it.
9. **Deliberate line breaks in the copy are load-bearing.** Render them with `Stanza`. Never join
   them into a paragraph, never convert them to a bullet list.
10. Every interactive element is keyboard reachable with a visible focus ring. Never `outline: none`.

---

## Design tokens

Defined as CSS custom properties in `src/styles/globals.css`, exposed to Tailwind v4 via
`@theme inline`. Use the Tailwind utilities that map to them — never a raw hex or px value.

### Colour — default set ("Inner Voice")

```css
:root {
  --color-paper:       #FBF8F3;
  --color-paper-deep:  #F2EDE4;
  --color-paper-tint:  #E4EAE8;
  --color-ink:         #23282B;
  --color-ink-soft:    #4C5459;
  --color-ink-muted:   #656D73;
  --color-accent:      #2F4A4A;
  --color-accent-hover:#223838;
  --color-rule:        #E0D9CE;
  --color-focus:       #2F4A4A;
}
```

**Verified contrast ratios** (WCAG 2.1 AA needs 4.5:1 normal text, 3:1 large text / UI):

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `ink` | `paper` | 14.1:1 | AAA |
| `ink-soft` | `paper` | 7.3:1 | AAA |
| `ink-soft` | `paper-deep` | 6.6:1 | AAA |
| `ink-soft` | `paper-tint` | 6.4:1 | AAA |
| `ink-muted` | `paper` | 5.0:1 | AA |
| `ink-muted` | `paper-deep` | 4.5:1 | AA (at the line) |
| `ink-muted` | `paper-tint` | 4.3:1 | **do not use this pair** |
| `accent` | `paper` | 9.0:1 | AAA |
| `paper` | `accent` | 9.6:1 | AAA |

### Colour — alternate set ("Grace-faithful")

Swap this block in to see the literal template palette. Contrast is **not** pre-verified.

```css
/* --color-paper:      #FDF9F6;
   --color-paper-deep: #F8EBE8;
   --color-paper-tint: #D4E3EA;
   --color-ink:        #3A3A42;
   --color-ink-soft:   #55555F;
   --color-accent:     #43434C;
   --color-rule:       #EFE3DF;   */
```

### Typography

```css
--font-display: 'Newsreader', Georgia, serif;
--font-sans:    'Jost', system-ui, sans-serif;
```

Never set Jost below weight 400 for running text.

```css
--text-display: clamp(2.75rem, 1.7rem + 4.2vw, 5rem);
--text-h1:      clamp(2.125rem, 1.5rem + 2.6vw, 3.5rem);
--text-h2:      clamp(1.75rem, 1.35rem + 1.6vw, 2.5rem);
--text-h3:      clamp(1.1875rem, 1.1rem + 0.4vw, 1.4375rem);
--text-lede:    clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem);
--text-body:    1.125rem;
--text-small:   0.9375rem;
--text-eyebrow: 0.8125rem;

--leading-display: 1.08;
--leading-heading: 1.2;
--leading-lede:    1.55;
--leading-body:    1.7;
--leading-stanza:  1.45;

--tracking-eyebrow: 0.18em;
--tracking-display: -0.02em;
--tracking-button:  0.12em;

--measure-display: 20ch;
--measure-lede:    46ch;
--measure-body:    62ch;
```

Headings are never bold and never uppercase. Only `Eyebrow` and `PillButton` use uppercase.

### Spacing, radius, motion

```css
--space-section:   clamp(5rem, 9vw, 8.5rem);
--space-block:     clamp(2rem, 4vw, 3.5rem);
--space-gutter:    clamp(1.25rem, 5vw, 2.5rem);
--container-max:   1200px;
--container-prose: 760px;

--radius-pill: 9999px;
--radius-card: 2px;
--arch:        50% 50% 0 0 / 32% 32% 0 0;

--ease:            cubic-bezier(0.22, 1, 0.36, 1);
--duration-fast:   180ms;
--duration-normal: 400ms;
```

Every transition and scroll animation must be fully disabled under `prefers-reduced-motion: reduce`.

---

## Component contracts

See `src/components/ui/` and `src/components/blocks/`. `Stanza` takes `lines: string[]` and never joins them. `ArchFrame` requires non-empty `alt`. `CrisisNotice` is quiet, hairline-ruled, no `role="alert"`.

## Content architecture

`src/content/site.ts` holds practice facts and every placeholder; page copy is in `src/content/pages/`. Unfilled values are `"[TODO] <description>"`. Pass them through `filled()` so they never reach visitors or structured data. Until both crisis services are filled, the crisis notice reads "your local emergency or crisis service". Insight posts are MDX in `src/content/insights/`.

## Environment

```
RESEND_API_KEY=
ENQUIRY_TO_EMAIL=
ENQUIRY_FROM_EMAIL=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```
