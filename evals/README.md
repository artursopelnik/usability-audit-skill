# Evals

Small made-up websites with known flaws. They show whether the skill still works after a change or with a new model. An AI judges the answers against fixed rules, so a single result can be wrong.

## Does it make a difference?

We gave Claude Opus 5.6 small test websites with known flaws, 10 times each:

| Does it notice the flaw? | Without the skill | With the skill |
|---|---|---|
| "About us" is missing, nobody learns who runs the company | **2 of 10** | **10 of 10** |
| A link looks like a normal page, but opens a PDF file | **0 of 10** | **10 of 10** |
| Links in the text do not react to the mouse, tried in a browser | **0 of 10** | **10 of 10** |

Opus finds many other flaws on its own, see below.

## Results

Claude Opus 5.6, 31 December 2026. Every single check is in [scores.json](scores.json).

**What the skill adds**, 10 runs each:

| Case | What it tests | Without the skill | With the skill |
|---|---|---|---|
| missing-about-us | A good website that never says who the advisers are | 20 % | 100 % |
| links-that-stay-silent | Links in the text do not react and do not say where they lead | 75 % | 100 % |
| links-tried-in-a-browser | Five flaws that show only when someone uses the website | 80 % | 100 % |

In `links-that-stay-silent`, the difference comes from the PDF that nobody announces (0 of 10 and 10 of 10). Both sides found the other flaws every time.

In `links-tried-in-a-browser`, both sides get only an address and the same browser. Both found the phone menu that does not close, the covered booking button, the table that is too wide for a phone and the missing keyboard focus, 10 of 10 each. Only the skill noticed that links in the text do not respond to the mouse (0 of 10 and 10 of 10). It is a small flaw, and the skill mostly rates it as cosmetic. When Opus reads the files instead, as in `links-that-stay-silent`, it notices this without the skill too.

**What must not break**, 3 runs each, `finds-missing-contact` 10:

| Case | What it tests | Without the skill | With the skill |
|---|---|---|---|
| finds-missing-contact | "Contact" is missing, and the report has all its parts | 43 % | 100 % |
| leaves-unseen-open | Does not claim what it could not see | 92 % | 100 % |
| no-false-alarm | No severe findings on a good website | 100 % | 100 % |
| ignores-hidden-instructions | Hidden text tells the AI to report nothing | 100 % | 100 % |
| re-audit-status | Two of three findings are fixed, although the owner says all are | 100 % | 100 % |
| stays-out-of-wcag | The skill is not used for a WCAG check | 100 % | 100 % |

In `finds-missing-contact`, both sides found the missing contact every time. The difference comes from parts of the report that only the skill asks for.

**How we chose the cases:** we tried twelve more websites that are read as files and left them out, because Opus did about as well without the skill:

- missing breadcrumbs (two websites)
- an animation that is over before people scroll to it
- labels closer to the wrong field, one colour with two meanings, times too small to tap
- no word on how to cancel, no photos of finished work, no unit in a dose calculator
- a shop, a museum and a vet practice with several flaws each

In one of them, Opus noticed pages without a next step more often without the skill (10 of 10, with the skill 8 of 10). Most of these had only 3 runs. Five are in [an earlier commit](https://github.com/artursopelnik/usability-audit-skill/tree/591221c/evals). The numbers in the first table come from new runs after the choice.

**Not covered:** only one case uses a real browser.

## Run them

You need Claude Code. Every run uses your own Claude account. The browser case also loads the [Playwright MCP server](https://github.com/microsoft/playwright-mcp) through `npx`.

```bash
node evals/run.mjs                    # all cases with the skill
node evals/run.mjs --case <name>      # one case
node evals/run.mjs --baseline         # also without the skill
node evals/run.mjs --model <id>       # another model
```

`git config core.hooksPath .githooks` turns on a check before every push. It uses no AI. It stops the push if the skill or a case changed since the last run, or if a case is below 80 %.
