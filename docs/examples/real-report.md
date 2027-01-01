# Usability audit: sotec-solutions.com

> This is a real audit of our own website, run by an AI agent (Claude Opus 5.6) with version 1.3.2 of this skill and translated from German. The findings show the site as it was at the time of the audit. Four of the five were fixed the same day, see [After the audit](#after-the-audit). Labels are quoted in German, with a translation.

30 December 2026 · 10 pages: home page, contact, book a call, how it works, renting a website, tradespeople, automation, visible in AI, one reference, error page · desktop 1280 px and phone 390 px, finding A also at 1920 and 844 px · Chromium, finding A also in Firefox · Inspection without real users

**Summary:** All five tasks can be done, four of them without guessing. The biggest obstacle: people who have "reduce motion" switched on in their device click "Kostenlosen Entwurf anfragen" (request a free draft), and nothing happens. Prices, ways to get in touch and the feedback on the booking page are clear.

**Start with:** A, because it hits the most important button of the site and one line of CSS is enough. Then B.

## After the audit

Checked again on the live website on the evening of 30 December 2026, in an automated browser (Chromium), not on real phones and not with real users.

| Finding | What changed | How it was checked |
|---|---|---|
| A | Both buttons work with "reduce motion" switched on | Clicked at 390 and 1280 px: they lead to the form and to the references |
| B | The short addresses lead to the right section or page | Opened all seven: none ends on the error page |
| C | Nothing. The owner wants to keep the box where it is | Now a deliberate decision |
| D | The calculator says "Bitte im markierten Feld eine Zahl ab 0 eingeben." (please enter a number from 0 in the marked field) | Emptied a field and typed -5: the sentence appears both times |
| E | Logo and current page in the footer respond to the mouse | Compared the styles before and after on one page each |

## Visitors and tasks

The groups are assumptions. Search terms or visitor numbers would make them more precise.

- Owner of a trade business, in the evening, on the phone, the old website is out of date. Does not know the company.
- Office manager of a practice or a club, at a computer, compares offers and has to explain the price to others.
- Managing director with a lot of manual office work, looks for help with invoices and lists.

| Task | Result | Steps | Where it gets stuck |
|---|---|---|---|
| Ask for a draft | ⚠️ done with a detour | 1 click, 2 required fields, 1 checkbox | Only with "reduce motion", finding A |
| See what it costs and how long I am tied to it | ✅ done | On the first screen, details 1 click away | nowhere |
| Ask a quick question | ✅ done | 1 click to contact, with phone, chat and email | nowhere |
| Pick a date for a call | ✅ done, up to sending | 2 clicks, then 6 fields (7 for a phone call), 1 checkbox | nowhere |
| Find out who is behind it and what they have built | ✅ done | 1 click each | nowhere |

## Findings at a glance

| Finding | Severity | Effort | What to do | Place | Evidence |
|---|---|---|---|---|---|
| A | 🟠 3 | small | Make the main buttons work without animation | Home page | measured |
| B | 🟡 2 | small | Send obvious addresses to the right page | Whole website | measured |
| C | ⚪ 1 | small | Take "Website mieten in Frankfurt" out of the industries | Home page, renting a website | seen |
| D | ⚪ 1 | small | Say which entry is missing in the time calculator | Automation | measured |
| E | ⚪ 1 | small | Let the logo and the current page in the footer respond to the mouse | Header and footer | measured |

## Findings in detail

### A. Make the main buttons work without animation

![Home page with "reduce motion" at 1280 px. Mark A is on the button "Kostenlosen Entwurf anfragen", which looks normal but does not respond to a click.](images/real-hero-marked.png)

- **Place:** Home page, "Kostenlosen Entwurf anfragen" (request a free draft) and "Referenzen ansehen" (see references)
- **Observation:** With "reduce motion" switched on in the device, neither button responds to mouse or touch.
- **Consequence:** People click the most important button and think the site is broken. The button in the header and the bar on the phone still work, so this is a 3 and not a 4.
- **Evidence:** Chromium and Firefox at 1280, 1920, 390 and 844 px: another area lies over the button and takes the click, the page does not move. Without the setting it works everywhere. With Tab and Enter it works too.
- **Cause:** A script switches the texts of the animation off for clicks, depending on how far the page is scrolled. The CSS for reduced motion makes them visible again, but not clickable.
- **Suggestion:** Make the texts clickable again in the CSS rule for reduced motion. Check: switch the setting on and click both buttons.
- **Effort:** small, one line, plus a test so that it does not come back. The code was checked.
- **Principle:** 1, suitability for the user's tasks

### B. Send obvious addresses to the right page

- **Place:** Addresses people type in or link to by hand
- **Observation:** `/preise` (prices), `/impressum` (legal notice), `/datenschutz` (privacy), `/referenzen` (references), `/leistungen` (services), `/ueber-mich` (about me) and even `/kontakt/` with a slash at the end lead to the error page.
- **Consequence:** Someone who types the address or follows an old link first lands on "Diese Seite gibt es nicht" (this page does not exist). Prices, references and contact are one click away from there, legal notice and privacy are only in the footer.
- **Evidence:** All of these addresses answer with 404. That visitors type them in is an assumption.
- **Cause:** The content sits in sections of the home page and has no address of its own. The server does not remove a slash at the end.
- **Suggestion:** Add a short list of redirects to the sections and remove the slash. Check: open each address once.
- **Effort:** small, one place on the server. The code was checked.
- **Principle:** 3, conformity with user expectations

### C. Take "Website mieten in Frankfurt" out of the industries

- **Place:** Home page, section "Für wen wir bauen" (who we build for), and the way back on the page itself
- **Observation:** "Website mieten in Frankfurt" (rent a website in Frankfurt) stands next to tradespeople, practices and clubs. It is an offer, not an industry.
- **Consequence:** Someone looking for their industry reads one box too many. It will not hold anyone up.
- **Evidence:** Four boxes in the section. The page itself says "Startseite / Branchen / Frankfurt" (home page / industries / Frankfurt).
- **Cause:** Two kinds of pages share one menu item.
- **Suggestion:** Move the link to the other page about Frankfurt, and change the way back to "Preis" (price) or "Leistungen" (services).
- **Effort:** small, two places
- **Principle:** 3, conformity with user expectations

### D. Say which entry is missing in the time calculator

- **Place:** Automation page, calculator for working time
- **Observation:** If a field is empty or negative, the result only shows "…".
- **Consequence:** Someone who mistypes does not see why. Most people will notice while typing.
- **Evidence:** Emptied a field and typed -5: "Arbeitszeit pro Jahr …" (working time per year), no hint on the page.
- **Cause:** The calculator recognises the entry as invalid but does not say so.
- **Suggestion:** One short sentence at the field, such as "Bitte eine Zahl ab 0 eingeben." (please enter a number from 0).
- **Effort:** small, one file
- **Principle:** 6, use error robustness

### E. Let the logo and the current page in the footer respond to the mouse

- **Place:** Logo in the header, link to the current page in the footer
- **Observation:** Neither changes when the mouse moves over it. All other links do.
- **Consequence:** Hardly anyone will get stuck here, it is only inconsistent.
- **Evidence:** Pictures before and after are the same, and so are the computed styles.
- **Cause:** The shared rule for links covers neither of them.
- **Suggestion:** Give them the same response as the other links.
- **Effort:** small, shared CSS
- **Principle:** 2, self-descriptiveness

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user's tasks | partly | Two required fields and one checkbox to a draft. Without animation the main button fails (A) |
| 2. Self-descriptiveness | good | Current area marked in the menu, a way back on subpages, time to answer next to the form. Small flaw: E |
| 3. Conformity with user expectations | partly | "Preis", "Referenzen" and "Kontakt" are in the menu. Typed addresses lead to the error page (B), one entry does not fit the industries (C) |
| 4. Learnability | good | Icons have a word next to them, examples are below the fields |
| 5. Controllability | good | Back and close lead to where people were. Entries stay after going back |
| 6. Use error robustness | partly | The booking page names every error at the field, the time calculator names none (D) |
| 7. User engagement | good | Photo, phone number, reviews with a source, prices with term and exceptions. No pressure |

Add-ons: forms for the booking page, data for the time calculator.

Controls tried: 369. Home page 94, contact 25, book a call 22, how it works 22, renting a website 43, tradespeople 45, automation 32, visible in AI 44, reference 18, error page 24. No response: the logo on all ten pages, the current page in the footer on three. Three more on the home page could not be reached with the mouse: the two from finding A and a covered sample page. With Tab, the focus was visible everywhere.

## What works well

- The form on the home page adapts to what people clicked: draft, analysis, extra service or support.
- Price, term and what is not included are stated openly.
- Opening and closing the privacy notice leads back to the form, and the entries stay.
- The booking page says in words what is missing, at every field.
- No page slides sideways on the phone.

## Odd, but can stay

- The home page is very long on the phone. The menu and the fixed bar at the bottom still lead to the goal with one tap.
- Links in the footer are 38 instead of 44 px high on the phone. They are far enough apart.

## Checked and ruled out

- The link to the Google reviews seemed not to respond to the mouse. Comparing the pictures showed that it does.
- Empty pictures in long screenshots: they load only while scrolling, and the screenshot was faster.
- The covered second sample page of the analysis: the button below it opens the same page.

## Deliberate decisions

- "Kontakt & Über mich" (contact and about me) is one menu item. Both words are there, so it costs nothing.
- People who already have a website are first offered a check of their ranking, as a gentle start. If they want support right away, they find it on the home page next to the price.
- Extra modules are listed by name only. Visitors have to ask what they include.

## Still open

- Safari and real devices. Finding A probably shows there too, but that was not checked.
- Everything after sending, because nothing was sent.
- Whether "Alles drin" (everything included) promises too much, because the domain and extra work cost more. The page says so. How it comes across only shows in a test with real people.

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.
