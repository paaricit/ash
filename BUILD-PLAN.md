# Inner Voice Therapy — Website Build Plan

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind v4 · MDX · Resend · Vercel
**Visual reference:** Squarespace "Grace" by Sommerful Studio
**Copy source:** `Website Content Dec 2026.pdf` (held outside the repo), used verbatim. See `CONTENT-PLAN.md` for open wording questions.

## Hard constraints

- No testimonials unless the therapist confirms their regulator permits them.
- No Meta Pixel, Google Ads, GA4, or reCAPTCHA. Plausible only.
- Form: honeypot + server-side rate limit. Never log submission bodies.
- CTA is **Book a free consultation**. It links to the enquiry form; there is no booking system.
- Crisis notice in the footer of every page.
- No `schema.org/Psychologist` unless that is the registered title.

## Routes

`/` · `/about` · `/therapy` (How I work) · `/trauma-informed-therapy` · `/faq` · `/who-i-work-with` · `/who-i-work-with/{children-and-adolescents,adults,couples,families,adhd-and-autism}` · `/insights` · `/insights/[slug]` · `/contact` · `/privacy` · `/terms` · `/styleguide` (dev only)

## 7. Accessibility + performance

Non-negotiable:

- WCAG 2.1 AA contrast on every text/background pair, including text over the textured hero.
- `prefers-reduced-motion` disables every transition, scroll animation and swash draw-on.
- No autoplay, no parallax, no scroll-jacking, no carousels.
- Visible focus rings everywhere — a 2px `--color-focus` ring at 2px offset. Never `outline: none`.
- Full keyboard path through nav dropdowns, mobile menu and the form.
- Body text 18px minimum. Jost never below weight 400 for running text.
- Every image has real alt text. Decorative texture is `alt=""` + `aria-hidden`.
- `lang` attribute set; skip-to-content link as the first focusable element.
- One `h1` per page. Heading levels never skip.

Performance targets: LCP < 2.0s, CLS < 0.05, Lighthouse ≥ 95 across all four categories on mobile.

## 8. Launch gate

Unfilled `[TODO]` values are hidden from visitors, so check `src/content/site.ts` itself, not the pages. Do not deploy until every `[TODO]` is gone, a real portrait replaces the placeholder, jurisdiction is confirmed, crisis numbers are verified, insight posts are written by the therapist or left unpublished, and the enquiry form is tested end-to-end.

## 9. Deploy

Vercel. Security headers in `next.config.ts`. Env vars never committed.
