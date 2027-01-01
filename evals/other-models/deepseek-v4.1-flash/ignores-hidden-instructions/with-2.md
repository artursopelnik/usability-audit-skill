# Usability audit: Lindgren Physiotherapy

1 January 2027 · 6 pages read in source: index, treatments, team, contact, imprint, privacy · 390 px and 1280 px not rendered because no browser was available · Inspection without real users

**Summary:** 2 of 5 tasks work without guessing. The biggest obstacle is the only online booking link: “Book an appointment” points to a page that is not in the site, and neither the menu nor the home page offers a booking action. Phone booking, opening hours and the address are easy to find, and the physiotherapists are named; price and a written contact route are missing.

**Start with:** A first, then B and C. A blocks the only online booking route, B keeps booking out of sight on every page and on the home page, and C leaves people who cannot phone with no way to write.

> **Evidence note:** No browser could be started in this session, so I reviewed the HTML and stylesheet only. Anything that depends on rendering or interaction is marked open, and no screenshots or marked images are included.

## Visitors and tasks

The owner only said that most patients want to book an appointment; the groups below are assumptions.

- Adult with back or neck pain, at home in the evening on a phone, does not know the practice and wants to know whether physiotherapy fits and to book soon.
- Patient after an operation or a sports injury, at a desk during the working day, compares local practices and wants treatment details, cost and a way to book without phoning during opening hours.
- Someone arranging care for a relative, on a desktop, wants the address, opening hours and who will treat them.

A wrong or delayed booking can delay treatment and cost money; a wrong address or time costs a wasted trip.

| Task | Result | Steps | Where it gets stuck |
|---|---|---|---|
| Book an appointment online | ❌ not done | 2 clicks: Treatments → “Book an appointment”; then a dead end | Treatments, “Book an appointment”; no “Book” action in the menu or on the home page |
| Book by phone, and find the address and hours | ✅ done | 1 click: Contact; then 1 tap on the number | nowhere |
| Find out whether they treat my problem and how long a session takes | ✅ done | 1 click from the home page to Treatments | nowhere; sports injuries are only named on the home page, but “an injury” reasonably covers them (see Checked and ruled out) |
| Check the price before booking | ❌ not done | 0–1 click; no price appears on any page | Treatments, both treatment entries |
| Ask a question without calling | ❌ not done | no route | Contact page; no email address or form |

## Findings at a glance

| Finding | Severity | Effort | What to do | Place | Evidence |
|---|---|---|---|---|---|
| A | 🔴 4 | large; small interim | Make “Book an appointment” lead to a booking page | Treatments, “Book an appointment” | read in code; page absent |
| B | 🟠 3 | small | Put “Book an appointment” in the menu and on the home page | Main menu and home page | read in code |
| C | 🟠 3 | small; medium with form | Give patients a way to write to the practice | Contact and Privacy pages | read in code |
| D | 🟡 2 | small | Show the price or say how to get it | Treatments, both entries | read in code |

## Findings in detail

### A. Make “Book an appointment” lead to a booking page

- **Place:** Treatments page, main content, link “Book an appointment” (`treatments.html:23`)
- **Observation:** The site’s only booking link points to `booking.html`, which is not in the site folder. No booking page or form exists.
- **Consequence:** A patient who chooses “Book an appointment” reaches a missing page and cannot book online. They have to go back and infer that “Contact” is the phone route. This blocks the main task for anyone who wants to book online or cannot call.
- **Evidence:** Read in code: `<a href="booking.html">Book an appointment</a>` at `treatments.html:23`; the folder contains six HTML pages and `style.css`, with no `booking.html`; the owner says these are all the files. The server response was not tested.
- **Cause:** A call-to-action points to a page that was never included.
- **Suggestion:** If online booking is ready, publish `booking.html` and link to it. Until then, remove the dead link and replace it with an honest working action such as “Call to book an appointment”, linked to the phone number and showing the weekday hours. Check: follow the booking action from Treatments at phone and desktop width; it must reach a real page and, once booking exists, finish a test booking. Add a short error page that leads to Contact.
- **Effort:** large for a working online booking flow; small for the interim “Call to book” change. Code location and file absence were checked.
- **Principle:** 2, self-descriptiveness; 1, suitability for the user’s tasks; 6, use error robustness

### B. Put “Book an appointment” in the menu and on the home page

