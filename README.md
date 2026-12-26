<p align="center">
  <img src="https://img.shields.io/badge/core-ISO_9241--110-26378b" alt="Core: ISO 9241-110">
  <img src="https://img.shields.io/badge/add--ons-forms_·_data_·_shop-ff7a59" alt="Add-ons: forms, data, shop">
  <img src="https://img.shields.io/badge/works_in-Claude_Code-D97757?logo=claude&logoColor=white" alt="Works in Claude Code">
  <a href="https://skills.sh/artursopelnik/usability-audit-skill"><img src="https://img.shields.io/badge/skills.sh-usability--audit-black" alt="Listed on skills.sh"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
</p>

<h1 align="center">Usability Audit Skill</h1>

<p align="center">
  <b>Is your website intuitive? Can people find their way without guessing?</b><br>
  A skill for AI agents that starts with your visitors, not with a checklist.
</p>

<p align="center">
  <img src="docs/images/missing-words.png" alt="Two phone menus of the same website. Before: a red box marks that Kontakt (contact) is missing. After: a yellow frame marks Kontakt as the last menu item." width="900">
</p>

<p align="center">
  <sub>Our own website, a small company that people visit to get in touch. The automated UX check said nothing. Then a person asked: "Where is the contact page?"<br>In a web app or an internal tool, the same gap might not be a finding at all. It depends on who comes and what they want to do.</sub>
</p>

<p align="center">
  <a href="#install">Install</a> &bull;
  <a href="#what-you-get">What you get</a> &bull;
  <a href="#what-it-checks">What it checks</a> &bull;
  <a href="#how-it-works">How it works</a> &bull;
  <a href="#why-not-just-a-list-of-heuristics">Comparison</a> &bull;
  <a href="#faq">FAQ</a>
</p>

---

## Install

```bash
npx skills add artursopelnik/usability-audit-skill
```

Then ask in your own words:

> Do a usability audit of example.com. Visitors are mostly homeowners on their phones.

---

## What you get

- **Is it intuitive?** Which words visitors look for and your navigation does not have
- **Findings with evidence:** each with cause, suggested fix, severity and effort
- **Marked screenshots,** if your agent can take them
- **What works** and should stay

<p align="center">
  <img src="docs/images/marked.png" alt="Two marked screenshots of a made-up plumber website. Mark 1 is on an emergency number that cannot be tapped. Mark 2 is a dashed box with the missing word Contact in the menu." width="640">
</p>

**[See a full sample report](skills/usability-audit/examples/sample-report.md)** (made-up company)

---

## What it checks

The **seven interaction principles of ISO 9241-110**, asked as plain questions. If you know Nielsen's ten heuristics, the last column shows where each one fits:

| ISO 9241-110 | Question | Nielsen no. |
|---|---|---|
| Suitability for the task | Can people do what they came for without detours? | 7, 8 |
| Self-descriptiveness | Is it clear where I am and what happens next? | 1 |
| User expectations | Are these the words and patterns people know? | 2, 4 |
| Learnability | Does it work on the first visit? | 6, 10 |
| Controllability | Can I go back and get out? | 3 |
| Error robustness | Does it prevent mistakes and help to fix them? | 5, 9 |
| User engagement | Does it invite people and earn their trust? | none |

Some pages get extra questions: **forms and apps** (after Ben Shneiderman's eight golden rules), **dashboards and data** (inspired by Jill Gerhardt-Powals) and **shops** (from our own practice).

[Background and all sources](docs/background.md)

---

## How it works

1. **Understand the visitors.** Who comes, and what do they want to get done?
2. **Try it like a visitor.** Is the word they look for in the menu? Can they finish every task?
3. **Report what gets in the way.** With evidence and the smallest fix, checked against the seven principles.

It is an inspection, not a test with real users. Every report says so.

---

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

---

## FAQ

<details>
<summary><b>How do I install it as a plugin, and how do I update it?</b></summary>

As a plugin in Claude Code:

```
/plugin marketplace add artursopelnik/usability-audit-skill
/plugin install usability-audit@usability-audit-skill
```

To update, run `npx skills update` or `/plugin marketplace update usability-audit-skill`.

</details>

<details>
<summary><b>What does my agent need?</b></summary>

A way to open the page, such as a browser tool. With only code or a screenshot it still works, but more points stay open. Marked screenshots also need Python 3, with nothing to install on top.

</details>

<details>
<summary><b>How does it know which word visitors look for?</b></summary>

Often it does not know, it estimates. Words from site search, emails or calls that you give it come first (it does not open your inbox), then what the owner says, then comparable sites, then the agent's own estimate. The finding names the source. An estimate alone gets severity 2 at most, unless the task really fails.

</details>

<details>
<summary><b>How reliable are the findings?</b></summary>

Every finding needs evidence you can check. Severity and effort are estimates, and two runs can find different things. The skill is new and has been used on very few websites. There is no study behind it.

</details>

<details>
<summary><b>Does it check accessibility?</b></summary>

No. Please use a separate accessibility skill or a WCAG audit for that.

</details>

<details>
<summary><b>Gibt es das auch auf Deutsch?</b></summary>

Ja, unter [translations/de](translations/de/SKILL.md). Der englische Skill schreibt seinen Bericht auch auf Deutsch, wenn du ihn auf Deutsch fragst.

</details>

<details>
<summary><b>Can I contribute?</b></summary>

Yes, issues and pull requests are welcome, above all real problems the skill did not find. Please leave out personal data and only show websites you are allowed to show.

</details>

---

## Credits

Built by [Artur Sopelnik](https://artursopelnik.de), [UXQB certified in usability and UX (CPUX-F)](https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623) since 2021, who builds websites for small companies at [SoTec Solutions](https://sotec-solutions.com). Marked screenshots and effort estimates are inspired by [ux-audit-skill](https://github.com/EliaAlberti/ux-audit-skill) by Elia Alberti.

[MIT License](LICENSE)
