# Usability audit: Spoke and Chain Bike Repair

Reviewed all seven files in `site/`: the five content pages, plus `about.html` and `style.css`. This is a source-level review; I could not test in a real browser or with assistive technology. I treated the contact details as known placeholders, so "the phone number is fake" is not itself a finding. The findings below concern structure, wording, and how the placeholders are wired.

## Overall verdict

A clean, lean site with a good foundation. Prices, opening hours, location, and contact details are all present and consistent. The two biggest problems are that the homepage asks **"Open today?" without actually answering it**, and that **finding directions takes more inference than it should**. The phone placeholder is also malformed. These are mostly copy and template fixes, not a redesign.

### How the four visitor needs perform

| Visitor need | Result | Summary |
|---|---|---|
| What does a repair cost? | **Strong** | Clear prices, tax/labour inclusion, approval before extra work, unlisted repairs covered. Minor ambiguity about "days". |
| When are you open? | **Needs work** | Hours are stated consistently, but the homepage's "Open today?" is not answered and hours are buried in prose. |
| Where are you / how do I reach you? | **Partial** | Address, bus stop, and parking are present, but directions are not surfaced or actionable, and no postcode appears. |
| How do I contact you? | **Mostly good** | Phone and email are prominent and email response time is stated. The phone pattern is invalid. |

## Findings, in priority order

### 1. High: "Open today?" never gives an answer

At `site/index.html:23`, the heading asks **"Open today?"** but the content is only the weekly schedule in a paragraph: "Monday to Friday 9 am to 6 pm…". There is no day awareness, so on a Sunday or public holiday the page still poses the question and makes the visitor work out the answer. The other pages use the neutral heading "Opening hours".

**Fix:** Change the heading to **"Opening hours"** unless you implement a real status. If you do make it dynamic, use the shop's local time and a public-holiday override, and display an explicit result such as **"Open now — closes 6 pm"** or **"Closed today — opens Monday 9 am"**. Never show "Open today?" without a yes/no.

### 2. High: Directions are not a clear journey

- The homepage address, "We are at 12 Mill Lane", is plain text with no link (`index.html:23`). The only prominent call to action is for prices (`index.html:22`); there is no "Find us" or "Get directions" action.
- The navigation and page heading say **"Contact and opening hours"** (`contact.html:16,20`), which hides the fact that directions live there. Only the prices-page link calls it "Opening hours and directions" (`prices.html:25`), so link names are inconsistent.
- The "Directions" section (`contact.html:23`) gives the address, a bus stop, and parking, but no map link, route guidance, or postcode. The missing map and postcode are launch dependencies, but the templates currently offer no place for them either.

**Fix:** Rename the nav item and page heading to **"Visit us"** or **"Contact, hours and directions"**. Link the homepage address to the directions section and add a "Find us" secondary button. At launch, add the full address with postcode and an external map/directions link. Include where cyclists can leave bikes and any access information (for example, step-free entrance). Prefer an outbound map link over an embedded map, since an embedded third-party map may conflict with the current "no cookies, no tracking" statement in `privacy.html:21`; update the privacy page if you embed one.

### 3. Medium: Hours and address are formatted as prose, not scannable information

The schedule and address are sentences on both the homepage (`index.html:23`) and contact page (`contact.html:22-23`). These are the facts visitors most often scan for, especially on a phone.

**Fix:** Present hours day by day, and put the address in an `<address>` block. Mark today's hours or status if you have day awareness. For example, use a small table or definition list for Monday–Friday, Saturday, and Sunday, followed by a short line for public holidays. This also makes the "Open today?" fix much easier.

### 4. Medium: The phone placeholder is structurally invalid

Every phone link displays `(555) 555-010142`, which has 12 digits. The `tel:` value is `tel:+1555555010142`, which is `+1` followed by 12 digits. A North American number should have 10 digits after `+1` (3-3-4), so both the display format and the dialling link are malformed. This occurs on `index.html:24`, `prices.html:23`, `contact.html:21`, and `imprint.html:21`.

**Fix:** When inserting the real number, use the correct format for its country and update both the visible text and the `tel:` href together. If the shop is in a European country using euros, use that country's format and drop `+1` and the US-style parentheses. Validate that clicking the link opens a dialler with the exact intended number.

### 5. Medium: Header lacks two standard navigation aids

- The site name is a `<strong>` element, not a link home (`index.html:11`; same in all page headers). Users expect the brand to return to the homepage.
- There is no "Skip to content" link before the repeated four-item navigation (`index.html:12-17`). Keyboard and screen-reader users must pass the same navigation on every page before reaching the content.

