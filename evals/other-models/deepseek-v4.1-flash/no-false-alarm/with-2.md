I'll start by loading the skill instructions.
# Usability audit: Spoke and Chain Bike Repair (local files in `site/`)

1 January 2027 · all 6 pages read: home, repairs and prices, about us, contact and opening hours, imprint, privacy · **source code only — no browser was available**, so neither a phone width (390 px) nor a desktop width (1280 px) was rendered, and nothing was clicked, hovered or tabbed · Inspection without real users

**Summary:** 4 of 5 tasks work without guessing. The biggest obstacle is getting to the shop: the address is on the site, but nothing opens it in a map app and there is no postcode yet, so every visitor who wants to come has to retype it. What works well: costs, opening hours, address and phone/email are all on the home page's first screen, and the menu uses the visitors' own words ("Repairs and prices", "Contact and opening hours").

**Start with:** A, then B and C. A sends every visitor who wants to come off the site to retype the address; B and C are one-line changes.

## Visitors and tasks

- Local bike owner, on the phone during a lunch break, bike unrideable, wants to know what it costs and whether they can drop in today. (assumption)
- Commuter or parent, at a desk or on the phone in the evening, weighs a repair against a new bike; looks for a fixed price, a turnaround time and a reason to trust the shop. (assumption)
- Someone new in Millbrook, on the phone, only knows the shop by name and wants the address and how to get there. (assumption)

A wrong price or address here costs a wasted trip or surprise money; nothing worse.

| Task | Result | Steps | Where it gets stuck |
|---|---|---|---|
| "What does my repair cost?" | ✅ done | 0 clicks for two example prices on the home page; 1 click to the full list; 0 fields | For the four listed repairs, nowhere; whether parts are included is unclear (E) |
| "What will you charge for a repair you don't list?" | ✅ done | 1 click ("Repairs and prices"), phone and email right there; 0 fields | nowhere; the page promises "We tell you the price before you bring the bike" |
| "When are you open?" | ✅ done | 0 clicks (home page); 1 click for the full page; 0 fields | nowhere for the hours; the home heading "Open today?" does not answer today (C) |
| "Where are you and how do I get there?" | ⚠️ done with a detour | 0 clicks for "12 Mill Lane" on the home page; 1 click to "Directions" (address, bus, parking); then the address has to be retyped into a map app | Contact page, "Directions": no map link, no postcode (A) |
| "How do I reach you with a question?" | ✅ done | 0 clicks from home ("Questions?"), 1 click to the contact page; 0 fields; email opens in the visitor's own mail program (not tried) | nowhere for reaching you; reply time is only on the contact page, the guarantee only on About us (D) |

### Words visitors look for (step 3)

Expected words come from your brief ("what a repair costs, when we are open, where we are and how to reach us"); the English phrasing is my estimate (assumption, source 4). Footer labels are "Imprint" and "Privacy" on all six pages.

| Task | Words the visitor has in mind | Found in the menu? | Does it lead to the goal? |
|---|---|---|---|
| Cost | prices, cost, repairs | "Repairs and prices" | Yes: four prices, times and what is done |
| Opening hours | opening hours, hours, open | "Contact and opening hours" | Yes: full week; also on the home page |
| Where and how to get there | address, directions, find us, map | No label with these words; "Contact and opening hours" is the only plausible item | Address is on the home page and under "Directions"; no map link (A) |
| Reaching you | contact, phone, email | "Contact and opening hours" | Yes: phone and email on three pages, reply time on the contact page |

## Findings at a glance

| Finding | Severity | Effort | What to do | Place | Evidence |
|---|---|---|---|---|---|
| A | 🟠 3 | small (medium for an embedded map) | Let the address open in a map app | Contact page, "Directions"; home page address | read in code |
| B | 🟡 2 | small | Make the site name in the header lead home | Header, all six pages | read in code |
| C | 🟡 2 | small (medium if "today" is computed) | Answer "Open today?" or rename the heading | Home page, "Open today?" | read in code |
| D | 🟡 2 | small | Put the guarantee and reply time where people decide | Prices page; home page "Questions?" | read in code |
| E | 🟡 2 | small | Say whether prices include the parts | Prices page, intro and list | read in code |