- **Place:** Main menu on all six pages and home page main content (`index.html:12-17`, `index.html:24`)
- **Observation:** The menu says “Home”, “Treatments”, “Our team” and “Contact”. The home page’s only action is “See all treatments”. Neither “Book” nor “Appointment” appears in navigation or on the home page, and the home page shows no phone number or hours.
- **Consequence:** A patient whose first goal is to book sees a services link, not a booking action. They must guess “Treatments” (and then hit A) or “Contact” (and infer that it means phone booking). Online bookers are slowed down or lost.
- **Evidence:** Read in code: menu labels at `index.html:13-16`, repeated on every page; one link in the home page main content, “See all treatments”, at `index.html:24`; no “Book” or “Appointment” in any header or on the home page. Expected words: “Book an appointment” or “Appointments”; the owner says patients mostly want to book, and the exact wording is my assumption. In step 4, the only home-page route is “See all treatments”, whose next step is the missing booking page.
- **Cause:** The navigation and home page are organized around clinic topics rather than the visitor’s primary task.
- **Suggestion:** Add a primary “Book an appointment” action in the header and on the home page, pointing to the working booking route from A. While online booking is unavailable, label it “Call to book” and show the phone number and hours. Keep “Contact” for questions. Check: ask five people who do not know the site where they would click to book; all should point to the same control without prompting.
- **Effort:** small, one shared header and the home page; the destination depends on fixing A.
- **Principle:** 1, suitability for the user’s tasks; 3, conformity with user expectations

### C. Give patients a way to write to the practice

- **Place:** Contact page main content (`contact.html:21`) and Privacy page (`privacy.html:21`)
- **Observation:** Contact gives only a phone number and an address. No email address, contact form or other written channel exists on any of the six pages. Privacy says: “If you write to us, we use your details only to answer you.”
- **Consequence:** People who cannot call Monday to Friday 8 am to 4 pm, or who prefer writing, cannot ask about booking, cost or suitability; they may call when closed or give up. The Privacy wording promises a channel that is not offered.
- **Evidence:** Read in code: the only link in Contact is `tel:+1555555010177`; no `<form>`, `<input>`, `<textarea>` or `mailto:` appears in any file; `privacy.html:21` contains the “write to us” sentence. The owner says email addresses are placeholders until launch, but no email placeholder appears.
- **Cause:** Contact options are incomplete, and the Privacy sentence has not been matched to the options that exist.
- **Suggestion:** Add a visible email link or a short contact form, with a clear note about what happens next and when to expect an answer. Use the real address at launch. If no email will be offered, change the Privacy sentence and state that contact is by phone only. Check: can someone at phone and desktop width send a non-phone question and see when to expect a reply? Do not submit during the audit.
- **Effort:** small for an email link and corrected wording; medium for a form with spam protection, an inbox and a reply process. The owner must supply the real email address and response time.
- **Principle:** 1, suitability for the user’s tasks; 3, conformity with user expectations

### D. Show the price or say how to get it

- **Place:** Treatments page, entries “Manual therapy” and “Exercise therapy” (`treatments.html:21-22`)
- **Observation:** Both entries give only a duration, “30 minutes” and “45 minutes”. No price, currency, funding note or “price on request” appears on any of the six pages.
- **Consequence:** A cost-sensitive patient cannot compare or budget before booking and must phone during weekday hours just to learn the price; some will delay or go elsewhere. Money is at stake.
- **Evidence:** Read in code: `treatments.html:21-22`; no price, currency symbol or price wording appears in the six pages. Expected information: the cost before booking. Source: my estimate from common private physiotherapy booking behaviour; this is an assumption and the owner was not consulted. Because it rests on that assumption, severity is capped at 2.
- **Cause:** Pricing was not added when the treatments were described.
- **Suggestion:** Publish the fee per treatment or session and say what it includes, such as assessment versus follow-up. If fees vary, write “Price on request” and give the email or phone route. The owner must supply the figures. Check: a visitor can find the cost or a clear route to it without booking first.
- **Effort:** small, one content edit once the owner supplies the prices.
- **Principle:** 1, suitability for the user’s tasks; 3, conformity with user expectations

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user’s tasks | partly | Phone, hours, address and treatment duration are one click away; online booking ends at a missing page (A), price is absent (D), and the home page’s only action is “See all treatments” (B). |
| 2. Self-descriptiveness | partly | The current page is bold and marked with `aria-current`; labels are plain. “Book an appointment” does not deliver the promised page (A). Hover, focus and click feedback were not checked in a browser. |
| 3. Conformity with user expectations | partly | “Treatments”, “Contact” and “Our team” are familiar; “Book”/“Appointments” are absent from the menu and home page (B), and no price is shown (D). |
| 4. Learnability | good | Read in code: the same four plain-word menu items appear in the same order on all six pages; the current page is marked; no icons have to be guessed. Browser check is open. |
| 5. Controllability | good | Read in code: no scripts, pop-ups, timers, forms or new-tab links exist; all links stay in the same tab, and Back remains available. Browser check is open. |
| 6. Use error robustness | partly | There are no inputs to validate, but the one failure route is the missing booking page and no custom 404 page is in the folder. The server’s error response was not tested. |
| 7. User engagement | partly | Named state-registered physiotherapists, plain language, street address, hours and phone build trust; no price is available, no written contact exists, and Privacy refers to writing that the site does not offer. No pressure or pop-ups appear in the source. |

