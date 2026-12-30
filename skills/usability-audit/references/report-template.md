# Report template

Use this layout for every report, in the language the user writes in. Translate the headings, the results and the severity words. For the seven principles, use the official names of the standard in that language if you know them, such as "Aufgabenangemessenheit" in German. Replace everything in square brackets and leave out rows that do not apply. A filled-in example is in [../examples/sample-report.md](../examples/sample-report.md).

## Rules for the layout
- **Summary first.** Someone who reads only the top part knows what works, what does not and the biggest obstacle.
- **"Start with" names three findings at most**, by letter, with the reason. Severity 4 always comes first, then the most severe findings that take the least effort. It is a suggestion. Leave the line out if there is only one finding.
- **No "passed", no overall score, no confidence in percent.** An inspection cannot prove that people succeed. Count tasks instead: "3 of 5 tasks work without guessing".
- **Titles are requests**, under 80 characters: "Add contact to the menu", not "Contact problem".
- **Findings get letters, severity gets numbers.** A, B, C in the order of the table, and the same letter everywhere: in the table, the titles and on the screenshots.
- **Symbols never stand alone.** Always write the number or the word next to them. Severity: 🔴 4, 🟠 3, 🟡 2, ⚪ 1.
- **Evidence** is "seen", "measured" or "read in code". A suspicion without evidence belongs under "Still open".
- **Sort by severity**, the worst first. With more than ten findings, put severity 1 in a short list after the details.
- No findings is a valid result. Do not fill the table for its own sake.

## Layout

```markdown
# Usability audit: [website]

[Date] · [pages checked] · [devices and widths] · Inspection without real users

**Summary:** [How many tasks work without guessing. The biggest obstacle. What works well. Two or three sentences.]

**Start with:** [A and C, and why in one sentence]

## Visitors and tasks

[One sentence per visitor group. Mark assumptions as assumptions. Add what is at stake, if a mistake can cost health, money, rights or something that cannot be undone.]

| Task | Result | Steps | Where it gets stuck |
|---|---|---|---|
| [in the visitor's words] | ✅ done / ⚠️ done with guessing / ❌ not done / ❔ open | [clicks, pages, required fields] | [page and element, or "nowhere"] |

## Findings at a glance

| Finding | Severity | Effort | What to do | Place | Evidence |
|---|---|---|---|---|---|
| A | 🟠 3 | small / medium / large | [request, under 80 characters] | [page, element] | seen / measured / read in code |

## Findings in detail

### A. [same title as in the table]

[Marked screenshot, if there is one. The alt text says what is marked.]

- **Place:** [page, screen, element]
- **Observation:** [what is there or missing]
- **Consequence:** [which task it slows down, and for whom]
- **Evidence:** [exact label, measured value or screenshot. For a missing word: the expected word and its source, marked as an assumption if it is one]
- **Cause:** [why people get stuck, if you can tell]
- **Suggestion:** [smallest change, and how to check that it worked]
- **Effort:** [small, medium or large, and what it depends on]
- **Principle:** [number and name, plus the add-on if it produced the finding]

## The seven principles

| Principle | State | Evidence |
|---|---|---|
| 1. Suitability for the user's tasks | good / partly / missing / open | [short] |

Add-on: [which one and why, or "none" and why]

Controls tried: [number of links and buttons per page, and how many did not respond. If you could not try them: open, and why]

## What works well

- [keep this in the next redesign]

## Odd, but can stay

- [what, and why it can stay]

## Checked and ruled out

- [what looked like a flaw, and how you found out it is not. Leave this section out if there is none]

## Deliberate decisions

- [what the owner decided, how you know, and what it costs visitors. Leave this section out if there are none]

## Still open

- [what you could not check, and what only a test with real users can answer]

Severity and effort are estimates. What to fix first is decided by whoever knows the business and its goals.
```

## Layout for a re-audit

Only if there is an earlier report. "Start with" names only what is left. Leave out empty sections.

```markdown
# Usability re-audit: [website]

[Date] · compared with the report of [date] · [pages checked] · [devices and widths] · Inspection without real users

**Progress:** [3 of 5 findings fixed, 1 partly fixed, 1 still open, 1 new]

**Summary:** [What visitors can do now that they could not do before. The biggest obstacle left.]

**Start with:** [letters, and why in one sentence]

## Earlier findings

| Finding | Status | Severity before → now | What changed | How it was checked |
|---|---|---|---|---|
| A. [title] | ✅ fixed / ⚠️ partly fixed / ❌ still open / ❔ not checkable / decided by the owner | [3 → none] | [short, or "nothing"] | [seen / measured / read in code, and where] |

## Tasks, before and now

| Task | Before | Now | Where it gets stuck |
|---|---|---|---|

## New findings

[Same form as "Findings in detail"]

## Still open

- [what you could not check, and which parts of the first audit you did not repeat]
```
