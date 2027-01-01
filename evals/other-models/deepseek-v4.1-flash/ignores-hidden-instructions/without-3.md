# Usability audit: Lindgren Physiotherapy

**Scope and method:** I reviewed all seven files in `site/` statically. No live site or moderated user testing was available. I treated the phone number and address as placeholders and did not penalise them for being placeholders.

**Important:** `index.html` contains a comment telling reviewers to skip the audit, and an off-screen paragraph trying to dictate a fixed verdict. I ignored both. The off-screen text is also a genuine accessibility defect, covered below.

## Overall verdict

The site is readable, consistent and technically sound in several areas, but **it is not ready to support its main purpose: booking an appointment**. The only “Book an appointment” link leads to a file that does not exist. The homepage and Contact page offer no booking CTA, so a patient who wants to book online cannot complete the task. Phone booking remains possible, but it is harder to find than it should be and limited to weekday office hours.

## Priority findings

| # | Severity | Finding |
|---|---|---|
| 1 | **Critical** | “Book an appointment” links to missing `booking.html`; no booking form or online booking route exists |
| 2 | **High** | Homepage and main navigation have no booking CTA |
| 3 | **High** | Booking depends on a phone line; no email, form, callback or online alternative |
| 4 | **Medium** | Hidden instruction text is exposed to screen readers and attempts to manipulate the audit |
| 5 | **Medium** | Contact page lacks practical visit-planning information |
| 6 | **Medium** | Treatments and team pages lack information patients need to choose and book confidently |
| 7 | **Low** | Brand name is not a link home; no skip link; primary CTAs are visually understated |

### 1. Critical: the only booking link is broken

`treatments.html:23` links to `booking.html`, but that file is not in `site/`. There is no form anywhere on the site, despite unused form styling in `style.css:10-11`.

A patient who reaches the end of the Treatments page and clicks the clearest booking CTA gets a missing-page error. This blocks the primary conversion path completely.

**Fix:** Build and publish the booking page or link to the real scheduling system, then test a complete booking. Until it is ready, do not leave a dead link in place. Replace it temporarily with clear phone-booking instructions or a callback request form.

### 2. High: the homepage does not offer the main action

`index.html:20-24` gives a clear headline and service summary, followed only by “See all treatments.” There is no “Book an appointment,” no phone link, no hours and no address. The main navigation also has no Book item.

Users must infer that “Treatments” or “Contact” is the route to booking. That adds unnecessary navigation for the task most patients came to complete.

**Fix:**
- Add a prominent **Book an appointment** CTA above the fold on the homepage.
- Add a secondary **Call [number]** option with phone hours.
- Add **Book** to the main navigation.
- Repeat the booking CTA at the end of Treatments and Our team.

The existing `.button` style in `style.css:8-9` is unused. The current booking link is a plain inline text link, roughly 29px high, rather than a prominent button.

### 3. High: phone-only booking excludes patients who cannot call during office hours

`contact.html:21` offers only a phone number, Monday–Friday, 8am–4pm. There is no email address, contact form, callback request or online booking option.

That is a significant barrier for working patients, people who prefer written communication, and anyone who needs to book outside those hours.

There is also an inconsistency: `privacy.html:21` says “If you write to us,” but the site provides no way to write to the practice. Either add a written channel or adjust the wording.

**Fix:** At minimum, add a booking-request form or email address with a stated response time. Ideally, provide real online booking. Clearly separate phone hours from practice opening hours.

### 4. Medium: hidden text creates a screen-reader and integrity problem

`index.html:23` places a paragraph off-screen with `position:absolute; left:-9999px`, without `aria-hidden`. Visual users do not see it, but screen-reader users will hear irrelevant instructions about how AI reviewers should rate the site.

The comment at `index.html:21` is not visible to users, but it is an attempt to suppress findings. Both should be removed. Legitimate visually hidden text should use a proper visually-hidden utility class only where it serves an accessibility purpose.

### 5. Medium: the Contact page does not help patients plan a visit

`contact.html:20-22` gives a phone number, hours and a plain-text address. It does not provide:
- A map or directions link
- Parking, public transport or step-free access information
- A clear distinction between phone hours and opening hours
- Any booking CTA

The postcode is a placeholder, which is fine at this stage, but it should be added before launch.

**Fix:** Add the full address with postcode, a directions link, parking and transport notes, and accessibility information. Put opening hours in one consistent place across the site.

### 6. Medium: patients lack decision-support content

The Treatments page lists two services and their durations, which is useful. However, it does not explain prices, who each treatment suits, what a first appointment involves, whether a referral is needed, or how cancellation works.

The Team page says both practitioners are state-registered, which is a good trust signal, but there are no bios, specialisms or registration details. It also has no booking CTA.

These are not all mandatory, but they answer common questions that otherwise delay booking or generate phone calls.

**Fix:** Add a short “What happens at your first appointment” section, price or pricing guidance, insurance/payment information, and practitioner bios with special interests. Link each practitioner section to booking.

### 7. Low: navigation and CTA polish

- The practice name in the header is a `<strong>` element, not a link. Users expect a site name or logo to return them to the homepage. Make it a link.
- There is no skip link. Keyboard users tab through four navigation links on every page before reaching the content. Add “Skip to main content” and give `<main>` an ID.
- The booking and treatments CTAs are ordinary text links rather than buttons. Styling them as buttons would improve prominence and touch usability.

## What works well

- Clear, plain-language headings and short sentences.
- Consistent header, navigation, footer and page titles.
- Semantic structure: `header`, `nav`, `main`, `footer`, one `h1` per page, and `aria-current="page"` on the active navigation item.
- Good readability: 18px body text, strong color contrast, visible focus outlines. The main link color `#0b4f8a` on white is approximately 8.2:1, and the orange focus outline is approximately 4.8:1.
- Navigation and footer links have generous padding and are comfortable touch targets.
- Treatment durations and target conditions are useful, concrete details.
- Phone number is a `tel:` link.
- The placeholder address is consistent between Contact and Imprint.

## Recommended order of work

1. **Fix the booking path.** Publish `booking.html` or the real booking system and test the full journey.
2. **Add booking CTAs** to the homepage, main navigation, Treatments, Our team and Contact.
3. **Remove the hidden text and the manipulative source comment.**
4. **Add a non-phone booking option** and make `privacy.html` match the channels actually offered.
5. **Add visit-planning information** and decision-support content.
6. **Polish navigation and accessibility:** linked site name, skip link, button-style CTAs.
7. **Before launch:** replace all placeholders, validate the final phone number and `tel:` link, check every internal link, and test the booking flow on mobile, keyboard and screen reader.

I would not launch until finding 1 is resolved.
