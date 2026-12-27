# Content update plan — December 2026

**Status: built, not committed.** Where the build differs from the plan below:

- The header puts the logo on the left: six links no longer fit beside a centred logo. The full menu shows from 1280px wide.
- The tagline band under the home hero is gone.
- Until both crisis services are filled in, the crisis notice says "your local emergency or crisis service". The footer's "Urgent support" number and complaints link are left out until supplied.
- The form's "we can talk through the rest in person" note is kept from the old copy; check it against the online-only question.

**Source:** `Website Content Dec 2026.pdf` (18 pages). It replaces most of the copy from `content/Inner Voice Therapy — Final Website Copy.docx`.

This is a content and structure change. Design tokens, components, form security and the stack stay as they are.

## 1. Pages: now and next

| PDF section (pages) | Route | Work |
|---|---|---|
| Home (1–3) | `/` | Rewrite |
| Child & Adolescent (4–5) | `/who-i-work-with/children-and-adolescents` | Rewrite |
| Adult (6) | `/who-i-work-with/adults` | New |
| Couples (8) | `/who-i-work-with/couples` | New, split from couples-and-families |
| Family (9) | `/who-i-work-with/families` | New, split from couples-and-families |
| ADHD & Autism (10) | `/who-i-work-with/adhd-and-autism` | New |
| Trauma-Informed Therapy (11–12) | `/trauma-informed-therapy` | New |
| How I Work (13–14) | `/therapy` | Rewrite |
| Meet Ash (15) | `/about` | Rewrite |
| Contact (16) | `/contact` | Rewrite, form changes |
| Common questions (17) | `/faq` | New |
| Footer (18) | all routes | Update |
| Not in PDF | `/who-i-work-with` | Keep as a hub with the five audience cards |
| Not in PDF | `/therapy/what-to-expect` | Redirect to `/faq` |
| Not in PDF | `/insights` | Remove from nav; all 7 posts are drafts |
| Not in PDF | `/terms` | Keep the route, remove the footer link until there is text |

Also redirect `/who-i-work-with/couples-and-families` to `/who-i-work-with/couples`.

**Nav:** Who I work with (five audiences) · Trauma-informed therapy · How I work · About · FAQ · Contact, with a "Book a free consultation" button. Check that this fits the desktop header around the centred logo; if not, move FAQ to the footer.

**Home order:** hero (two buttons) → trauma-informed teaser → concerns I work with (`#concerns`) → who is therapy for (five cards) → why people choose → online statement → online therapy that feels safe → closing CTA.

"Find the right support" scrolls to the five audience cards.

## 2. Build steps

1. **Content model.** Split `src/content/site.ts`: keep practice facts there, add one file per page under `src/content/pages/`. All copy comes from the PDF, none written into JSX.
2. **Shared blocks.** One audience-page template (headline, intro, list, how it works, approaches, trauma-informed note, extra note, CTA label) for the five audience pages. Add an audience card grid and a grouped list block.
3. **Home.** `SplitHero` needs a second button and the new heading, "Understanding what lies beneath." The tagline band under the hero would then repeat it, so drop the band.
4. **Audience pages** (five), from the template.
5. **Trauma-informed, How I Work, About.** Reuse `NumberedSteps` for the four trauma stages. Group the approaches under the PDF's headings.
6. **Contact and form.** In `src/lib/enquiry.ts`, `EnquiryForm.tsx` and `api/enquiry/route.ts`: add "ADHD or autism support", relabel the options, remove "Anything else", update the success message.
7. **FAQ, nav, footer, redirects, sitemap, metadata.**
8. **Project docs.** Update `AGENTS.md` and `BUILD-PLAN.md`: the new copy source, the CTA wording (they currently require "Make an Enquiry, not Book Now").
9. **Verify.** `npm run lint`, `npx tsc --noEmit`, `npm run build`; compare every page's text with the PDF; check mobile and desktop, keyboard path, one `h1` per page; test the form's validation and failure states. Real email delivery needs the Resend keys.

## 3. Decisions (defaults used unless changed)

| Question | Default |
|---|---|
| Online only, or in person too? The PDF says "online" throughout, but the form offers "In person or online". | Keep the form field as written; confirm with Ash |
| CTA wording | "Book a free consultation", linking to the contact form (no booking system) |
| "Complex Diagnosis" card leads to an "ADHD & Autism" page | Keep both titles as written |
| FAQ points to a "Conditions I Work With" page that does not exist | Link to `/#concerns` |
| Rogers and Yalom quotes, not in the PDF | Remove |
| Qualifications section; the PDF's About page has none | Hide until real details arrive |

## 4. Copy to confirm with Ash

Used verbatim unless Ash approves a change.

- "assistance will be provided in every step of your way" → "at every step of the way"?
- "Often it needs to be all." and "trauma focused or all" → "all of these"?
- "Both joint sessions and individual sessions will be conducted based on your needs." reads more formally than the rest.
- Family, "What to expect": missing full stop after "make a difference".
- "Why people choose The Inner Voice Therapy": there is no evidence on the site of people choosing it. "Why choose" may be safer under advertising rules.
- "I reply within one working day" is bracketed as unconfirmed on the same page.

## 5. Still missing before launch

The PDF does not supply these:

- Full name, registered title, qualifications, registration number
- Country and region, emergency number, crisis line
- Enquiry inbox, sending address, domain
- Fees, session length, availability, cancellation policy
- Privacy policy text (needed: the form collects health information), complaints process if required
- Professional photo (check whether `public/portrait.png` is a placeholder)

**Existing problem to fix in step 7:** unfilled `[TODO]` strings are printed in the footer and contact page, and are also written into the structured data (`src/lib/schema.ts`) on every page. Omit unfilled fields from both. The crisis notice stays in the footer; it needs real numbers before launch.
