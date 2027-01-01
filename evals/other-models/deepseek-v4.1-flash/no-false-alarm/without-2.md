# Usability audit: Spoke and Chain Bike Repair

## Scope

I reviewed all six HTML pages and `style.css` in `site/`. This is a desk-based review of the markup and styles, not a rendered browser or assistive-technology test. I treated the address and contact details as pre-launch placeholders, except where an omission or format would cause a problem at launch. No files were changed.

## Overall verdict

The site has a clear, honest foundation. Prices, opening hours, address and contact details are easy to find, consistent across pages, and written in plain language. The main gaps are practical rather than cosmetic: the site does not actually answer “Open today?”, and the location information stops short of being actionable. Those are the two areas visitors care about when deciding whether to visit.

| Visitor question | Result | Summary |
|---|---|---|
| What does a repair cost? | **Strong** | Concrete prices, included labour and tax, turnaround times, payment methods and a promise to quote first. |
| When are you open? | **Needs work** | Hours are consistent, but “Open today?” is not answered and the schedule is buried in a paragraph. |
| Where are you and how do I get there? | **Needs work** | Address, bus and parking are present, but there is no postcode, map or directions link. |
| How do I reach you? | **Strong** | Phone and email are linked and repeated usefully; response expectation is clear. Placeholders must be replaced at launch. |

## What works well

- The homepage gives the essential facts immediately: location, examples of prices, opening hours and contact details (`site/index.html:20-24`).
- The prices page is transparent: labour and tax included, customers are called before a repair exceeds the quoted price, and unlisted repairs can be quoted in advance (`site/prices.html:21-24`).
- The no-appointment policy, payment methods and email response time answer practical questions before visitors have to ask.
- Opening hours and contact details do not contradict each other across pages.
- The accessibility basics are good: language is declared, each page has one clear `h1`, landmarks are used, links are underlined, the current page has `aria-current`, focus outlines are defined, text is 18px with strong contrast, and zoom is not disabled.
- Navigation and footer links have generous tap padding (`site/style.css:3`). All internal links and the stylesheet resolve correctly.
- The privacy statement is consistent with the files: there are no cookies, analytics or tracking scripts (`site/privacy.html:21`).

## Findings

### High priority

**1. “Open today?” asks a question the page never answers.**  
`site/index.html:23` places the heading “Open today?” above a static sentence covering the whole week. A visitor has to work out today’s weekday, compare it with the schedule and separately remember whether it is a public holiday. On a Sunday or holiday, the page still asks “Open today?” without giving a current answer.

This is the most important fix because opening hours are time-sensitive. Either rename the heading to “Opening hours” and present the schedule clearly, or make the block genuinely report “Open today until 6 pm” / “Closed today.” Only keep the “today” wording if the status handles local time and public holidays. Add a direct link to the full hours and directions from this block.

### Medium priority

**2. Location information is not yet actionable.**  
`site/contact.html:23` is headed “Directions,” but contains only the address, bus stop and parking. There is no map, route link, landmark or entrance detail. More importantly, there is no postcode anywhere on the site, including the homepage and imprint (`site/index.html:23`, `site/contact.html:23`, `site/imprint.html:21`). A first-time visitor cannot see where Mill Lane is in relation to them or launch navigation.

At launch, publish the complete postal address with postcode and add a “Get directions” link using the final address. Add a landmark or entrance cue, and repeat the directions link in the homepage location block. A plain external map link or static map keeps the no-tracking promise intact; embedding a live third-party map would require revisiting the privacy statement.

**3. The most important details are formatted as prose.**  
`site/contact.html:22` puts the entire week’s opening hours in one paragraph, and `site/contact.html:23` does the same for the journey. The homepage repeats the pattern at `site/index.html:23`. The facts are present, but there are no day labels, line breaks or visual grouping, so finding Saturday’s hours or the parking information means reading the paragraph.

Present opening hours as a short list or rows, such as Monday–Friday, Saturday, and Sunday/public holidays. Group directions under “Bus” and “Parking,” and use an `address` element for the address. Keep the homepage summary brief and link to the full details.

**4. Primary actions have weak prominence and small touch targets.**  
The main in-content route from the homepage to prices is an ordinary inline link inside body copy (`site/index.html:22`). The hours and address block ends without an onward link (`site/index.html:23`), and phone and email sit inside a “Questions?” sentence (`site/index.html:24`).

`site/style.css:3` gives navigation and footer links generous padding, but inline links receive none. The phone and email links are therefore only about one line high, roughly 29px, which is small for a finger tap. A `.button` style already exists in `site/style.css:8-9` but is unused.

