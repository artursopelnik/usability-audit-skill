I'll start by reading the skill instructions.
No browser is available in this environment, so I'm working from the code and will mark visual checks as open. I've completed the audit pass (visitors, tasks, missing words, controls from code) and will now apply the fixes that need no owner facts.
Audit limited: no browser or shell was available in this environment, so I read all 7 pages and `style.css` and edited from the code. Hover, keyboard focus, and mobile wrapping are therefore **not yet verified visually** — please check them once in a browser.

## Findings, changes and what still needs you

Missing words come first.

| # | Finding | Sev. | Who it slows | Status |
|---|---|---|---|---|
| A | **"Contact" missing from the menu; no contact page.** Phone and email existed only in the Imprint; a visitor with a leak got no number on Home or Services, and `/contact` did not exist. | 🟠 3 | Anyone who wants to call or ask a question, not just order a quote | **Changed:** "Contact" added to the menu on all pages; new `contact.html` with phone, email, address and quote link; phone line added to Home, Services, Projects and Quote pages; full contact details in the footer of every page. |
| B | **Phone and email in Imprint were plain text**, not tappable or clickable. | 🟡 2 | Phone users (must copy the number by hand) | **Changed:** now `tel:+15555550190` and `mailto:` links in `imprint.html`, the footer, and `contact.html`. |
| C | **Quote form posts to `#` with no handler or confirmation.** After pressing "Request a quote" the visitor gets no sign that anything was sent, and the static files show nothing that delivers it. | 🟠 3 | Everyone requesting a quote; they leave without knowing whether it worked | **Needs you:** where should quote requests be delivered (inbox, CRM, form service), and may I add a "Thank you, we answer within two working days" confirmation? Without a handler this is effectively a 4. |
| D | **Header name "Harbour Roofing" was not a link home** (plain `<strong>`), although every other site lets people tap the logo to go back. | 🟡 2 | Anyone on About, Services or a deep page who taps the name expecting Home | **Changed:** brand is now a link to `index.html`, with its own hover/focus styling and a 44 px+ tap height. |
| E | **Quote form gave no hint what to write and asked for no phone number**, and did not say which fields are required. | 🟡 2 | First-time visitors, especially those who prefer a callback | **Changed** in `quote.html`: added optional `Phone` field, helper text under "What should we do?" ("For example: the roof type, the size, and where the leak is."), and the sentence "All fields are required unless marked optional." |
| F | **No opening hours and no indication whether urgent leaks get a faster response** anywhere on the site. Only quote requests are promised within two working days. | 🟡 2 | Someone with water coming in right now | **Needs you:** opening hours, and do you offer emergency call-outs or a same-day visit? I did not invent either. |
| G | **Thin proof of trust:** About was one sentence; no photos, reviews, or insurance/registration details; Projects lists two jobs without location, date or pictures. | 🟡 2 | Homeowners comparing roofers before making contact | **Partly changed:** About now also states family business since 1987, 900+ roofs, and links to Projects; cross-links added on Services/Projects. **Needs you:** 2–3 real reviews with source, team/project photos, insurance or registration details, and locations/dates for the projects. |
| H | **About page had almost no content** and no onward link. | ⚪ 1 | Rarely anyone; it is now covered by the extra sentence and Projects link in G | **Changed** as part of G. |

## Files touched
- `site/contact.html` — new page (Contact, phone, email, address, quote CTA).
- `site/index.html`, `services.html`, `projects.html`, `about.html`, `quote.html`, `imprint.html`, `privacy.html` — added Contact to menu, linked brand home, added contact details to footer; current-page markers kept correct.
- `site/quote.html` — optional phone field, helper text, required-fields note, phone alternative above the form.
- `site/style.css` — brand link styles, footer layout for contact line + legal links, hint/optional text styles, button spacing; footer link tap heights ≥ 44 px.

## Checked and ruled out
- **"Prices" missing from the menu:** price info is visible on Home and Services ("Small repairs from 120 euros"), so it is not a finding.
- **Current menu item marking, labels and form-field associations:** all present and consistent in code.
- **Broken internal links / missing pages:** all `href` targets exist.

## Still open
- Real-browser check at 375 px and 1280 px: nav wrapping with the sixth menu item, hover/focus appearance, and absence of sideways scroll (my code read suggests it fits, but I could not measure it).
- Anything only a user test can answer: whether visitors trust "Request a quote" as a contact route, and whether the two-working-day promise matches expectations.

This was an inspection without real users, not a test with users. Shall I send you the full audit report with the seven ISO 9241-110 principles and severities?
