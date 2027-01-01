I've read all eight pages and the stylesheet. Now applying usability improvements across the site.
## Changed

**Contact & conversion**
- Added clickable `tel:` phone link and `mailto:` email (previously plain text in the imprint only).
- Added the phone/email contact line to the footer on every page, so contact details are always one glance away.
- Added "Prefer to talk? / Leak right now? / Leaking right now? Call (555) 555-0190" next to the quote CTAs on Home, Services, Projects, About, and Quote.
- Added a "Request a quote" button and phone line to About, which was previously a dead end.
- Made the "Harbour Roofing" site name in the header a link back to Home.

**Quote form (`quote.html`)**
- Added an optional Phone field (`type="tel"`, `autocomplete`, `inputmode`), labelled as the fastest route for urgent leaks.
- Added a plain-language privacy note next to the submit button, linking to the privacy page.
- Added `rows="5"` to the textarea and spacing above the submit button; gave textareas a minimum height, vertical-only resize, and visible input borders.

**Accessibility & navigation**
- Added a keyboard "Skip to main content" link on every page and `id="main"` on each `<main>`.
- Strengthened the focus ring with a white outer ring so it stays visible on dark blue backgrounds.
- Added `cursor: pointer` to buttons/links styled as buttons and made the button hover text colour explicit.
- Added `text-underline-offset` for more legible underlined links.
- Home/Services/Projects links now have consistent underlines (existing).

**Imprint & privacy**
- Reformatted the imprint into readable address, phone, and email lines with working phone/email links.
- Contact details repeated in the footer on both legal pages.

**SEO / sharing polish**
- Added a unique meta description to Home, Services, Projects, About, and Quote (legal pages intentionally left alone).

## Suggested (not changed)

- **Connect the quote form to a backend** — it still posts to `action="#"`, so submissions go nowhere. It needs a form handler and a real thank-you/confirmation message; this is the single biggest usability gap.
- **Publish opening hours and emergency availability** — roofers get urgent calls; "Mon–Fri 7–17, 24/7 emergency line" would remove uncertainty.
- **State the service area clearly** (e.g. "Northport and 30 km around") and consider adding the address with a map link.
- **Add real photos** to Projects (before/after) and a photo of the team on About; the site currently has no imagery, which hurts trust for a trade business.
- **Add trust signals** — customer reviews/star rating, certifications, insurance, warranty length, and a few named references.
- **Clarify pricing** — currency is given as "euros" while the phone is US-format; pick one market and show example price ranges.
- **Use a real email domain** and add the company's registration/VAT details to the imprint as required by local law.
- **Add a favicon and basic structured data** (`LocalBusiness`/`RoofingContractor` schema) for better search and tab recognition.
- **Consider a "Call now" sticky bar on mobile** for urgent leak searches.
- **Add a 404 page** and, if the form stays static, a `noscript` fallback (mailto link) for users without JavaScript.