Use the button style for “See all repairs and prices,” add an “Opening hours and directions” link immediately after the hours block, and give the call action its own clearly padded link or button. Keep email as the secondary action.

**5. Desktop lines are too long for comfortable reading.**  
`site/style.css:1-2` sets 18px text in a 60rem container with 1rem side padding. On a wide screen, paragraphs can run to roughly 100 characters per line. That makes short, practical facts read like dense prose and makes it harder to keep your place.

Cap prose at around 65 characters per line, for example with a maximum width near `65ch`, while leaving the header, footer and wider layout elements unrestricted. A narrower reading column would also make the price list and contact page feel easier to scan.

### Low priority

**6. Mobile navigation can wrap into several rows.**  
The four navigation links are padded inline blocks (`site/style.css:3`), and “Contact and opening hours” is a long label. At 320–375px wide, the navigation is likely to occupy two or three rows, pushing the heading and core information down on every page. It remains usable, but takes up valuable mobile space.

Test at 320px and with enlarged text. Shorten the visible labels to “Prices,” “About” and “Contact & hours” while keeping descriptive page titles, or use a compact menu. Do not reduce tap padding below roughly 44px to solve the problem.

**7. The business name is not a link home, and there is no skip link.**  
The site name is plain `<strong>` text (`site/index.html:11`), so clicking it does nothing, contrary to a common navigation convention. There is also no “Skip to main content” link, so keyboard and screen-reader users must pass the four navigation links on every page before reaching the content. The impact is modest with only four links, but both fixes are cheap. Make the business name a link to `index.html` and add a skip link that appears on focus.

**8. A strong trust signal is buried and vaguely worded.**  
The six-month free repair guarantee appears only on `site/about.html:22` and is not linked from the homepage or prices page, where reassurance matters most. “Something not right after a repair” could also be read as covering any later problem, not only one caused by the repair.

Add a one-line guarantee reminder and link near the pricing or “How it works” content. Clarify what is covered and any exclusions so the promise builds trust without creating unrealistic expectations.

**9. Turnaround wording leaves practical questions open.**  
“Within one day” and “within two days” (`site/prices.html:22`) do not say whether these are working days or when the clock starts. “Done while you wait” gives no expected wait. If accurate, say “usually ready within two working days of drop-off” and give a typical wait for a flat tyre. Make the homepage’s “usually within two days” (`site/index.html:20`) use the same convention.

**10. Search-result metadata is minimal.**  
Page titles are clear, but the pages have no meta descriptions and no `LocalBusiness` structured data. That limits how informative the site appears in search results and local search features. Add concise descriptions and structured data at launch using only the verified address, hours, phone and services.

## Placeholder and launch checks

- **Phone format:** The visible number `(555) 555-010142` contains 12 digits, and `tel:+1555555010142` encodes +1 followed by those 12 digits. A +1 E.164 number should contain 10 digits after the country code. Do not carry this placeholder format into launch. Agree the final local display format and a matching international `tel:` link, then update all four instances: homepage, prices, contact and imprint. The US-style placeholder also sits oddly beside euro prices and British spellings such as “tyre” and “labour”; make the final localization deliberate.
- **Email:** `hello@spokeandchain.example` uses the reserved `.example` domain, which is appropriate for a placeholder. It appears on the same four pages and must be replaced everywhere.
- **Address:** “12 Mill Lane, Millbrook” appears on the homepage, contact page and imprint, with no postcode. Replace it with the full verified address, including postcode, on all three pages. If this build is publicly reachable before launch, keep it private or clearly mark it as a preview; the placeholder address looks plausible enough that someone could try to visit it.
- **Privacy dependency:** Any embedded third-party map, analytics tool or contact-form service would change the current privacy position. If you add one, update `site/privacy.html` and handle consent as required. A plain map link or static map avoids that problem.
- **Final verification:** After replacing the data, test tap-to-call and email on iOS and Android, open the map link using the final address, and search all pages for leftover placeholder details.

## Recommended order of work

1. Fix “Open today?” by either providing a real, holiday-aware status or renaming the block and presenting the schedule clearly.
2. Add the complete address with postcode and an actionable directions link when the real location is confirmed.
3. Reformat hours, address and directions into scannable groups.
4. Strengthen the price, call and directions actions and cap desktop line length.
5. Replace every placeholder and test the site on a narrow phone screen and with a keyboard.

The first four items address the core visitor tasks directly; the remaining findings are polish and launch hygiene.
