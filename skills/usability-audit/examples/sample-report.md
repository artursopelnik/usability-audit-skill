# Usability audit: plumber.example

> This is a made-up example that shows the format. The company, the website and every value in it are invented.

25 December 2026 · home page, services, prices, emergency, contact · phone 390 px and desktop 1280 px · Inspection without real users

**Summary:** 3 of 5 tasks work without guessing. The biggest obstacle is the emergency number: on a phone it is part of a picture and cannot be tapped. Services and prices are easy to find and clearly worded.

**Start with:** No. 1 and No. 2. Both stand in the way of getting in touch, and both are small changes.

## Visitors and tasks

- Homeowner, in the evening, on the phone, water on the floor, does not know the company. (assumption)
- Property manager, at a desk, compares three companies and needs a contact person. (told by the owner)

| Task | Result | Steps | Where it gets stuck |
|---|---|---|---|
| Call someone now, there is water everywhere | ❌ not done | 1 click, then stuck | Emergency page, number is part of the picture |
| Find out whether they take small jobs | ✅ done | 1 click | nowhere |
| See what a visit costs | ✅ done | 1 click | nowhere |
| Ask a quick question in writing | ⚠️ done with guessing | 1 click, 3 required fields | Menu, "Project start" |
| Find out who will come | ✅ done | 1 click | nowhere |

## Findings at a glance

| No. | Severity | Effort | Finding | Place | Evidence |
|---|---|---|---|---|---|
| 1 | 🔴 4 | small | Make the emergency number tappable | Emergency page, header picture | seen |
| 2 | 🟠 3 | small | Name the contact page "Contact" | Menu, all pages | seen |
| 3 | 🟡 2 | small | Say when an answer will come | Contact page, after the form | seen |

## Findings in detail

### 1. Make the emergency number tappable

<img src="images/emergency-marked.png" alt="Emergency page on a phone. Mark 1 is on the phone number in the header picture." width="360">

- **Place:** Emergency page on the phone, header picture
- **Observation:** The number is part of the picture. There is no text and no link.
- **Consequence:** The homeowner with a burst pipe has to memorise or write down the number. For them, the task ends here.
- **Evidence:** Tapped at 390 px, nothing happens. The page has no `tel:` link.
- **Cause:** The number was placed in the picture as decoration, not as something to use.
- **Suggestion:** Put a button "Call now" with the number as text below the headline. Check: open the page on a phone and start the call with one tap.
- **Effort:** small, one button on one page. The code was not checked.
- **Principle:** 1, suitability for the user's tasks

### 2. Name the contact page "Contact"

<img src="images/menu-marked.png" alt="Open menu on a phone. Mark 2 is a dashed box with the word Contact next to Project start." width="360">

- **Place:** Main menu and footer, all pages
- **Observation:** The menu says "Project start". The word "Contact" does not appear anywhere.
- **Consequence:** Someone with a quick question does not feel addressed, because they have no project.
- **Evidence:** Labels in the menu: Services, Prices, Emergency, About us, Project start. Expected word: "Contact". Source: the owner, callers often ask where to find the contact page.
- **Cause:** The label describes what the company hopes for, not what the visitor is looking for.
- **Suggestion:** Rename the menu item to "Contact" and leave the page as it is. Check: ask someone who does not know the site where they would click with a question.
- **Effort:** small, one label in the menu and footer. The code was not checked.
- **Principle:** 3, conformity with user expectations

### 3. Say when an answer will come

- **Place:** Contact page, message after sending
- **Observation:** According to the owner, the message says only "Thank you".
- **Consequence:** The property manager does not know whether to wait or to call.
- **Evidence:** Screenshot from the owner. The form was not submitted during the audit.
- **Cause:** Missing feedback about the next step.
- **Suggestion:** Add one sentence about who answers and by when. The company has to be able to keep it. Check: count how many people call to ask whether their message arrived.
- **Effort:** small, one sentence. The code was not checked.
- **Principle:** 2, self-descriptiveness

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user's tasks | partly | Prices need one click, the emergency number cannot be used |
| 2. Self-descriptiveness | partly | Current menu item is marked, the next step after the form is missing |
| 3. Conformity with user expectations | partly | "Project start" instead of "Contact" |
| 4. Learnability | good | Every icon comes with a word |
| 5. Controllability | good | Back and Escape close the menu, nothing starts on its own |
| 6. Use error robustness | open | Error messages only show after sending |
| 7. User engagement | good | Names and photos of the team, plain language |

Add-on: none. The contact form has three fields, and there is no booking, dashboard or shop.

Controls tried: home page 24, services 15, prices 14, emergency 11, contact 17. All of them respond to mouse and keyboard. The emergency number is not among them, because it is not a link.

## What works well

- Prices are given as a range, with an example for a small job.
- The team page shows who comes to the house.

## Odd, but can stay

- The menu item "Emergency" is red. It stands out, but that is what it is for.

## Checked and ruled out

- The contact form seemed to lose its entries after going back. That was the automated browser. In a normal browser, the test words were still there.

## Deliberate decisions

- The site shows no email address. The owner wants every request to come through the form, so that none gets lost. The cost: people who would rather write from their own mailbox cannot.

## Still open

- How the form reacts to a wrong email address. Nothing was sent during the audit.
- Whether people in a hurry notice the menu item "Emergency" at all. Only a test with real users can answer that.

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.