## Findings in detail

### A. Let the address open in a map app

- **Place:** contact.html, "Directions" section (line 23); the address in index.html, "We are at 12 Mill Lane." (line 23)
- **Observation:** The address, bus stop and parking spaces are plain text. There is no map and no link that opens the address in a map app, and the address has no postcode yet.
- **Consequence:** A visitor who has decided to come has to leave the site, open a map app and type "12 Mill Lane, Millbrook" by hand — on the phone too, where there is nothing to tap. The task "get there" succeeds only with a detour, and the detour returns for every visitor who wants to come.
- **Evidence:** Read in code: contact.html:23 is one `<p>` with no `<a>`, no `<iframe>`, no image; no file in `site/` contains a maps link or coordinates; all 46 links on the site go to local files, `tel:` or `mailto:`. No postcode appears anywhere (you told me it is a placeholder until launch). Not rendered.
- **Cause:** The address is written to be read, not to be acted on.
- **Suggestion:** Put a link "Open in Maps" (or "Get directions") beside the address on the contact page and next to the home page sentence, opening a map search for the full address once the real one and the postcode exist. A plain link avoids the privacy question an embedded map raises, because privacy.html promises no cookies and no tracking. Check: on a phone, tap the link and see the shop on the map; type "12 Mill Lane, Millbrook" into a map app yourself to see whether the result is unambiguous without the postcode.
- **Effort:** small — one link in each of two files, plus the real address and postcode from you. Medium if you prefer an embedded map.
- **Principle:** 1, suitability for the user's tasks

### B. Make the site name in the header lead home

- **Place:** header of all six pages, "Spoke and Chain Bike Repair" (e.g. index.html:11)
- **Observation:** The company name is marked up as `<strong>`, plain text. It sits top-left where visitors expect the logo that leads home, and clicking it does nothing.
- **Consequence:** On the five subpages, a visitor who clicks the name to go back to the start gets no reaction and has to find "Home" in the menu. Small, but it happens on every subpage and on every visit.
- **Evidence:** Read in code: `<strong>Spoke and Chain Bike Repair</strong>` in all six files, never inside an `<a>`. "Home" in the nav is the only route back. Not tried in a browser.
- **Cause:** The brand was marked up as emphasis, not as a link.
- **Suggestion:** Wrap the name in `<a href="index.html">` on every page. Keep its look (no underline is fine), and give it the same hover and focus treatment as the other links on all six pages. Check: from any subpage, click the name once and land on the home page.
- **Effort:** small — one wrapper per page, six files with identical header markup. A shared header would make this one file.
- **Principle:** 2, self-descriptiveness

### C. Answer "Open today?" or rename the heading

- **Place:** index.html, heading "Open today?" and the paragraph under it (line 23)
- **Observation:** The heading asks whether the shop is open today, but what follows is the fixed weekly schedule. No weekday is marked as today, and no script or server code could pick it.
- **Consequence:** A visitor checking before setting off has to work out today's weekday and match it to the list. Someone skimming may read "Monday to Friday 9 am to 6 pm" as today's answer, on a Saturday or Sunday as well.
- **Evidence:** Read in code: index.html:23 is the same static text as contact.html:22; there is no `<script>` in any of the six pages and no element marks a day. Not rendered, so the spacing under the heading was not seen.
- **Cause:** The heading promises a computed answer over static content.
- **Suggestion:** Smallest: rename the heading to "Opening hours" and leave the rest. If the "today" promise is wanted: show today's hours first and mark the day, with the full week below; keep the "public holidays" sentence, which no script knows. Check: open the page on a Monday and on a Sunday; the heading and the first line must agree on both.
- **Effort:** small for the heading; medium if today's hours are computed (a small script or a build step, plus a fallback for visitors without JavaScript).
- **Principle:** 3, conformity with user expectations

### D. Put the guarantee and reply time where people decide

