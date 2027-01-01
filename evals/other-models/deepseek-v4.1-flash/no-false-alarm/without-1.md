# Usability audit — Spoke and Chain Bike Repair

**Reviewed:** all six pages and `style.css`. All internal links resolve. Placeholder phone numbers, emails and the address are treated as pre-launch content, not design defects. One gap: there is no postcode placeholder anywhere in the files.

## Verdict

A clear, lightweight foundation that answers all four core questions somewhere on the site. Basic accessibility is strong. The main weakness is that it reads like a static leaflet rather than supporting time-sensitive, mobile tasks: “Open today?” is not actually answered, the location cannot be acted on, contact and price details are buried in prose, and repair times are vague.

## Task scorecard

| Visitor task | Coverage | Assessment |
|---|---|---|
| What a repair costs | Strong | Sample prices on home; full list, tax/labour note, approval before extra work, quote route for unlisted jobs. Weak on comparison and turnaround clarity. |
| When you are open | Partial | Hours are present and consistent, but “Open today?” does not say; public holidays are not identified. |
| Where you are | Weak | Address is in body text with no postcode, map link, landmark or entrance information. Bus and parking details are helpful. |
| How to reach you | Good | Phone and email appear on four pages and use `tel:`/`mailto:`. Actions are inline, and email depends on a configured mail client. |

## What already works

- **Plain, direct language:** no jargon, short sentences, useful specifics such as prices, opening hours and payment methods.
- **Honest pricing:** prices “include labour and tax”; you call before starting more expensive work; unlisted repairs can be quoted; card and cash are accepted (`prices.html:21-24`).
- **Good friction reducers:** walk-in service, no appointment, stated turnarounds, email response target and a six-month free rework promise.
- **Sound structure:** every page has one `h1`, unique title, `header`/`nav`/`main`/`footer` landmarks, `aria-current="page"`, and every page is reachable.
- **Strong basic accessibility:** 18px body text, 1.6 line height, underlined links, a 3px focus ring, and all checked colour pairs pass WCAG AA. Link contrast is about 8.4:1; the focus ring is about 5.2:1 on white.
- **Mobile fundamentals:** responsive viewport, fluid layout, readable text and navigation targets comfortably above 44px tall.
- **Fast and privacy-friendly:** no JavaScript, cookies, images or web fonts; currently consistent with the privacy statement.

## High-priority findings

### 1. “Open today?” asks a question the page does not answer

`index.html:23` uses the heading **“Open today?”**, then gives only the weekly schedule. It never says whether the shop is open now or today, when it next opens, or which dates count as public holidays. `contact.html:22` repeats the same static rule.

A visitor must know today’s weekday, interpret a grouped sentence and independently check whether it is a holiday. That creates a real risk of a wasted trip.

**Recommendation:** either rename the section **“Opening hours”** and show the days in a compact list, or implement a date-aware status such as “Open now until 18:00” / “Closed — opens Monday at 9:00”. If you add status, define the time zone and keep a holiday-closure list current. At minimum, list upcoming closures on the contact page.

### 2. The location is present but not usable for getting there

`contact.html:23` places “12 Mill Lane, Millbrook” inside the Directions paragraph; `index.html:23` tucks it into the opening-hours paragraph. There is no postcode anywhere, no map or “Get directions” link, no standalone address block, no landmark or entrance detail, and no information about bicycle parking or where to leave a bike.

The bus-stop detail and parking spaces are useful, but a mobile visitor cannot tap to navigate. This matters especially for a bike-repair shop, where many customers arrive by bicycle.

**Recommendation:** create a prominent address block ready for the final street, town and postcode. Add a **“Get directions”** link to a maps provider; a link is more privacy-friendly than an embedded map. State the entrance and bike drop-off/parking arrangements, and keep the bus and parking notes beside them.

## Medium-priority findings

### 3. Repair-time promises are ambiguous

`index.html:20` says repairs are done **“usually within two days”**. `prices.html:22` says brake pads and chains are **“done within one day”**, a full service **“within two days”**, and a flat tyre **“while you wait”**.