**Fix:** Make the site name a link to `index.html`. Add a skip link as the first focusable element, pointing to an `id` on `<main>`, and make it visible when focused. Keep the existing `aria-current="page"` behaviour, which is correctly implemented.

### 6. Medium: Turnaround promises are ambiguous and slightly inconsistent

The homepage says repairs take **"usually within two days"** (`index.html:20`), while `prices.html:22` says a full service is **"done within two days"** and other repairs are done "within one day". Meanwhile, the contact page's "one working day" refers only to email replies (`contact.html:21`). Visitors cannot tell whether repair times mean calendar days or working days, when the clock starts, or whether "within two days" is a promise or an estimate.

**Fix:** Use one formula everywhere, for example: **"Most repairs are ready within two working days of drop-off. We confirm the expected time when you bring the bike in."** State whether the "while you wait" flat-tyre service depends on arriving with enough time before closing.

### 7. Medium: Locale signals conflict

The site says **euros** and uses British spelling ("tyre"), uses the term **"Imprint"** in the footer, and gives a US-style **`+1` phone number with parentheses**. Because the contact details are placeholders, this is probably residue rather than a deliberate choice, but mixed signals make it harder for visitors to trust that this is a real, local shop.

**Fix:** Choose the target country and make it consistent across phone format, currency presentation (`€18` or `18 EUR`), spelling, time format, and address/country. Keep "Imprint" if it is legally required, but consider **"Legal notice (Imprint)"** for English-speaking visitors who do not know the term.

### 8. Low: Line length is wide on desktop

`style.css:2` caps the page at `60rem` with a base font size of 18px (`style.css:1`), which allows very long lines on large screens. Current paragraphs are short, so the impact is small. Consider a narrower text measure (roughly 40–45rem, or 65–75 characters) for paragraphs while keeping the header and footer aligned to the existing width.

### 9. Low: Semantics and visitor detail could be stronger

- Wrap the address in `<address>` and consider a list or table for hours; this improves scanning and assistive-technology navigation.
- On the contact page, the bus stop and parking details are genuinely useful (`contact.html:23`). Adding bike parking, step-free access, or the nearest main road would round out the directions for visitors arriving by bike, on foot, or with limited mobility.

## Launch checklist for placeholder data

These are not defects in the current copy, but they will block launch if missed:

- **Phone appears on four pages** (`index.html:24`, `prices.html:23`, `contact.html:21`, `imprint.html:21`). Replace it everywhere and fix the malformed pattern described in finding 4.
- **Email appears on four pages** (same four locations). The `.example` address is a valid placeholder, but the live `mailto:` links will bounce if published. Replace all instances together.
- **Address appears on three pages** (`index.html:23`, `contact.html:23`, `imprint.html:21`). Add the postcode and country. No postcode appears anywhere in the current files, not even as a placeholder, so add a proper slot for it in the contact and imprint templates.
- **Map/directions URL:** no map link or embed exists yet. Add it once the address is live, and revisit the privacy page if the map sets cookies.
- **Consistency pass:** after replacing data, re-check hours, turnaround times, and the email response promise across all pages.

## What already works well

- The homepage headline immediately states the service, town, and typical turnaround, and surfaces two common prices with a clear link to the full price list (`index.html:20-22`).
- The prices page is genuinely useful: it says prices include labour and tax, promises a call before work exceeds the quote, explains the walk-in process, gives payment timing and methods, and provides a route for unlisted repairs (`prices.html:21-24`).
- Core facts are consistent across pages: prices, opening hours, address, and turnaround details do not contradict each other.
- Trust signals are present: years in business and trained mechanics on `about.html:21`, a six-month repair guarantee on `about.html:22`, and an email response time on `contact.html:21`.
- The basics are well built: `lang="en"`, descriptive unique titles, landmarks, labelled navigation, `aria-current` on the active page, 18px body text with generous line height, roughly 8.4:1 link contrast on white, a visible focus outline, and nav/footer links with about 51px of vertical tap area (`style.css:1-7`).
- The site uses no images or scripts, so there are no missing alt texts or JS dependencies, and the privacy claim matches the current implementation.

## Recommended order of work

1. Replace the static "Open today?" heading with "Opening hours" or implement a reliable dynamic status.
2. Recast the contact page as "Visit us", link the homepage address to directions, and add a clear directions action.
3. Convert hours and address into scannable blocks.
4. Replace all placeholders, fix the phone format, add the postcode, and add the map link.
5. Add the skip link and make the site name link home.
6. Clarify working-day turnaround wording and resolve the locale inconsistencies.
