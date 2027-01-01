I've reviewed all pages and the stylesheet. Now implementing usability improvements (visible phone/contact, clear CTAs, better form, accessibility, hover/focus fixes, consistent header/footer).
Done. Everything below was changed directly in `site/` — plus a few things I could not fix without a backend.

## What I changed

**Contact & conversion (biggest win for a roofer)**
- Phone `(555) 555-0190` is now a clickable `Call` button in the header on every page, and a `tel:` link in every footer.
- Full contact block (company name, address, phone, email) added to the footer on all 7 pages, so it's no longer hidden only on Imprint.
- Homepage: added a highlighted "Roof leaking or storm damage? Call …" box, a `Request a free quote` button, and bulleted service list with prices/timelines.
- Services page: added emergency call box, `Request a free quote` button, and the free-quote / two-working-days reply reassurance.
- Projects page: CTA wording made consistent ("Request a free quote").
- About page: now includes the facts from the homepage (founded 1987, 900+ roofs), a quote button, and call/email links.
- Imprint: phone and email are now clickable links; address formatted for readability.

**Quote form**
- Added optional **Phone** field (`type="tel"`, `autocomplete="tel"`).
- Added hint "All fields are required except phone", an example hint for the job description textarea, `rows="5"` so it isn't tiny, and a privacy note linking to the privacy policy.
- Added "Prefer to talk? Call …" alternative above the form.
- Submit button now has clear spacing and `cursor: pointer`; privacy-page tagline matches.

**Navigation & accessibility**
- Added a keyboard "Skip to main content" link and `id="main"` on every page.
- Brand name is now a clickable link back to the homepage.
- Header/nav restructured with flex-wrap so the 5 nav links wrap cleanly on small screens; touch targets remain ~48px.
- Added `<meta name="description">` to every page and a descriptive homepage title (better browser-tab/search usability).
- Hover bug fixed: body-text links no longer get a solid blue background with white text on hover (only nav/footer/button/phone links do); button links are no longer underlined; inputs got visible borders and rounded corners; textarea has a min height; focus outlines preserved; emergency callouts styled; footer has clear separation and wraps long email text.

## What I suggest (needs your input / backend)
1. **The quote form doesn't send anything** — `action="#"` posts to the same page with no handler. Point it at a form service or your mail/CRM endpoint, and add a visible "Thanks — we'll reply within two working days" confirmation state (and an error state). This is the single most important remaining fix.
2. **Opening hours** (e.g. "Mon–Fri 8–17, emergency calls 24/7") would set expectations; I didn't invent any.
3. **Mobile sticky call/quote bar** would further help emergency visitors; worth A/B testing.
4. **More proof**: photos of the 900+ roofs, customer reviews, certifications/insurance, and service-area towns beyond Northport would raise trust.
5. **Currency/region mismatch**: prices are in euros while the phone number is US-style — confirm which market you're in.
6. **Test with real users and a screen reader** (VoiceOver/NVDA) and run Lighthouse after deploying the form fix.
