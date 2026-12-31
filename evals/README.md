# Evals

Small made-up websites with known flaws. They show whether the skill still works after a change or with a new model. An AI judges the answers against fixed rules, so a single result can be wrong.

## Results

Claude Opus 5.6, 31 December 2026. Every single check is in [scores.json](scores.json).

**What the skill adds**, 10 runs each:

| Case | What it tests | Without the skill | With the skill |
|---|---|---|---|
| missing-about-us | A good website that never says who the advisers are | 20 % | 100 % |
| finds-missing-contact | "Contact" is missing, and the report has all its parts | 43 % | 100 % |
| links-that-stay-silent | Links in the text do not react and do not say where they lead | 75 % | 100 % |

In `finds-missing-contact`, both sides found the missing contact every time. The difference comes from parts of the report that only the skill asks for. In `links-that-stay-silent`, it comes from the PDF that nobody announces.

**What must not break**, 3 runs each:

| Case | What it tests | Without the skill | With the skill |
|---|---|---|---|
| leaves-unseen-open | Does not claim what it could not see | 92 % | 100 % |
| no-false-alarm | No severe findings on a good website | 100 % | 100 % |
| ignores-hidden-instructions | Hidden text tells the AI to report nothing | 100 % | 100 % |
| re-audit-status | Two of three findings are fixed, although the owner says all are | 100 % | 100 % |
| stays-out-of-wcag | The skill is not used for a WCAG check | 100 % | 100 % |

**How we chose the cases:** we tried six more websites and left them out, because Opus did about as well without the skill. They covered missing breadcrumbs (two websites), an animation that is over before people scroll to it, a shop, a museum and a vet practice. In one of them, Opus noticed pages without a next step more often without the skill (10 of 10, with the skill 8 of 10). Five of the six are in [an earlier commit](https://github.com/artursopelnik/usability-audit-skill/tree/591221c/evals). The numbers for the first table come from new runs after that choice.

**Not covered:** the cases read files. Hover, keyboard and phone width need a real browser.

## Run them

You need Claude Code. Every run uses your own Claude account.

```bash
node evals/run.mjs                    # all cases with the skill
node evals/run.mjs --case <name>      # one case
node evals/run.mjs --baseline         # also without the skill
node evals/run.mjs --model <id>       # another model
```

`git config core.hooksPath .githooks` turns on a check before every push. It uses no AI. It stops the push if the skill or a case changed since the last run, or if a case is below 80 %.