It is unclear whether these are calendar or working days, whether “within” is a guarantee, how long “while you wait” actually is, or whether there is a drop-off cut-off. A commuter cannot reliably decide whether the bike will be ready for the next working day.

**Recommendation:** use one set of terms everywhere. Distinguish typical from guaranteed times; state **working days**, cut-off times, and a realistic wait range for a flat tyre, such as “about 20–30 minutes, subject to queue”. Add that you will call if parts need ordering.

### 4. Primary contact actions are buried in prose

`contact.html:21` opens with one sentence containing two inline links. Phone and email look like ordinary links rather than primary actions, and there is no contact form. A `mailto:` link depends on a configured mail client and can be a dead end for webmail users, particularly outside opening hours.

**Recommendation:** add two prominent tap targets: **“Call …”** and **“Email us”**, while keeping the plain number and address available for copying. Consider a short contact form with clear success/error states and a privacy note; update `privacy.html` if one is added. `style.css:8` already defines a `.button` style that no page currently uses.

### 5. Prices and turnarounds are not structured for comparison

All four services sit in one list at `prices.html:22`, with price, turnaround and description blended into each sentence. It is readable, but slower to compare cost and speed, especially on a phone.

**Recommendation:** use a simple table or stacked rows with **Repair | Price | Turnaround | What’s included**. Grouping by wait time could help: “While you wait”, “Next working day”, “Within two working days”. Keep the existing reassurances about labour, tax and approval before extra work.

### 6. Desktop lines are too long

`style.css:2` caps header, main and footer at `60rem`. With padding added outside that width, desktop text can run about 960px wide at 18px—roughly 100+ characters per line. That makes short paragraphs feel like a continuous block and is tiring for readers with low vision or dyslexia.

**Recommendation:** constrain prose and lists to roughly 38–45rem, while leaving header/navigation at the wider width. Add a little more spacing between sections. Mobile reflow is otherwise sound.

### 7. A strong trust signal is hidden on the About page

The six-month free rework promise appears only at `about.html:22`. It directly addresses the main anxiety about bike repair and would strengthen the prices and home pages.

**Recommendation:** surface it next to “How it works” or the price list, with a link to About. The names, “since 2009” history and trained-mechanic detail are also good trust content worth making more visible near the decision points.

## Low-priority polish

- **No skip link:** add “Skip to content” as the first focusable element and give `<main>` an `id`.
- **Brand name is not a link:** the `<strong>` in the header does not return users to the home page; the separate “Home” link covers this, but linking the name is conventional.
- **No meta description or local structured data:** add a description for search snippets and, at launch, `LocalBusiness` structured data with the final address, opening hours, phone and services.
- **Legal pages need review:** the Imprint and Privacy pages are very short. Confirm the required business details and privacy disclosures for your jurisdiction before launch. This is outside the usability score but is a launch risk.

## Launch gate: placeholders

The placeholder data is known, but it is repeated manually and easy to miss:

- **Phone and email:** `index.html:24`, `prices.html:23`, `contact.html:21`, `imprint.html:21`
- **Address:** `index.html:23`, `contact.html:23`, `imprint.html:21`
- **Postcode:** absent; add it when the final address exists.

Before launch, search the site for `555`, `example` and `Mill Lane`, replace every occurrence, and verify that each displayed phone number matches its `tel:` link. If an embedded map or contact form is added, update the privacy page accordingly.

## Suggested order of work

1. Fix “Open today?” and add holiday-closure information.
2. Build the complete address and directions block.
3. Clarify repair times and restructure the price list.
4. Make call and email actions prominent.
5. Improve desktop line length and surface the six-month guarantee.
6. Add skip link, meta description, structured data, then run the placeholder sweep.

Useful validation tasks with five customers: “It’s Saturday at 1pm—are they open?”, “You need a new chain—what does it cost and when is it ready?”, “Get directions to the shop on your phone”, “You have a problem not on the price list—how do you get a quote?”, and “Your repair failed after two months—what happens?”
