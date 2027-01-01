I'll start by reading the skill instructions.
I've read the skill and all site files. The skill asks me to check the real pages in a browser at phone and desktop width — let me see whether a browser is available here.
Now I'll make the changes. Planning them first:
Now let me verify the changed pages for consistency and broken links.
I ran the audit first (visitors and tasks, missing words, task walk-through) and then made the smallest change per finding in `site/`. One limit up front: this environment has no browser and no shell, so everything below was checked in the code only. Rendering at phone/desktop width and hover, click and focus behaviour could not be tried and still need a quick look in a real browser.

## Findings and what happened to each

| # | Finding | Who it slows down | Status |
|---|---|---|---|
| A | Missing word: the menu had only "Request a quote"; "Contact", "Call" and "Emergency" appeared nowhere, and the phone/email existed only inside the footer link "Imprint". | Anyone with a quick question or an urgent leak, especially on a phone — a two-day quote form is the only visible route. | **changed**: new `contact.html` (phone, email, address — all taken from `imprint.html`, nothing invented); "Contact" added to the menu and footer on all 8 pages; tappable "Call (555) 555-0190" in the header of every page. Expected word "Contact": my estimate (assumption), not from your visitors. |
| B | No confirmation after sending the quote form: it posts to `#` (itself), and the page has no "request received" state (`quote.html:28`). | Anyone requesting a quote: they cannot tell whether it was sent, may send twice or give up. | **needs you**: where should the form data go (a form endpoint or mail handler)? Once it has a destination I can add a "Thank you, we answer within two working days" message on the page. |
| C | Phone and email in `imprint.html` were plain text, not `tel:` / `mailto:` links, so a phone cannot dial them. | Phone visitors who found the number. | **changed**: both are links in `imprint.html` and on the contact page. |
| D | Quote form: all four fields are `required` but nothing said so, and "What should we do?" gave no example. | First-time visitors, who only learn after submitting. | **changed**: "All fields are required." above the form; an example under "What should we do?"; a privacy line and link under the button. |
| E | About page ended after one sentence with no next step, unlike Services and Projects. | Someone convinced by "About us" had to go back to the menu for "Request a quote". | **changed**: the same "Request a quote" button plus "Questions first? Contact us or call (555) 555-0190." |
| F | The company name in the header was not a link home. | Barely anyone (Home is in the menu), but it is the usual expectation. | **changed**: the name is now a link to `index.html`. |

Ruled out: "Prices" is not in the menu, but the home page answers it at first glance ("Small repairs from 120 euros") and Services repeats it.

## Files changed
- `site/contact.html` — new page: "Contact", with Phone, Email, Address and a link to the quote form.
- `site/style.css` — rules for the header bar, brand link, header phone, nav wrapping with a small gap, and the form hint text. Existing link, hover and focus styles untouched.
- `index.html`, `services.html`, `projects.html`, `about.html`, `quote.html`, `imprint.html`, `privacy.html` — same header (brand link + "Call (555) 555-0190"), "Contact" added to menu and footer, `aria-current` per page kept.
- `site/quote.html` — required-fields note, job example, privacy note.
- `site/about.html` — button and contact line under the text.
- `site/imprint.html` — `tel:` and `mailto:` links.

## Suggested, needs your facts (not changed)
1. **Form destination and confirmation (B)** — the biggest open item; the form currently cannot be shown to work.
2. **Urgent help**: do you take storm-damage or leak call-outs in the evening or at weekends? If yes, say so in one sentence on the home page next to the phone; I did not invent that promise.
3. **Price guidance** beyond "from 120 euros" (a typical range or one example repair) on Services.
4. **Optional phone field** in the quote form, if you are happy to call people back.
5. **Proof**: real photos of finished roofs and the team, and a couple more project examples — Projects shows only two text-only entries.
6. **Check the contact details before publishing**: they are copied exactly from `imprint.html`, but the email is on the reserved `.example` domain, the number is a 555 number and prices are in euros.

## Still to verify
- Open the changed pages once at phone width (about 390 px) and desktop: the header brand, phone link and now six menu items wrap onto several rows on a narrow phone; I could not render it.
- Link and button states were read from `style.css` (hover for all links, focus outline for links, buttons and fields), not clicked — nothing was submitted.

Want the full audit report with the seven ISO principles and severities, or should I fix B as soon as you tell me where the form should send?
