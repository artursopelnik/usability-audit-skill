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
  First click, seven ISO principles, evidence for every finding.
</p>

<p align="center">
  Built by <a href="https://artursopelnik.de">Artur Sopelnik</a>, <a href="https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623">UXQB certified in usability and UX (CPUX-F)</a> since 2021.
</p>

<p align="center">
  <img src="docs/images/first-click.png" alt="Two phone menus of the same website. Before: a red box marks that Kontakt (contact) is missing. After: a yellow frame marks Kontakt as the last menu item." width="900">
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

## Use it

Ask in your own words:

> Do a usability audit of example.com. Visitors are mostly homeowners on their phones.

> Why does nobody use our contact form?

> Check the booking flow. Can someone finish it without guessing?

Your agent needs a way to open the page, such as a browser tool. With only code or a screenshot it still works, but more points stay open. The report comes in the language you write in.

## What you get

<p align="center">
  <img src="docs/images/finding.png" alt="A finding: Contact is missing from the menu, with place, observation, consequence, evidence, cause, principle and an estimated severity." width="900">
</p>

This is the gap from the top of the page, written up in the format of the skill. A full report has six parts:

1. Who comes and what they want, with assumptions marked as assumptions
2. The result per task: done, done with guessing, or not done
3. Findings by severity
4. The state of all seven principles
5. What works and should stay
6. What only a test with real users can answer

## How it works

**1. Context.** Two or three visitor groups: who, on which device, in which situation.

**2. Tasks.** What they want to get done, in their words. Getting in touch is always on the list.

**3. First click.** Only the labels in the menu and footer. Is the word there that this person looks for?

**4. Walkthrough.** The core is always the same. An add-on joins only if the page needs it.

| | When | Based on |
|---|---|---|
| **Core** | always | the seven interaction principles of ISO 9241-110 |
| **Forms and apps** | booking, account, longer forms | inspired by Shneiderman's golden rules |
| **Data** | dashboards, reports, calculators | inspired by Gerhardt-Powals |
| **Shop** | cart and checkout | our own questions |

**5. Findings.** Each one with place, consequence, evidence and cause. "User error" is never the cause.

Used to Nielsen? Each principle lists the matching heuristics, where there are any.

## Why not just a list of heuristics?

Nielsen's ten heuristics are good. But a list alone tells the agent what to think about, not how to work. If nothing asks for evidence, you easily get findings that sound right and that nobody can check.

One example is the [Nielsen Usability Heuristics](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) listing on MCP Market. It explains the ten heuristics with examples. It has no severity scale, no report format and no rule that a finding needs evidence. Its sample case claims 40% fewer support calls and names no source.

Others do much more. We read them on 25 December 2026:

| | This skill | [MCP Market listing](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) | [mastepanoski](https://github.com/mastepanoski/claude-skills/tree/main/skills/nielsen-heuristics-audit) | [glebis/humane](https://github.com/glebis/humane-agentic-design/tree/main/humane/skills/nielsen-heuristics) |
|---|---|---|---|---|
| Framework | ISO 9241-110, add-ons | Nielsen | Nielsen | Nielsen |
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
- Two runs can find different things, because an AI model does the looking.
- It is new and has been used on very few websites. There is no study behind it, and we do not promise more inquiries or sales.

## German

Die deutsche Fassung liegt unter [translations/de](translations/de/SKILL.md). Der englische Skill schreibt seinen Bericht auch auf Deutsch, wenn du ihn auf Deutsch fragst.

## Contributing

Issues and pull requests are welcome, above all real cases: a problem people ran into that the skill did not find. Please leave out personal data and only show websites you are allowed to show.

## Sources

The questions and examples are our own wording. They are based on:

- UXQB e.V., [CPUX-F Curriculum](https://www.uxqb.org/public/documents/CPUX-F_DE_Curriculum.pdf) (German), version 4.01
- ISO 9241-110 and ISO 9241-210
- Ben Shneiderman, [The Eight Golden Rules of Interface Design](https://www.cs.umd.edu/~ben/goldenrules.html)
- Jill Gerhardt-Powals, Cognitive engineering principles for enhancing human-computer performance, 1996
- Jakob Nielsen, [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), as a cross reference

The CPUX-F certificate is personal to the author. This skill is not offered, reviewed or endorsed by any of these organisations or people.

## License

[MIT](LICENSE). Made by [Artur Sopelnik](https://artursopelnik.de), who builds and maintains websites for small companies at [SoTec Solutions](https://sotec-solutions.com).
