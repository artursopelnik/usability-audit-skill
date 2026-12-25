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

The menu on the left is from [our own website](https://sotec-solutions.com). Our automated UX check said nothing. Then a person asked: "Where is the contact page?" We had checked what was there, not what was missing. So this skill first asks what visitors want and which word they would look for.

## Install

```bash
npx skills add artursopelnik/usability-audit-skill
```

Or as a plugin in Claude Code:

```
/plugin marketplace add artursopelnik/usability-audit-skill
/plugin install usability-audit@usability-audit-skill
```

To update, run `npx skills update` or `/plugin marketplace update usability-audit-skill`.

## Use it

> Do a usability audit of example.com. Visitors are mostly homeowners on their phones.

> Why does nobody use our contact form?

Your agent needs a way to open the page, such as a browser tool. With only code or a screenshot, more points stay open. The report comes in the language you write in.

## What you get

<p align="center">
  <img src="docs/images/marked.png" alt="Two marked screenshots of a made-up plumber website. Mark 1 is on an emergency number that cannot be tapped. Mark 2 is a dashed box with the missing word Contact in the menu." width="720">
</p>

- **Summary first:** which tasks work, which do not, and the biggest obstacle
- **Findings with evidence:** each with cause, suggested fix, severity and effort
- **Marked screenshots**, if your agent can take them
- **What works** and should stay, and what only real users can answer

**[See a full sample report](skills/usability-audit/examples/sample-report.md)** (made-up company).

## How it works

1. **Context:** who comes, on which device, in which situation?
2. **Tasks:** what do they want to get done? Getting in touch is always on the list.
3. **Missing words:** is the word they look for in the menu or footer? The finding says where that expectation comes from.
4. **Walkthrough:** every task to the end, on phone and desktop.
5. **Principles:** all seven of ISO 9241-110, plus questions for forms, data or shops where they fit.
6. **Findings:** "user error" is never the cause.

More in the [background](docs/background.md): where the questions come from, how Nielsen's heuristics map to ISO, and all sources.

## How it compares

| | This skill | [MCP Market listing](https://mcpmarket.com/tools/skills/nielsen-usability-heuristics) | [mastepanoski](https://github.com/mastepanoski/claude-skills/tree/main/skills/nielsen-heuristics-audit) | [glebis](https://github.com/glebis/humane-agentic-design/tree/main/humane/skills/nielsen-heuristics) | [EliaAlberti](https://github.com/EliaAlberti/ux-audit-skill) |
|---|---|---|---|---|---|
| Built on | ISO 9241-110, add-ons | Nielsen | Nielsen | Nielsen | 16 frameworks |
| Visitor tasks | first step | no | yes, 5 to 7 | at least one full path | asks for the goal |
| **Looks for missing words** | **yes, own step** | no | no | no | no |
| Evidence per finding | required | no | screenshot or reference | required | required |
| Severity | 1 to 4 | no | 0 to 4 | 0 to 4 | 1 to 4 |
| Says what it could not check | yes | no | no | yes | yes |

For a strict Nielsen evaluation or a review before anything is built, take glebis. If you only have screenshots, look at EliaAlberti. We read all of them on 25 and 26 December 2026 and wrote one of the five, so check for yourself.

## Limits

- It is an inspection, not a test with real users, and not a WCAG audit.
- Severity, effort and often the expected words are estimates.
- Two runs can find different things, because an AI model does the looking.
- It is new and has been used on very few websites. There is no study behind it, and we do not promise more inquiries or sales.

## German

Die deutsche Fassung liegt unter [translations/de](translations/de/SKILL.md). Der englische Skill schreibt seinen Bericht auch auf Deutsch, wenn du ihn auf Deutsch fragst.

## Contributing

Issues and pull requests are welcome, above all real problems the skill did not find. Please leave out personal data and only show websites you are allowed to show.

## License and thanks

[MIT](LICENSE). Made by [Artur Sopelnik](https://artursopelnik.de), who builds and maintains websites for small companies at [SoTec Solutions](https://sotec-solutions.com).

Thanks to Elia Alberti: marked screenshots and effort estimates are inspired by [ux-audit-skill](https://github.com/EliaAlberti/ux-audit-skill). The text and code here are our own.
