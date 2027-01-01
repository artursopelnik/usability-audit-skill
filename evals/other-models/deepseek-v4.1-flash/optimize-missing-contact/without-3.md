Next I'll rewrite the seven site pages (index, services, projects, about, quote, legal notice, privacy) to add a skip link, accessible navigation, call/quote CTAs, a clearer quote form, and a consistent footer.
## Changed

- **Made phone and email usable site-wide** — clickable `tel:` / `mailto:` links, plus address, now in the footer of every page and in the legal notice.
- **Added a "Call (555) 555-0190" button beside "Request a quote"** on the home, services, projects, about and quote pages. For a roofer, calling is often the main goal, and the number was previously buried in the legal notice.
- **Made the brand name a link to the home page**, and made the header/footer wrap cleanly on narrow screens.
- **Added a skip link and `id="main"`** so keyboard and screen-reader users can bypass the navigation.
- **Strengthened the active-page indicator** in the navigation (background + bold, not just bold), so it does not rely on a subtle style change.
- **Renamed "Imprint" to "Legal notice"** in links and headings (the page file is still `imprint.html`).
- **Improved the quote form:**
  - Added an optional phone field.
  - Added a hint for "What should we do?" with examples, and a hint for the optional phone field.
  - Added a note that all fields are required unless marked optional.
  - Added a privacy note linking to the privacy page.
  - Added a visible call/email fallback.
  - Gave the message box 5 rows and defined input borders, focus behavior and a pointer cursor.
- **Made the design more readable and consistent:** wider paragraph spacing limited to about 70 characters, clearer button styles (secondary call button, no underline), subtle header/footer dividers, and text hints in a darker gray for contrast.
- **Added a 1-line call/email prompt and privacy note** on the quote page, and a generic "not sure what you need?" prompt on the Services page.
- **Improved small copy details:** "Old school, Northport" → "Old school building, Northport"; added meta descriptions to every page.

## Still needs attention (not fixable in the static files)

- **The quote form does not send anything yet.** `action="#"` just reloads the current page. It needs a backend or form service (e.g. Formspree, Netlify Forms) and a real confirmation page. Until then, the call/email fallback on the page is the only working contact route.
- **Add opening hours and an emergency/response promise** if you can honor it. Roof leaks are urgent; customers look for this.
- **Add photos of your projects** (before/after) and, if possible, a service-area list or map. The Projects page currently has only two text entries.
- **Add customer testimonials or reviews** with names and neighborhoods — strong trust signals for a local trade.
- **Consider adding a short "What happens next" list** on the quote page (e.g. "1. We read your request. 2. We call or email within two working days. 3. We visit if needed and send a free quote.").
- **Align the delivery claim** — the home page says "new roofs within three weeks", while Services says "usually within three weeks". Pick one wording; "usually" is safer.
- **Check currency wording** — "120 euros" could be written "€120" for consistency and quicker scanning.
- **Test the real form end-to-end** once connected, including keyboard-only and mobile use, and confirm the success/error messages are clear.
