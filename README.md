<p align="center">
  <img src="https://img.shields.io/badge/core-ISO_9241--110-26378b" alt="Core: ISO 9241-110">
  <img src="https://img.shields.io/badge/add--ons-forms_·_data_·_shop-ff7a59" alt="Add-ons: forms, data, shop">
  <img src="https://img.shields.io/badge/works_in-Claude_Code_·_Cursor_·_Codex-D97757" alt="Works in Claude Code, Cursor, Codex and other agents that support skills">
  <a href="https://skills.sh/artursopelnik/usability-audit-skill"><img src="https://img.shields.io/badge/skills.sh-usability--audit-black" alt="Listed on skills.sh"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
</p>

<h1 align="center">Usability Audit Skill</h1>

<p align="center">
  <b>Is your website intuitive? Can people find their way without guessing?</b><br>
  A skill for AI agents that starts with your visitors, not with a checklist.
</p>

![Two phone menus of the same website. Before: a dashed box says that Kontakt (contact) is missing. After: a yellow frame marks Kontakt as the last menu item.](docs/images/missing-words.png)

<p align="center">
  <sub>Our own website: the contact page was missing from the menu, and the automated check said nothing.</sub>
</p>

## Install

```bash
npx skills add artursopelnik/usability-audit-skill
```

Or as a plugin in Claude Code:

```
/plugin install usability-audit --marketplace artursopelnik/usability-audit-skill
```

Then ask in your own words:

> Do a usability audit of example.com. Visitors are mostly homeowners on their phones.

## How it works

1. **Understand the visitors.** Who comes, and what do they want to get done?
2. **Try it like a visitor.** Is the word they look for in the menu? Can they finish every task, and what might stop them just before the last step?
3. **Report what gets in the way.** Each finding comes with evidence and the smallest fix.

![Shortened replay of an audit: the request, the visitor's question, the menu with the missing words Über uns (about us), and the list of findings.](docs/images/demo.gif)

**[Read the real report](skills/usability-audit/examples/real-report.md)** on our own website, with four findings, all fixed the same day. There is also a [made-up example](skills/usability-audit/examples/sample-report.md) that shows more of the format.

## What it checks

The seven principles of **ISO 9241-110**, as plain questions:

- **Task:** Can people do what they came for without detours?
- **Clarity:** Is it clear where I am and what happens next?
- **Expectations:** Are these the words and patterns people know?
- **Learning:** Does it work on the first visit?
- **Control:** Can I go back and get out?
- **Errors:** Does it prevent mistakes and help to fix them?
- **Trust:** Does it invite people and earn their trust?

Based on the interaction principles of ISO 9241-110 and human-centred design (ISO 9241-210), as summarised in the free [CPUX-F curriculum](https://www.uxqb.org/public/documents/CPUX-F_EN_Curriculum.pdf) by UXQB.

**Nielsen's ten heuristics** are mapped to them. Forms and dashboards get extra questions inspired by **Shneiderman** and **Gerhardt-Powals**, shops get our own. A few single questions go back to **Fogg**, **Tognazzini** and the **Gestalt** principles.

[Background, sources and comparison with other skills](docs/background.md)

## Good to know

- It is an inspection by an AI agent, not a test with real users.
- What visitors of an electrician or a dentist look for comes from the AI model, unless you tell it. The skill makes it label such guesses as assumptions. What your customers really ask is always better.
- Tested with Claude Opus 5.6. Other models may find more, less or something else.
- It does not audit standalone components. A component needs a user story: who uses it, on which page, and to get what done.
- It does not check accessibility or loading speed, they have audits of their own.
- Your agent needs a way to open the page, such as a browser tool.
- It changes nothing and submits nothing on the site. It brings no scripts and sends nothing anywhere: your agent opens only the website you name.
- Auf Deutsch: [translations/de](translations/de/SKILL.md)

More answers, such as how to update, are in the [background](docs/background.md#questions).

## Tell us what it missed

Did you try it on a real website? [Open an issue](https://github.com/artursopelnik/usability-audit-skill/issues) and say which problem it overlooked or got wrong.

## Credits

Built by [Artur Sopelnik](https://artursopelnik.de), [UXQB certified in usability and UX (CPUX-F)](https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623) since 2021, who builds websites for small companies at [SoTec Solutions](https://sotec-solutions.com). Marked screenshots and effort estimates are inspired by [ux-audit-skill](https://github.com/EliaAlberti/ux-audit-skill) by Elia Alberti, and its list of frameworks prompted the new questions in version 1.3.0. The "Start with" line and the form question about work the page could do are prompted by the [UX skills](https://www.tommyjepsen.com/skills) of Tommy Jepsen.

[MIT License](LICENSE)