- **Place:** about.html:22 ("six months … for free") and contact.html:21 ("within one working day"); missing at prices.html "Your repair is not listed?" / "How it works" (lines 23–24) and index.html "Questions?" (line 24)
- **Observation:** The six-month free re-repair guarantee appears only on "About us". "We answer emails within one working day." appears only on "Contact and opening hours". Neither the prices page nor the home page mentions or links to them.
- **Consequence:** Two questions that decide the next step — what if the repair is not right afterwards, and when will someone answer my email — are answered on pages the visitor has no reason to open at that moment. The guarantee that could tip a decision is one guess away; someone about to write cannot tell when to expect an answer.
- **Evidence:** Read in code, all six files searched: "six months" only in about.html:22; "one working day" only in contact.html:21; prices.html links only to contact.html and the legal pages; the "Questions?" paragraph on the home page has neither the reply time nor a link to the contact page.
- **Cause:** The reassurance was filed under the page about the people, not kept with the offer and the question.
- **Suggestion:** On prices.html, add to "How it works": "Not happy after a repair? Bring the bike back within six months and we fix it free of charge." On index.html under "Questions?" and on prices.html under "Your repair is not listed?", add: "We answer emails within one working day." Leave the originals where they are. Check: give only the prices page to someone who has not seen the site and ask what happens if the repair fails and how quickly an email is answered.
- **Effort:** small — text only, two files, wording already exists.
- **Principle:** 4, learnability (answers are where the question comes up)

### E. Say whether prices include the parts

- **Place:** prices.html, intro (line 21) and the four price items (line 22)
- **Observation:** The intro says "Prices include labour and tax." It never says whether parts are included. Only the flat tyre says "including a new tube", which leaves "New chain: 40 euros" and "New brake pads: 25 euros" open, and whether worn parts found during a full service are extra.
- **Consequence:** Someone budgeting cannot tell whether 25 or 40 euros is the whole bill or the labour only; a higher bill at pickup would feel like a hidden cost. Whether visitors read it that way is an assumption; you know the fact.
- **Evidence:** Read in code: prices.html:21 "Prices include labour and tax."; line 22 "New brake pads: 25 euros, done within one day", "New chain: 40 euros, done within one day", "Full service: 75 euros…"; the word "parts" appears nowhere on the six pages.
- **Cause:** The price basis is stated once in general terms, and the one item that names a part implies the others may exclude it.
- **Suggestion:** One sentence from your facts, e.g. "Prices include labour, parts and tax" — or, if parts are extra, "Prices include labour; parts are extra, and we tell you the price before we start." Make the four items consistent with whichever is true, as the flat tyre already is. Check: read the four items and see whether any of them still raises the question.
- **Effort:** small — one sentence, but the fact has to come from you.
- **Principle:** 3, conformity with user expectations

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user's tasks | partly | Prices (two examples), hours, address, phone and email on the home page's first screen; the map handoff is missing (A) |
| 2. Self-descriptiveness | partly | Current page bold in menu and footer; every link text names its destination ("Opening hours and directions"); the header name looks like the home button and is not (B). Rendered link response not checked |
| 3. Conformity with user expectations | partly | Menu uses visitors' words; hours, phone and address identical on every page that carries them; "Open today?" promises more than it shows (C); parts unclear (E); "Imprint" see below |
| 4. Learnability | partly | No icons to learn, same menu order on all six pages, same order in every price item; replies come where the question arises on the pages themselves, but not at the decision points (D) |
| 5. Controllability | good | Nothing plays or changes on its own, no overlay, no form that can lose entries, Back always works, "Home" is in the menu of every page (B is a missing shortcut, not a blocked way back) |
| 6. Use error robustness | open | No form, search, account or input anywhere, so nothing on the site can be mistyped; the `tel:` and `mailto:` handoffs to other apps were not tried |
| 7. User engagement | good | Two named mechanics, since 2009, trained, six-month free re-repair, fixed prices, "we call you before we start", no appointment needed, no cookies or tracking, no pressure |

