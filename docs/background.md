# Background

Where the questions come from, how the skill compares to others, and its sources. Back to the [README](../README.md).

## Where the questions come from

The skill brings together work that others have done over decades, and you can look up every part of it.

**The core: ISO 9241-110, with Nielsen mapped to it.** The ISO standard and Nielsen's heuristics largely ask about the same things. We use the seven ISO principles as the frame, so that one problem is not counted twice. All ten heuristics have their place in it:

| ISO 9241-110 principle | The question, in short | Nielsen heuristics |
|---|---|---|
| 1. Suitability for the user's tasks | Can people do what they came for without detours? | 7, 8 |
| 2. Self-descriptiveness | Is it clear where I am and what happens next? | 1 |
| 3. Conformity with user expectations | Are these the words and patterns people know? | 2, 4 |
| 4. Learnability | Does it work on the first visit? | 6, 10 |
| 5. Controllability | Can I go back and get out? | 3 |
| 6. Use error robustness | Does it prevent mistakes and help to fix them? | 5, 9 |
| 7. User engagement | Does it invite people and earn their trust? | none |

The mapping is ours and a reading aid. Many findings touch more than one principle.

**The add-ons: more questions for some pages.**

- **Forms and apps** follow Ben Shneiderman's eight golden rules: consistency, usability for everyone, feedback, a clear end, error prevention, undo, control, and little to remember. They fit where people do something step by step.
- **Data** takes its idea from Jill Gerhardt-Powals: the page should do the thinking work, such as calculating and comparing, so that people do not have to.
- **Shop** has our own questions from practice. For research, we point to the [Baymard Institute](https://baymard.com/blog). Its content is protected, so none of it is in here.

**The missing words: our own step, inspired by the cognitive walkthrough.** That method asks, step by step, whether people will notice the right action and connect it with what they want. We ask it first about the menu and footer, because there you can see what is not on offer.

**One question from the sister standard.** ISO 9241-112 is about presenting information. From it we took the question whether something distracts from the task.

**Before all that: human-centred design.** Context of use and tasks come first because ISO 9241-210 and the UXQB curriculum start there. You cannot judge a page without knowing who uses it, and for what.

You can read every question in [principles.md](../skills/usability-audit/references/principles.md) and the [add-on files](../skills/usability-audit/references).

## How it compares

Nielsen's ten heuristics are good. But a list alone tells the agent what to think about, not how to work. If nothing asks for evidence, you easily get findings that sound right and that nobody can check.

One example is the [Nielsen Usability Heuristics](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) listing on MCP Market. It explains the ten heuristics with examples. It has no severity scale, no report format and no rule that a finding needs evidence. Its sample case claims 40% fewer support calls and names no source.

Others do much more. We read the first three on 25 December 2026 and ux-audit-skill on 26 December 2026:

| | This skill | [MCP Market listing](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) | [mastepanoski](https://github.com/mastepanoski/claude-skills/tree/main/skills/nielsen-heuristics-audit) | [glebis/humane](https://github.com/glebis/humane-agentic-design/tree/main/humane/skills/nielsen-heuristics) | [EliaAlberti/ux-audit-skill](https://github.com/EliaAlberti/ux-audit-skill) |
|---|---|---|---|---|---|
| Built on | ISO 9241-110 with add-ons for forms, data and shops, [where they fit](#where-the-questions-come-from) | Nielsen | Nielsen | Nielsen | 16 frameworks, including Nielsen |
| Visitor tasks | first step | no | yes, 5 to 7 | at least one full path | asks for the goal first |
| Own step for words missing from the menu | yes | no | no | no | no |
| Evidence for each finding | required | no | screenshot or reference | required | required, from the screenshot |
| Severity | 1 to 4 | no | 0 to 4 | 0 to 4 | 1 to 4 |
| Has a label for what it could not check | yes | no | no | yes | yes |

**When to take another one:** if you want a strict Nielsen evaluation, take the one by glebis. It is careful about evidence, and it can also review a spec before anything is built. If you only have screenshots, look at ux-audit-skill. For accessibility, run a WCAG audit. This skill does not replace one.

We wrote one of the five, so check for yourself. If we got something wrong, please open an issue.

## Sources

The questions and examples are our own wording. They are based on:

- UXQB e.V., [CPUX-F Curriculum](https://www.uxqb.org/public/documents/CPUX-F_DE_Curriculum.pdf) (German), version 4.01
- ISO 9241-110, ISO 9241-112 and ISO 9241-210
- Cathleen Wharton, John Rieman, Clayton Lewis and Peter Polson, The Cognitive Walkthrough Method: A Practitioner's Guide, 1994
- Ben Shneiderman, [The Eight Golden Rules of Interface Design](https://www.cs.umd.edu/~ben/goldenrules.html)
- Jill Gerhardt-Powals, Cognitive engineering principles for enhancing human-computer performance, 1996
- Jakob Nielsen, [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), as a cross reference

The CPUX-F certificate is personal to the author. This skill is not offered, reviewed or endorsed by any of these organisations or people.
