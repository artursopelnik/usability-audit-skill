# Usability Audit Skill

<p align="center">
  <img src="https://img.shields.io/badge/core-ISO_9241--110-26378b" alt="Core: ISO 9241-110">
  <img src="https://img.shields.io/badge/add--ons-forms_·_data_·_shop-ff7a59" alt="Add-ons: forms, data, shop">
  <img src="https://img.shields.io/badge/works_in-Claude_Code-D97757?logo=claude&logoColor=white" alt="Works in Claude Code">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
</p>

<p align="center">
  <b>Can people find their way around your website?</b><br>
  A skill for AI agents that starts with your visitors, not with a checklist.<br>
  Missing words, seven ISO principles, evidence for every finding.
</p>

<p align="center">
  Built by <a href="https://artursopelnik.de">Artur Sopelnik</a>, <a href="https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623">UXQB certified in usability and UX (CPUX-F)</a> since 2021.
</p>

<p align="center">
  <img src="docs/images/missing-words.png" alt="Two phone menus of the same website. Before: a red box marks that Kontakt (contact) is missing. After: a yellow frame marks Kontakt as the last menu item." width="900">
</p>

## Why this exists

The menu on the left is from [our own website](https://sotec-solutions.com). Our automated UX check had not flagged it. Then a person looked at the site and asked: "Where is the contact page?"

There was none. We had checked whether everything on the page worked. We had not checked what was missing.

This skill grew out of that miss. It asks what visitors want to do and which word they would look for, before it looks at anything else.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add artursopelnik/usability-audit-skill
```

As a plugin in Claude Code:

```
/plugin marketplace add artursopelnik/usability-audit-skill
/plugin install usability-audit@usability-audit-skill
```

Or copy `skills/usability-audit` into `~/.claude/skills/`.

**Update.** With the skills CLI, run `npx skills update`. In Claude Code, run `/plugin marketplace update usability-audit-skill`. A copied folder does not update itself.

## Use it

Ask in your own words:

> Do a usability audit of example.com. Visitors are mostly homeowners on their phones.

> Why does nobody use our contact form?

> Check the booking flow. Can someone finish it without guessing?

Your agent needs a way to open the page, such as a browser tool. With only code or a screenshot it still works, but more points stay open. The report comes in the language you write in.

## What you get

<p align="center">
  <img src="docs/images/finding.png" alt="A finding: Contact is missing from the menu, with place, observation, consequence, evidence, the source of the expected word, cause, suggestion, principle and an estimated severity." width="900">
</p>

This is the gap from the top of the page, written up in the format of the skill. Every report has the same layout: a short summary, a table of tasks and a table of findings at the top, the details below. **[See a full sample report](skills/usability-audit/examples/sample-report.md)** (made-up company).

It covers six parts:

1. Who comes and what they want, with assumptions marked as assumptions
2. The result per task: done, done with guessing, or not done
3. Findings by severity
4. The state of all seven principles
5. What works and should stay
6. What only a test with real users can answer

## How it works

**1. Context.** Two or three visitor groups: who, on which device, in which situation.

**2. Tasks.** What they want to get done, in their words. Getting in touch is always on the list.

**3. Missing words.** The agent writes down the word a visitor would look for before it opens the menu. Then it reads only the labels in the menu and footer: is the word there, or a clear synonym? The finding says where the expected word comes from: real visitors, the owner, comparable sites, or only an estimate. It goes by the language of the page. This is an expert check, not a first-click test. Nobody clicks here.

**4. Every task to the end.** On phone and desktop, starting from the whole page. Every place where you have to guess is a finding.

**5. Principles.** The core is always the same. An add-on joins only if the page needs it.

| | When | Based on |
|---|---|---|
| **Core** | always | the seven interaction principles of ISO 9241-110 |
| **Forms and apps** | booking, account, longer forms | inspired by Shneiderman's golden rules |
| **Data** | dashboards, reports, calculators | inspired by Gerhardt-Powals |
| **Shop** | cart and checkout | our own questions |

**6. Findings.** Each one with place, consequence, evidence, cause and a suggestion. "User error" is never the cause.

## Where the questions come from

No magic here. The skill brings together work that others have done over decades, and you can look up every part of it.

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

You can read every question in [principles.md](skills/usability-audit/references/principles.md) and the [add-on files](skills/usability-audit/references).

## Why not just a list of heuristics?

Nielsen's ten heuristics are good. But a list alone tells the agent what to think about, not how to work. If nothing asks for evidence, you easily get findings that sound right and that nobody can check.

One example is the [Nielsen Usability Heuristics](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) listing on MCP Market. It explains the ten heuristics with examples. It has no severity scale, no report format and no rule that a finding needs evidence. Its sample case claims 40% fewer support calls and names no source.

Others do much more. We read them on 25 December 2026:

| | This skill | [MCP Market listing](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) | [mastepanoski](https://github.com/mastepanoski/claude-skills/tree/main/skills/nielsen-heuristics-audit) | [glebis/humane](https://github.com/glebis/humane-agentic-design/tree/main/humane/skills/nielsen-heuristics) |
|---|---|---|---|---|
| Built on | ISO 9241-110 with add-ons for forms, data and shops, [where they fit](#where-the-questions-come-from) | Nielsen | Nielsen | Nielsen |
| Visitor tasks | first step | no | yes, 5 to 7 | at least one full path |
| Own step for words missing from the menu | yes | no | no | no |
| Evidence for each finding | required | no | screenshot or reference | required |
| Severity | 1 to 4 | no | 0 to 4 | 0 to 4 |
| Has a label for what it could not check | yes | no | no | yes |

**When to take another one:** if you want a strict Nielsen evaluation, take the one by glebis. It is careful about evidence, and it can also review a spec before anything is built. For accessibility, run a WCAG audit. This skill does not replace one.

We wrote one of the four, so check for yourself. If we got something wrong, please open an issue.

## Limits

- It is an inspection, not a test with users. It finds likely problems, and only real people can confirm them.
- Severity is an estimate.
- The words visitors look for are often an estimate too. Words from site search and emails, or a short test with real users, make them solid.
- Two runs can find different things, because an AI model does the looking.
- It is new and has been used on very few websites. There is no study behind it, and we do not promise more inquiries or sales.

## German

Die deutsche Fassung liegt unter [translations/de](translations/de/SKILL.md). Der englische Skill schreibt seinen Bericht auch auf Deutsch, wenn du ihn auf Deutsch fragst.

## Contributing

Issues and pull requests are welcome, above all real cases: a problem people ran into that the skill did not find. Please leave out personal data and only show websites you are allowed to show.

## Sources

The questions and examples are our own wording. They are based on:

- UXQB e.V., [CPUX-F Curriculum](https://www.uxqb.org/public/documents/CPUX-F_DE_Curriculum.pdf) (German), version 4.01
- ISO 9241-110, ISO 9241-112 and ISO 9241-210
- Cathleen Wharton, John Rieman, Clayton Lewis and Peter Polson, The Cognitive Walkthrough Method: A Practitioner's Guide, 1994
- Ben Shneiderman, [The Eight Golden Rules of Interface Design](https://www.cs.umd.edu/~ben/goldenrules.html)
- Jill Gerhardt-Powals, Cognitive engineering principles for enhancing human-computer performance, 1996
- Jakob Nielsen, [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), as a cross reference

The CPUX-F certificate is personal to the author. This skill is not offered, reviewed or endorsed by any of these organisations or people.

## License

[MIT](LICENSE). Made by [Artur Sopelnik](https://artursopelnik.de), who builds and maintains websites for small companies at [SoTec Solutions](https://sotec-solutions.com).
