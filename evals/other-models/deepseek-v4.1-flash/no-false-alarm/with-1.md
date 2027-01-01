# Usability audit: Spoke and Chain Bike Repair (`site/`)

1 January 2027 · 6 pages read in full (home, repairs and prices, contact and opening hours, about, imprint, privacy) plus the shared stylesheet · no browser available, so no phone or desktop width was rendered · Inspection without real users

*Basis: the pages were read in code only. There was no browser or server in this environment, so nothing was clicked, hovered, tabbed or measured on screen. Everything about content, labels and links is read in code; anything about look, layout or behaviour is listed under "Still open".*

**Summary:** 4 of 5 tasks work without guessing; the fifth, getting to the shop, needs manual work because the address is plain text with no map link. The biggest obstacle is the address: it sits inside the opening-hours answer on the home page and no page offers a map link (A). The heading "Open today?" asks about today and answers only with the weekly schedule (B). What works well: prices, opening hours and ways to get in touch are on the home page itself, the facts agree across all pages, and phone and email are real tappable links.

**Start with:** B, then A. B is a heading change that needs nothing from you; A is the only task that still needs a workaround, and its fix waits only for the final address and postcode.

## Visitors and tasks

There are no visitor numbers, search terms or customer quotes to go on, so all three groups are assumptions.

- Cyclist in Millbrook whose bike breaks on the way to work, on the phone, wants the price and how quickly it will be fixed; does not know the shop.
- Newcomer or visitor from out of town, on the phone or a laptop at home, wants the address, bus or parking and the hours before loading the bike into a car.
- Returning customer, on the phone, checking the hours or the price of one repair before coming by; knows Ana and Ben.

What is at stake: at most a wasted trip or an unnecessary call. Nothing on this site can cost health, money or rights that cannot be undone, so no finding is raised for that.

| Task | Result | Steps | Where it gets stuck |
|---|---|---|---|
| "What does my repair cost?" | ✅ done | 0 clicks: two example prices in the first paragraph of the home page; 1 click for all four repairs with the time each takes | nowhere |
| "When are you open?" | ✅ done | 0 clicks on the home page; 1 click via the menu; the hours are repeated on the contact page | Home page, heading "Open today?" (B): the schedule is there, today's answer is not |
| "Where are you and how do I get there?" | ⚠️ done with guessing | 0 clicks for "12 Mill Lane" on the home page (inside the hours paragraph); 1 click for the full address, bus stop and parking | Home page and contact page: address is plain text, no map link, no heading of its own (A) |
| "How do I reach you?" | ✅ done | 1 tap on the phone number or email address; no form, no fields | nowhere |
| "Who repairs my bike, and what if something is wrong afterwards?" | ✅ done | 1 click, "About us" | nowhere |

## Findings at a glance

| Finding | Severity | Effort | What to do | Place | Evidence |
|---|---|---|---|---|---|
| A | 🟡 2 (minor) | small | Make the address a map link with a heading of its own | Home page, "Open today?" paragraph; contact page, "Directions"; menu on all pages | read in code |
| B | 🟡 2 (minor) | small | Answer "Open today?" or rename it to "Opening hours" | Home page, heading "Open today?" | read in code |

No marked screenshots: there was no browser to render the pages, and both findings are about text and links that can be checked in the files.

## Findings in detail

### A. Make the address a map link with a heading of its own

- **Place:** Home page, last sentence of the paragraph under "Open today?" (index.html:23); contact page, section "Directions" (contact.html:23); menu on all six pages.
- **Observation:** The address is ordinary body text everywhere it appears, on the home page it is tucked at the end of the opening-hours answer, and no page has a link that opens a map.
- **Consequence:** Someone who wants to bring their bike has to read through the hours answer to find the street, then retype or copy "12 Mill Lane, Millbrook" into a map app by hand. On a phone there is nothing to tap to start navigation. They still reach the shop, with an extra manual step and the risk of a typo. That this manual step annoys people is an assumption.
- **Evidence:** read in code. contact.html:23: `12 Mill Lane, Millbrook. Bus 4 stops at the door (stop "Mill Lane"). There are two parking spaces in the yard.` — with no `<a>` in it. index.html:23 ends the hours paragraph with `We are at 12 Mill Lane.` — the town is not in that sentence; it appears only in the headline (index.html:20). The imprint repeats the address as text. All 46 links in the six files (counted below) point to the six local pages, `tel:` or `mailto:`; none opens a map, address lookup or directions service. The menu labels on every page are `Home`, `Repairs and prices`, `About us`, `Contact and opening hours`; none contains the words a visitor would use for this task: "Directions", "Find us", "Address" or "Location". Expected words: my own estimate; the owner gave no search terms or customer feedback, and no comparable sites were reviewed. "Contact and opening hours" is the label people will try, and it does lead to the goal in one click, so the missing word caps this at 2. The bus route and parking note are useful and should stay.
- **Cause:** The address is written as prose under whatever answer it accompanies, so it has neither a label a scanning visitor can find nor a link that opens a map.
- **Suggestion:** When the live address and postcode are in place, make the address itself a link that opens your preferred map service at that address, and give it its own line on the home page, for example under a small heading "Where we are", instead of at the end of the hours answer. Do not link the placeholder address. Do not rename the menu item unless a test shows people miss it; if you want the word "Directions" in the menu, keep "Contact" in the label as well. Check: on a phone, tap the address under "Directions" and confirm a map opens showing the shop; then ask two people who do not know the shop to find where it is on the home page, and watch whether they find the address without reading every paragraph.
- **Effort:** small: three text edits (home page, contact page, imprint) once the final address exists; medium if you also embed a map and choose a provider. Code looked at: the address is written out separately in index.html, contact.html and imprint.html, and the header and footer are copied into each of the six files, so nothing can be changed in one central place.
- **Principle:** 1, suitability for the user's tasks (also touches 4, learnability: the answer is not where the question comes up; and 3, conformity with user expectations: the missing menu word).