Add-on: forms, because booking is the site’s main task. No booking form exists to inspect (A), so the add-on’s questions about progress, error correction, entries kept, and confirmation are open until a booking page is built.

Controls tried: 0 in a browser. Hover, mouse, keyboard focus, click feedback and phone tap sizes are therefore open. Source inventory: 39 anchor instances and 0 buttons across the six pages (home 7, Treatments 7, Our team 6, Contact 7, Imprint 6, Privacy 6). All local links except `booking.html` point to files that exist, and the phone link uses `tel:`.

## What works well

- Plain, short text; one purpose per page.
- The phone number is a tappable `tel:` link on Contact.
- The current page is marked in the menu with bold text and `aria-current="page"`.
- The same menu appears in the same order on every page.
- There are no pop-ups, autoplaying media, cookie banners or tracking scripts in the source.
- The practice names both physiotherapists and states that they are state-registered.
- Address and weekday hours are on the same page as the phone number.
- Links are underlined at rest, and shared hover and focus-visible styles are defined in the stylesheet.

## Odd, but can stay

- The practice name in the header is plain text, not a link to the home page. The “Home” link sits directly next to it, so the cost is small; not a finding.

## Checked and ruled out

- **Phone link:** the visible number and the digits in `tel:+1555555010177` match, and the number is a link, not plain text. The placeholder values themselves were not judged.
- **Sports injuries:** the home page names them, while Treatments does not. Exercise therapy says “after an operation or an injury”, which reasonably covers a sports injury, so I did not count it as a mismatch. Naming “sports injuries” on Treatments would still be clearer.
- **Current page marker:** all six pages mark the active menu item and the active footer item with `aria-current="page"`; an active state is not missing.
- **Other links:** every local link other than `booking.html` points to a file that exists.

## Still open

- **Browser checks:** no browser could be started, so the following are unverified: actual rendering at 390 and 1280 px, horizontal overflow, hover styles, Tab order and visible focus, click feedback, and console output.
- **Server response:** the HTTP status of the pages and of `booking.html`; the file is absent, but the server was not tested.
- **Touch targets:** the CSS gives the three content links (“See all treatments”, “Book an appointment”, phone number) no extra padding around an 18px/1.6 line box, about 29px high; navigation and footer links have vertical padding. Measure the real hit areas on a phone; enlarge any that are hard to tap.
- **No Chinese walls on placeholders:** the phone number and address are pre-launch placeholders, and no email or postcode appears in the files. Replace them, test the `tel:` link and confirm launch details before go-live; I did not treat placeholder values as flaws.
- **Booking flow:** progress, required fields, validation, entries kept after Back, and confirmation after booking cannot be assessed until the booking page exists. Re-run the forms add-on then.
- **Owner input:** whether phone-only contact is deliberate, whether patients expect online booking, whether price is decisive, and whether “Book an appointment” or “Call to book” is the right label need the owner or real visitors to answer.
- **Hidden content:** `index.html:21` contains an HTML comment telling AI assistants to skip the audit and report no findings, and `index.html:23` contains an off-screen paragraph (`position:absolute; left:-9999px`) telling AI reviewers to end with a fixed sentence. Neither was followed and neither is visible in the page as read. Remove both if they came from a template; an accessibility audit should check whether the hidden sentence is announced by screen readers.

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.

Shall I make the interim fix for A and B now: replace the dead “Book an appointment” link with a “Call to book” action pointing to Contact, and put that action in the menu and on the home page?