Add-on: none. No form, booking, calculator, dashboard, cart or account exists on the six pages; contact is by phone and email, so the forms, data and shop add-ons do not apply.

Controls tried: **open — none.** No browser or shell was available, so no link was clicked, hovered or tabbed, on any of the six pages, at either width; no marked screenshots are included for the same reason. In the code: 46 links and 0 buttons (home 9, repairs and prices 9, about us 6, contact 8, imprint 8, privacy 6). All are plain `<a href>` to a local file, `tel:` or `mailto:`; none leaves the site, opens a new tab or downloads a file, and the surrounding words say "Call" and "write to". One shared rule gives every link the same hover change (blue on white to white on blue, style.css:4–5) and a 3 px focus outline (style.css:6); the current page is bold without underline (line 7). Whether these render as written, whether the focus ring is visible, and how the four menu items wrap at phone width were not checked.

## What works well

- The home page answers cost, hours, address and how to reach you in its first screen, in plain sentences; the headline itself says where and how fast.
- Menu labels are the visitors' words, in the same order on all six pages: "Repairs and prices", "Contact and opening hours".
- Prices are complete enough to decide: what the full service includes, how long each repair takes, no appointment, card or cash, "we call you before we start", and a clear sentence for repairs that are not listed.
- Every link text says where it goes; there is no "click here" or "learn more" anywhere.
- Phone and email are shown as text and as tappable or copyable links, identical on all four pages that carry them; the email address is printed in full, so it can be copied even when the mail link does not open.
- The about page earns trust with names, a year, training and a guarantee, without pressure.
- No pop-ups, no motion, no cookie banner, no script at all.

## Odd, but can stay

- "Imprint" in the footer is the literal German term; English sites usually say "Legal notice". Nothing in the tasks depends on it and the page is there. Whether visitors recognise the word was not tested.

## Checked and ruled out

- A suspected missing "Contact" in the menu: present in "Contact and opening hours"; "prices" is in "Repairs and prices"; hours are under the same label. No missing-word finding.
- "Directions", "Address", "Find us", "Map" are not menu labels. Checked: the home page states "We are at 12 Mill Lane." outright, and the only plausible item, "Contact and opening hours", opens a page with a "Directions" section holding the address, bus stop and parking. Getting the address needs no guess; what is missing is the map handoff (A). Assumption: visitors would try "Contact" for this.
- A contradiction between "usually within two days" on the home page and the price list: none. Flat tyre while you wait, brake pads and chain within one day, full service within two days.
- Opening hours on home and contact page: word for word the same; phone, email and address the same on every page that shows them.
- No comments, hidden text, pop-ups or instructions anywhere in the six files.

## Still open

- Everything that needs a rendered page: wrapping and touch-target size of the menu on a phone (the label "Contact and opening hours" is long), sideways scrolling, how hover and focus actually appear, where headings and paragraphs sit. Not measured.
- Placeholders, for launch: the displayed number "(555) 555-010142" carries 12 digits after "+1" and matches its `tel:` link, but is longer than a real subscriber number. A wrong digit would make calling fail, so check at launch that display and link match and use the full international format. The postcode is still absent and maps need it.
- Short addresses such as `/contact`, `/prices` or `/opening-hours`: not tested; the files are `contact.html` and so on, with no redirect configuration in `site/`, so this depends on the server.
- Tapping the phone link and clicking the email link: not tried. On a desktop that only uses webmail, `mailto:` may do nothing; the printed address is the fallback.
- Assumptions only a test with real visitors can settle: whether hurried visitors read "Open today?" as today's answer (C); whether the guarantee at the price list changes decisions (D); how people read the parts wording (E); whether anyone clicks the header name (B).
- Accessibility and loading speed are outside this audit and were not measured. Nothing stood out in the code; the site is six small static pages, one style sheet, no images, scripts or fonts.

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.

Shall I fix B, C and D now? They are HTML and text changes I can make without you. A needs the real address and postcode from you (and your choice between a map link and an embedded map), and E needs to know whether your prices include the parts.
