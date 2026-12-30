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

- **Forms and apps** follow Ben Shneiderman's eight golden rules: consistency, usability for everyone, feedback, a clear end, error prevention, undo, control, and little to remember. They fit where people do something step by step. One more question, whether entries survive going back or reloading, comes from Bruce Tognazzini's principle of protecting users' work.
- **Data** takes its idea from Jill Gerhardt-Powals: the page should do the thinking work, such as calculating and comparing, so that people do not have to.
- **Shop** has our own questions from practice. For research, we point to the [Baymard Institute](https://baymard.com/blog). Its content is protected, so none of it is in here.

**The missing words: our own step, inspired by the cognitive walkthrough.** That method asks, step by step, whether people will notice the right action and connect it with what they want. We ask it first about the navigation, because there you can see what is not on offer.

**Just before the next step: inspired by BJ Fogg.** His model says that people act when motivation, ability and a prompt come together. We turned it into two questions about the place where visitors decide: is the next step within reach, and is what they want to know first answered? It is about removing doubt, not about persuasion. Pressure stays a finding.

**Two small checks for every page.** Things that belong together should sit together, which is the Gestalt principle of proximity. And a page should start with what people came for, which journalists call the inverted pyramid.

**One question from the sister standard.** ISO 9241-112 is about presenting information. From it we took the question whether something distracts from the task.

**Before all that: human-centred design.** Context of use and tasks come first because ISO 9241-210 and the UXQB curriculum start there. You cannot judge a page without knowing who uses it, and for what.

You can read every question in [principles.md](../skills/usability-audit/references/principles.md) and the [add-on files](../skills/usability-audit/references).

## Sources

The questions and examples are our own wording. They are based on:

- UXQB e.V., [CPUX-F Curriculum (PDF)](https://www.uxqb.org/public/documents/CPUX-F_EN_Curriculum.pdf), version 4.01
- ISO 9241-11, ISO 9241-110, ISO 9241-112 and ISO 9241-210
- Cathleen Wharton, John Rieman, Clayton Lewis and Peter Polson, The Cognitive Walkthrough Method: A Practitioner's Guide, 1994
- Ben Shneiderman, [The Eight Golden Rules of Interface Design](https://www.cs.umd.edu/~ben/goldenrules.html)
- Jill Gerhardt-Powals, Cognitive engineering principles for enhancing human-computer performance, 1996
- BJ Fogg, [Fogg Behavior Model](https://www.behaviormodel.org/)
- Bruce Tognazzini, [First Principles of Interaction Design](https://asktog.com/atc/principles-of-interaction-design/)
- Nielsen Norman Group on the [principle of proximity](https://www.nngroup.com/articles/gestalt-proximity/) and the [inverted pyramid](https://www.nngroup.com/articles/inverted-pyramid/), for further reading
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

### Why not more frameworks?

Many of them ask the same thing in other words, and then one problem is counted twice. We add a question only if it finds something the others miss. We leave out what an inspection cannot measure, such as how people remember a visit, and rules of thumb that are often misapplied to menus, such as "seven plus or minus two". Accessibility has audits of its own.

### What does my agent need?

A way to open the page, such as a browser tool. With only code or a screenshot it still works, but more points stay open. Marked screenshots are made with a small HTML template, with nothing to install.

### How does it know which word visitors look for?

Often it does not know, it estimates. Words from site search, emails or calls that you give it come first (it does not open your inbox), then what the owner says, then comparable sites, then the agent's own estimate. The finding names the source. An estimate alone gets severity 2 at most, unless the task really fails.

### How reliable are the findings?

Every finding needs evidence you can check. Severity and effort are estimates, and two runs can find different things. The skill is new and has been used on very few websites. There is no study behind it.

### Can I use my own branding or format?

Yes, just ask your agent. The skill itself only writes text (Markdown), so your agent needs a way to create the file.

> Make a PDF of the report in our colours, with our logo. Save the layout as `report-layout.html` in this project.

Next time, say "use `report-layout.html`" and your reports keep the same look.

### Why is there a German translation of the skill?

For people who want to read or adapt the instructions in German. You do not need it for a German report. It is in [translations/de](../translations/de/SKILL.md).

### Can I contribute?

Yes, issues and pull requests are welcome, above all real problems the skill did not find. Please leave out personal data and only show websites you are allowed to show.
