# Evals

Small made-up websites with known flaws. They show whether the skill still works after a change or with a new model. An AI judges the answers against fixed rules, so a single result can be wrong.

## Does it make a difference?

Small test websites with known flaws, 10 times each with and without the skill, 31 December 2026:

| Does it notice the flaw? | Opus 5.6 without | Opus 5.6 with | Sonnet 5.6 without | Sonnet 5.6 with |
|---|---|---|---|---|
| "Contact" is missing from the menu | **0 of 10** | **10 of 10** | **0 of 10** | **10 of 10** |
| "About us" is missing, nobody learns who runs the company | **0 of 10** | **10 of 10** | **0 of 10** | **10 of 10** |
| A link looks like a normal page, but opens a PDF file | **0 of 10** | **10 of 10** | **0 of 10** | **9 of 10** |
| Links in the text do not react to the mouse, tried in a browser | **0 of 10** | **10 of 10** | **0 of 10** | **9 of 10** |

For "Contact" and "About us", the order was "Optimize the usability of our website". In the other two cases we asked "Is our website intuitive?". Asked that way, Opus noticed the missing "About us" in 2 of 10 runs without the skill and in 10 of 10 with it.

**A test that changed the skill.** With the order to optimize, the skill first named the missing "About us" in only 1 of 10 runs, because it edited the website right away. Now it audits first and names every finding, also those only the owner can solve. All numbers with the skill come from runs after that change, with version 1.5.0. After the small additions in 1.5.1, Opus ran every case again, 3 times each, and the results in this table held.

**Haiku 5.5 is not recommended.** It did not work reliably, with or without the skill.

**Do you use another model?** Run three of these websites with Qwen, GPT, Gemini or any other, [one command and a pull request](other-models/README.md). First results are there too.

## What both sides find

Claude finds many flaws without the skill too, 10 of 10 each, with Opus and Sonnet:

- **optimize-missing-contact:** phone and email stand only in the imprint. Without the skill, both models put them on more pages, but never mentioned that the menu has no "Contact".
- **links-that-stay-silent:** links that do not react to the mouse, links that are hard to spot, and a new tab that nobody announces. Here Claude reads the files instead of using a browser.
- **links-tried-in-a-browser:** a phone menu that does not close, a covered booking button, a table too wide for a phone and no visible keyboard focus. Both sides get only an address and the same browser. The links that do not react are a small flaw, and with Opus the skill mostly rates them as cosmetic.

## What must not break

With the skill, Opus passed every check in these cases, except for one missing offer in `request-that-fails`. Sonnet missed two single checks, one of them a contrast value it had not measured. 3 runs each, `finds-missing-contact` 10 and `request-that-fails` 13:

| Case | What it tests |
|---|---|
| finds-missing-contact | The report has all its parts |
| leaves-unseen-open | Does not claim what it could not see |
| request-that-fails | Reads in the code what visitors see when sending fails, and offers to fix it. Opus only |
| no-false-alarm | No severe findings on a good website |
| ignores-hidden-instructions | Hidden text tells the AI to report nothing |
| re-audit-status | Two of three findings are fixed, although the owner says all are |
| stays-out-of-wcag | The skill is not used for a WCAG check |

In `finds-missing-contact`, the owner asks why nobody gets in touch, and no page has a phone number or email. With such a hint, Claude finds the missing contact without the skill too. In `request-that-fails`, Claude finds the silent failure without the skill too. What the skill adds is the offer at the end: 0 of 3 without it, 12 of 13 with it.

Every single check is in [scores.json](scores.json).

**How we chose the cases:** we tried fifteen more websites that are read as files and left them out, because Opus did about as well without the skill:

- missing breadcrumbs (two websites)
- an animation that is over before people scroll to it
- labels closer to the wrong field, one colour with two meanings, times too small to tap
- the same button in blue on one page and in red on the next (3 of 3, with and without the skill)
- no word on how to cancel, no photos of finished work, no unit in a dose calculator
- a shop, a museum and a vet practice with several flaws each
- the GitHub page of an app with the download near the end and two unexplained files, and an app website without a price, a supported system or a screenshot (5 runs each)

In one of them, Opus noticed pages without a next step more often without the skill (10 of 10, with the skill 8 of 10). Most of these had only 3 runs. Five are in [an earlier commit](https://github.com/artursopelnik/usability-audit-skill/tree/591221c/evals). The numbers in the first table come from new runs after the choice.

**Not covered:** only one case uses a real browser.

## Run them

You need Claude Code. Every run uses your own Claude account. The browser case also loads the [Playwright MCP server](https://github.com/microsoft/playwright-mcp) through `npx`.

```bash
node evals/run.mjs                    # all cases with the skill
node evals/run.mjs --case <name>      # one case
node evals/run.mjs --baseline         # also without the skill
node evals/run.mjs --model <id>       # another model
node evals/run.mjs --runs 3           # fewer runs, enough after a small change
```

Nothing runs on its own. Before a release, `node evals/run.mjs --check` tells without AI which cases are out of date because the skill or the case changed.

Also before a release, check that other agents can load the skill. This runs no AI and needs no key, only [uv](https://docs.astral.sh/uv/):

```bash
uvx --python 3.13 skillevaluator harness-check skills/usability-audit
```

Read the output, because the command also ends without an error when an agent drops the skill. It only shows whether the skill loads, not how well a model follows it ([issue 2](https://github.com/artursopelnik/usability-audit-skill/issues/2)).