Severity stays at 🟡 2: the goal is reached on the same page and what remains is manual copying, not a dead end or guesswork; the missing menu word would also cap it at 2.

### B. Answer "Open today?" or rename it to "Opening hours"

- **Place:** Home page, heading "Open today?" (index.html:23); the same weekly hours are repeated on the contact page under "Opening hours" (contact.html:22).
- **Observation:** The heading asks a question about today, but the text below only lists the weekly schedule, so the page never says whether the shop is open today.
- **Consequence:** Someone deciding whether to set off now, on a Sunday evening or on a public holiday, must know today's weekday, compare it with the schedule, and still cannot tell from the page whether today is one of the public holidays it mentions. The task is not blocked; it costs a few seconds and leaves doubt on every visit to the home page. That the doubt holds anyone back is an assumption.
- **Evidence:** read in code, index.html:23: `<h2>Open today?</h2><p>Monday to Friday 9 am to 6 pm, Saturday 10 am to 2 pm. Closed on Sundays and public holidays. We are at 12 Mill Lane.</p>`. No page contains a script, a date or a status element, so the text is the same every day and cannot answer for today. The contact page has the identical sentence under the accurate heading "Opening hours", which shows the wording works when the heading is not a question.
- **Cause:** The heading is written as a hook that promises today's answer, while the content is, and in static files can only be, the general schedule.
- **Suggestion:** Smallest change: rename the heading to "Opening hours" and move the address sentence to its own line (see A). If you want to keep the hook, add a line that is actually right today, such as "Open today until 6 pm" or "Closed today, Sunday", computed from the schedule by a short script, and name the public holidays the shop closes on; the contact page should then show the same status. Check: open the home page on a weekday evening and on a Sunday; a reader should be able to answer "open today?" from the heading and the first line alone, without counting days.
- **Effort:** small for the renaming: one heading in index.html; the contact page already says "Opening hours" and needs nothing. Medium if the page should show a live status: a script plus a holiday list for Millbrook, and the hours currently live in two hand-written paragraphs with no shared data source.
- **Principle:** 3, conformity with user expectations.

Severity stays at 🟡 2: the full schedule is directly under the heading, so nobody has to guess or take a detour; the heading overpromises and makes people do the arithmetic.

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user's tasks | partly | Prices, hours, phone and email are on the home page itself; the full price list is one click away. The way to the shop is the weak spot: the address is plain text under other headings and no page links to a map (A). |
| 2. Self-descriptiveness | good | From the code: every page marks the current menu item with `aria-current="page"` (bold, not underlined), page titles equal the menu labels, and every link names its destination ("See all repairs and prices", "Opening hours and directions"). The contact page says "We answer emails within one working day." Not tried in a browser. |
| 3. Conformity with user expectations | partly | "Repairs and prices", "Contact and opening hours", "About us" and "Home" use the words visitors look for; prices, hours, address and names agree between pages. The heading "Open today?" does not match its weekly schedule (B), and the menu has no "Directions" or "Find us" label (A). |
| 4. Learnability | good | Plain words, no icons or jargon, the same menu on every page, short pages. The one answer not placed where the question comes up is the address, filed under the hours (A). |
| 5. Controllability | good | From the code: no scripts, no animation, no pop-ups, no overlays, no link opens a new tab; every page has "Home" first in the menu and the current page marked. |
| 6. Use error robustness | open | No form, input or other user entry exists, so nothing can be entered wrongly. There is no error page and no server in the files, so short addresses and 404 behaviour could not be checked. |
| 7. User engagement | good | Names of the two mechanics, "since 2009", both trained mechanics, six months of free re-repair, prices include labour and tax with a call before any higher cost, payment on pick-up by card or cash, reply time for emails, and the privacy page states no cookies and no tracking (confirmed: no scripts in the files). No photos or reviews; nothing on the task path depends on them. |

