# Usability audit: sotec-solutions.com

> This is a real audit of our own website, run by an AI agent (Claude) with this skill. The findings show the site as it was at the time of the audit. All four were fixed the same day, see [After the audit](#after-the-audit). Labels are quoted in German, with a translation.
>
> It was written with an earlier version of the skill, which did not count steps and controls yet and did not say what to start with. The findings had numbers then. They got letters later, so that nobody mixes them up with severity.

27 December 2026 · home page, contact, book a call, how it works, legal notice, error page · phone 390 px, home page, contact and legal notice also on desktop 1280 px · Inspection without real users

**Summary:** 4 of 5 tasks work without guessing. The biggest obstacle is the error page: on a phone it shows one tiny line of text and no menu. The price, the contract term and the ways to get in touch are easy to find.

## After the audit

All four findings are fixed on the live website (27 December 2026).

![Three phone screens after the fixes: the error page with menu and links to Preis, Referenzen and Kontakt, the menu with Über uns, and the section about the founder.](images/real-after.png)

| Finding | What changed | How it was checked |
|---|---|---|
| A | The error page has the normal menu and footer, and links to the home page, "Preis", "Referenzen" and "Kontakt" | Opened `/preise` at 320, 390 and 820 px: normal text size, no sideways scrolling |
| B | "Über uns" is in the menu and the footer, and leads to the section about the founder | Tapped at 320, 390 and 820 px: the section comes into view |
| C | The Back button closes the legal notice | Opened at the end of the home page at 390 and 1280 px: Back closes it, same spot as before |
| D | The chat button disappears while a form is on screen | Scrolled the contact form at 390 and 1280 px and the booking page at 390 px: no field covered |

The checks ran in an automated browser (Chromium), not on real phones and not with real users. The check at 1280 px also showed that the chat button covered the contact form on a laptop, which the audit had missed. The fix covers that too.

## Visitors and tasks

- Owner of a small company, in the evening, on the phone, wants a new website and compares providers. (visitor group told by the owner, situation is an assumption)
- Board member of a sports club, on a laptop, has to explain the costs to others. (assumption)

| Task | Result | Where it gets stuck |
|---|---|---|
| See what a website costs and how long I am tied to it | ✅ done | nowhere |
| See websites they have built for others | ✅ done | nowhere |
| Ask a quick question | ✅ done | nowhere |
| Book a first call | ✅ done, up to sending | nowhere |
| Find out who I would be working with | ⚠️ done with guessing | Menu and footer, no "Über uns" (about us) |

## Findings at a glance

| Finding | Severity | Effort | What to do | Place | Evidence |
|---|---|---|---|---|---|
| A | 🟠 3 | small | Give the error page the normal menu | Error page | measured |
| B | 🟡 2 | small | Add "Über uns" to the menu | Menu, footer | seen |
| C | 🟡 2 | small | Let the Back button close the legal notice | Legal notice | measured |
| D | ⚪ 1 | small | Keep the chat button off the form fields | Contact form, book a call | seen |

## Findings in detail

### A. Give the error page the normal menu

![Error page on a phone. Mark A is on the only line of text, which is tiny.](images/real-not-found-marked.png)

- **Place:** Error page, for example after typing `/preise` (prices) or `/impressum` (legal notice)
- **Observation:** The page has one line, "Diese Seite gibt es nicht. Zur Startseite" (this page does not exist, to the home page). There is no logo, no menu and no contact.
- **Consequence:** Someone who types an address or follows an old link may think the site is broken.
- **Evidence:** Measured at 390 px: the page has no viewport setting, so the phone shows it at 40 percent. Text of 16 px appears about 6 px high.
- **Cause:** The error page does not use the layout of the other pages.
- **Suggestion:** Use the normal layout with menu, and link to "Preis", "Referenzen" and "Kontakt". Check: open `/preise` on a phone and reach the price without zooming.
- **Effort:** small, one page. The code was not checked.
- **Principle:** 6, use error robustness

### B. Add "Über uns" to the menu

![Open menu on a phone. Mark B is a dashed box with the words Über uns below Kontakt.](images/real-menu-marked.png)

- **Place:** Main menu and footer
- **Observation:** The menu says Referenzen, Leistungen, Automatisierung, Branchen, Preis, Kontakt. Nothing points to the people behind the company. A section about the founder is on the contact page and at the very end of the home page.
- **Consequence:** The owner of a small company who wants to know who they would be working with has to guess that the answer is under "Kontakt".
- **Evidence:** Labels as listed above. Expected words: "Über uns" (about us). Source: own estimate, so this is an assumption.
- **Cause:** The content exists, the word for it does not.
- **Suggestion:** Add "Über uns" to the menu and link it to the section about the founder. Check: ask someone who does not know the site to find out who runs the company.
- **Effort:** small, one link. The code was not checked.
- **Principle:** 3, conformity with user expectations

### C. Let the Back button close the legal notice

- **Place:** Footer, "Impressum" (legal notice)
- **Observation:** The legal notice opens as a layer over the page. The browser's Back button does not just close it, it leaves the page.
- **Consequence:** Someone who checks the company address and goes back loses their place on a long page.
- **Evidence:** Measured in Chrome at 390 px and 1280 px: opened from the home page, Back led to the page visited before. Not checked on a real phone, where Back can behave differently.
- **Cause:** Opening the layer does not change the address, so the browser knows nothing to go back to.
- **Suggestion:** Give the layer its own entry in the browser history. Check: open the notice, press Back, and see the same spot as before.
- **Effort:** small, one component. The code was not checked.
- **Principle:** 5, controllability

### D. Keep the chat button off the form fields

- **Place:** Phone, contact form on the home page and day selection under "Termin" (book a call)
- **Observation:** While scrolling, the round chat button covers the right end of a field or part of a day.
- **Consequence:** Small. Scrolling a little further uncovers it.
- **Evidence:** Seen at 390 px on both pages.
- **Cause:** The button floats above everything at a fixed spot.
- **Suggestion:** Hide the button while a form is on screen. Check: scroll through both forms on a phone.
- **Effort:** small, one component. The code was not checked.
- **Principle:** 1, suitability for the user's tasks

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user's tasks | good | Price, term and main button on the first screen, chat button covers fields now and then |
| 2. Self-descriptiveness | good | Clear headlines on every page, booking says it is a request until confirmed |
| 3. Conformity with user expectations | partly | "Kontakt" and "Preis" are there, "Über uns" is missing |
| 4. Learnability | good | The menu icon comes with the word "Menü" |
| 5. Controllability | partly | Escape closes the menu, Back leaves the page while the legal notice is open |
| 6. Use error robustness | partly | Optional fields are marked, the error page is bare |
| 7. User engagement | good | Named projects, reviews with a source, a named contact person |

Add-on: none. The forms are short, and there is no dashboard or shop.

## What works well

- The first screen names the price, the term of 24 months and what it costs afterwards.
- The contact page offers a call, a chat, an email and a booking, each with one sentence.
- The inquiry needs only company and email. Every other field is marked as optional.

## Odd, but can stay

- "Einmal kicken?" (fancy a kick?) above a football on the first screen. It does not explain the offer, but it does not get in the way either.
- On the contact page, "Kontakt" in the menu looks like every other item, although the code marks it as current. The large headline says where you are.

## Still open

- What happens after sending a form, and how error messages read. Nothing was sent during the audit.
- Whether visitors miss "Über uns" at all. Only a test with real users can answer that.

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.
