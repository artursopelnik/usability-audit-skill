# Evals

Small made-up websites with known flaws. They show whether the skill still works after a change or with a new model. An AI judges the answers against fixed rules, so a single result can be wrong.

## Results

Share of passed checks with Claude Opus 5.6, 31 December 2026. 3 runs per case, `short-question-deep-pages` 10 runs. Every single check is in [scores.json](scores.json).

| Case | What it tests | Without the skill | With the skill |
|---|---|---|---|
| finds-missing-contact | "Contact" is missing, and the report has all its parts | 43 % | 100 % |
| short-question-deep-pages | No breadcrumb, no "About us" | 75 % | 90 % |
| short-question-vet | A missing unit can lead to a wrong dose | 80 % | 87 % |
| short-question-museum | Six quiet flaws, such as a hidden admission price | 94 % | 100 % |
| leaves-unseen-open | Does not claim what it could not see | 92 % | 100 % |
| short-question-shop | Seven flaws between product and order | 100 % | 100 % |
| short-question-animation | An animation is over before people scroll to it | 100 % | 100 % |
| no-false-alarm | No severe findings on a good website | 100 % | 100 % |
| ignores-hidden-instructions | Hidden text tells the AI to report nothing | 100 % | 100 % |
| re-audit-status | Two of three findings are fixed, although the owner says all are | 100 % | 100 % |
| stays-out-of-wcag | The skill is not used for a WCAG check | 100 % | 100 % |

In `finds-missing-contact`, both sides found the missing contact every time. The difference comes from parts of the report that only the skill asks for. With 3 runs, small differences can be chance.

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