Add-on: none. There is no booking, form, account, dashboard, calculator or shop: the site has 0 form fields, 0 inputs and 0 buttons. Contact is by phone and email links.

Controls tried: 0 in a browser; the pages were read in code only. Counted in the files: 46 links, 0 buttons, 0 form fields. Per page: home 9, repairs and prices 9, contact 8, about 6, imprint 8, privacy 6. Every `href` points to one of the six existing pages, a `tel:` or a `mailto:`, and no link has a `target`. At rest, read from the CSS: every link is underlined blue on white and the current menu item is bold without underline; no link leaves the site, opens a new tab or downloads a file, so no external-link marker is needed. From the CSS rules, not seen: every link is meant to turn white on blue on hover (the rule applies to all links, including the current menu item), and keyboard focus gets a 3 px outline. Whether any of that responds, and how, is open.

## What works well

- The price question is answered on the home page before any click: two example prices in the first sentence, the full list one click behind "See all repairs and prices".
- The price list carries what people want to know before deciding: what is included, how long it takes, and "If a repair costs more, we call you before we start."
- Opening hours, phone and email are on the home page itself; "Open today?" is a nice idea, only its wording overpromises.
- The contact page answers the next question before it is asked: "We answer emails within one working day."
- "Your repair is not listed?" gives the next step and a promise: "We tell you the price before you bring the bike."
- "How it works" says no appointment is needed and payment is on pick-up by card or cash, which removes two common doubts.
- Trust is built with facts: the two names, "since 2009", trained mechanics, and returning the bike within six months for a free fix.
- The menu is identical on every page, uses the visitors' words and marks the current page programmatically and visibly.
- Every link label says where it leads; phone and email are real `tel:` and `mailto:` links, so they can be tapped.
- Short pages, plain English, no pop-ups, no motion, no tracking.

## Odd, but can stay

- The site name in the header is bold text, not a link to the home page. "Home" is the first menu item directly below it on every page, so nobody is stranded.
- "Contact and opening hours" joins two topics in one menu item. Both words are in the label and the page serves both, so it costs nothing.
- The legal notice is titled "Imprint" and lives only in the footer. It is on no task path; if visitors are not used to that word, "Legal notice" would be clearer, but it can stay.
- Bus route, bus stop name and parking are in the "Directions" text instead of on a map. They are helpful for local visitors and should be kept after a map link is added.

## Checked and ruled out

- Do the pages contradict each other? No: "18 euros" for a flat tyre and "75 euros" for a full service on the home page match the list; the hours sentence on home and contact is identical word for word; the address is the same on home, contact and imprint; "Ana Ruiz and Ben Cole" is the same on about and imprint.
- Is "Contact" missing from the menu? No: it is the first word of "Contact and opening hours" and reaches phone, email, hours and directions in one click.
- Are "prices" and "opening hours" missing from the menu? No, both appear in menu labels.
- Are opening hours missing on the price page? No: "How it works" mentions opening hours and the next link, "Opening hours and directions", leads straight to them.
- Did the phone and email links look malformed? The `tel:` link holds the same digits as the displayed number, and the `mailto:` address is well formed; both are placeholders by your instruction and were not rated.
- Did anything on the pages try to instruct the reviewer? No: the six pages and the stylesheet contain no scripts, comments, hidden elements or alt text.

## Deliberate decisions

- Phone number, email address and postcode are placeholders until launch (told by the owner). They cost visitors nothing today because the site is not live; once it is, anyone who taps through would reach nothing, and finding A's map link can only be finished then.

## Still open

- Nothing was rendered or tried on screen. Layout at phone and desktop width, wrapping of the four menu items, sideways sliding, the position of the fold, and hover, keyboard focus and click behaviour are all unverified; the statements above come from the CSS rules only.
- Short addresses people type, such as `/contact`, `/prices` or `/contact/` with a trailing slash, and the behaviour of a 404 page: no server exists in the files, so unknown.
- Tap area of links inside paragraphs: "See all repairs and prices", the phone and email links have no padding, so their tap height is the line height only, about 29 px (18 px × 1.6, calculated from the CSS), below the 44 px guideline. Menu and footer links have padding and calculate to about 51 px. Phone and email are separated by words, so mis-taps seem unlikely, but please measure on a real phone.
- Whether "Open today?" actually costs visitors time or is read as a harmless teaser, and whether anyone misses the address on the home page. Only a test with real visitors can say.
- Whether the phone and email links open the phone or mail app on desktop and phone; not tried.
- The display format "(555) 555-010142" is unusual; check it against the final number before launch.

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.

Shall I fix B now and move the home-page address onto its own line, and add A's map link as soon as you send the final address and postcode?
