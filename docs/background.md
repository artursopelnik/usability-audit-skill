# Background

Where the questions come from, and all sources. Back to the [README](../README.md).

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

**The missing words: our own step, inspired by the cognitive walkthrough.** That method asks, step by step, whether people will notice the right action and connect it with what they want. We ask it first about the navigation, because there you can see what is not on offer.

**One question from the sister standard.** ISO 9241-112 is about presenting information. From it we took the question whether something distracts from the task.

**Before all that: human-centred design.** Context of use and tasks come first because ISO 9241-210 and the UXQB curriculum start there. You cannot judge a page without knowing who uses it, and for what.

You can read every question in [principles.md](../skills/usability-audit/references/principles.md) and the [add-on files](../skills/usability-audit/references).

## Sources

The questions and examples are our own wording. They are based on:

- UXQB e.V., [CPUX-F Curriculum](https://www.uxqb.org/public/documents/CPUX-F_DE_Curriculum.pdf) (German), version 4.01
- ISO 9241-11, ISO 9241-110, ISO 9241-112 and ISO 9241-210
- Cathleen Wharton, John Rieman, Clayton Lewis and Peter Polson, The Cognitive Walkthrough Method: A Practitioner's Guide, 1994
- Ben Shneiderman, [The Eight Golden Rules of Interface Design](https://www.cs.umd.edu/~ben/goldenrules.html)
- Jill Gerhardt-Powals, Cognitive engineering principles for enhancing human-computer performance, 1996
- Jakob Nielsen, [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), as a cross reference

The CPUX-F certificate is personal to the author. This skill is not offered, reviewed or endorsed by any of these organisations or people.

## Why not just a list of heuristics?

A list tells the agent what to think about, not how to work. Without a rule for evidence, you get findings that sound right and that nobody can check.

| | This skill | [MCP Market listing](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) | [mastepanoski](https://github.com/mastepanoski/claude-skills/tree/main/skills/nielsen-heuristics-audit) | [glebis](https://github.com/glebis/humane-agentic-design/tree/main/humane/skills/nielsen-heuristics) | [EliaAlberti](https://github.com/EliaAlberti/ux-audit-skill) |
|---|---|---|---|---|---|
| Built on | ISO 9241-110, add-ons | Nielsen | Nielsen | Nielsen | 16 frameworks |
| Checks what visitors want to get done | yes | no | yes | yes | yes |
| **Looks for missing words** | **yes, own step** | no | no | no | no |
| Evidence per finding | required | no | screenshot or reference | required | required |
| Severity | 1 to 4 | no | 0 to 4 | 0 to 4 | 1 to 4 |
| Says what it could not check | yes | no | no | yes | yes |

<sub>Read on 25 and 26 December 2026. We wrote one of the five, so check for yourself.</sub>

## Questions

### How do I update it?

Run `npx skills update` or `/plugin marketplace update usability-audit-skill`.

### What does my agent need?

A way to open the page, such as a browser tool. With only code or a screenshot it still works, but more points stay open. Marked screenshots are made with a small HTML template, with nothing to install.

### How does it know which word visitors look for?

Often it does not know, it estimates. Words from site search, emails or calls that you give it come first (it does not open your inbox), then what the owner says, then comparable sites, then the agent's own estimate. The finding names the source. An estimate alone gets severity 2 at most, unless the task really fails.

### How reliable are the findings?

Every finding needs evidence you can check. Severity and effort are estimates, and two runs can find different things. The skill is new and has been used on very few websites. There is no study behind it.

### Can I use my own branding or format?

Yes. The report is plain Markdown, so there is nothing to hook into. Pick what suits you:

- **Ask for it:** "Give me the report as a PDF in our colours, the logo is in `logo.svg`." Your agent needs a tool that can create the file.
- **Bring your own template:** copy the [report template](../skills/usability-audit/references/report-template.md), change it, and tell your agent to use your copy. An update would overwrite changes to the original.
- **Convert it yourself:** save the Markdown and turn it into a PDF, a Word file or tickets with your own script.

Whatever the format, please keep the evidence and the note that it was not a test with real users.

### Can I contribute?

Yes, issues and pull requests are welcome, above all real problems the skill did not find. Please leave out personal data and only show websites you are allowed to show.
