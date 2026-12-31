<p align="center">
  <a href="#what-it-checks"><img src="https://img.shields.io/badge/core-ISO_9241--110-26378b" alt="Core: ISO 9241-110"></a>
  <a href="#what-it-checks"><img src="https://img.shields.io/badge/add--ons-forms_·_data_·_shop-ff7a59" alt="Add-ons: forms, data, shop"></a>
  <a href="#install"><img src="https://img.shields.io/badge/works_in-Claude_Code_·_Cursor_·_Codex-D97757" alt="Works in Claude Code, Cursor, Codex and other agents that support skills"></a>
  <a href="https://skills.sh/artursopelnik/usability-audit-skill"><img src="https://img.shields.io/badge/skills.sh-usability--audit-black" alt="Listed on skills.sh"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
</p>

<h1 align="center">Usability Audit Skill</h1>

<p align="center">
  <b>Is your website intuitive? Can people find their way without guessing?</b><br>
  A skill for AI agents that starts with your visitors, not with a checklist.
</p>

![Animation in three steps. 1, understand the visitor: a woman with a phone wonders who she will work with. 2, try it like a visitor: she goes through the menu, but Über uns (about us) is missing. 3, report what gets in the way: Über uns is added to the menu, and she is happy.](docs/images/demo.gif)

<p align="center">
  <a href="#what-you-get">What you get</a> &bull;
  <a href="#install">Install</a> &bull;
  <a href="#usage">Usage</a> &bull;
  <a href="#why-it-works">Why it works</a> &bull;
  <a href="#what-it-checks">What it checks</a> &bull;
  <a href="#severity">Severity</a> &bull;
  <a href="#faq">FAQ</a>
</p>

## What you get

- **A result for every task**, such as "find the price" or "ask a question": done, done with guessing, or not done
- **Findings sorted by severity**, each with evidence, the smallest fix and a rough effort
- **Marked screenshots** of the worst findings and of missing words, if your agent can take them
- **What already works**, so it survives the next redesign
- **What is still open**, because the agent could not check it

![Two phone screens with two marked findings. Finding A, severity 3, major: an error page with one tiny line of text and no menu. Finding B, severity 2, minor: a dashed box shows where Über uns (about us) is missing from the menu.](docs/images/example-output.png)

Example output: two findings from the [first audit of our own website](https://github.com/artursopelnik/usability-audit-skill/blob/v1.3.3/skills/usability-audit/examples/real-report.md), both fixed.

- **A. Give the error page the normal menu** (severity 3, major). The text is tiny, and people may think the site is broken.
- **B. Add "Über uns" (about us)** (severity 2, minor). It is missing from the menu (dashed box), so people have to guess who is behind the company.

**[Read a real report](skills/usability-audit/examples/real-report.md)** from a later audit of the same website: five findings, four of them fixed the same day. There is also a [made-up example](skills/usability-audit/examples/sample-report.md) with a severity 4 and a missing word.

## Install

It works in Claude Code, Cursor, Codex and other agents that support skills. Your agent needs a way to open web pages, such as a browser tool.

Run this in your terminal:

```bash
npx skills add artursopelnik/usability-audit-skill
```

Or type this in Claude Code (2.1.275 or later) to install it as a plugin:

```
/plugin install usability-audit --marketplace artursopelnik/usability-audit-skill
```

**Safe:** it changes nothing on your website and submits nothing. The skill contains no scripts and sends nothing to us. Your AI provider sees the pages your agent opens, as always. Your agent audits only the website you name, and may look at two or three comparable sites to see which words they use.

**Effort, one example:** a single page and some of the pages it links to took about 3 minutes and 285,000 tokens. The skill itself is only up to about 11,000 of them. The rest is mostly pages and screenshots, so a larger website takes more.

## Usage

Ask your agent in your own words:

```
Do a usability audit of example.com.
Visitors are mostly homeowners on their phones.
```

The report comes as the answer in your chat. If you want a file, just ask for one.

**After you changed something**, hand over the earlier report:

```
Do a re-audit of example.com. Here is the earlier report: report.md
```

You see which findings are fixed, partly fixed or still open, and whether the changes brought new ones.

## Why it works

Our own menu once had no "Kontakt" (contact), and our automated check said nothing. It only looked at what was there. So this skill starts with people:

1. **Understand the visitors.** Who comes, and what do they want to get done?
2. **Try it like a visitor.** Is the word they look for in the menu? Can they finish every task, and what might stop them just before the last step?
3. **Report what gets in the way.** Each finding comes with evidence and the smallest fix.

## Does it make a difference?

We test the skill on small made-up websites with known flaws, each with and without the skill. In one of them, nothing says who is behind the company. The question was only: "Is our website intuitive?"

| Claude Opus 5.6, 10 runs each | Without the skill | With the skill |
|---|---|---|
| Notices that "About us" is missing | **0 of 10** | **8 of 10** |
| Notices that deep pages do not show where you are | 10 of 10 | 10 of 10 |
| Notices that service pages end without a next step | 10 of 10 | 8 of 10 |

Opus finds many flaws without help, in some tests all of them. Without the skill it also noticed a missing "Contact". The skill adds a result for every task, the seven principles and a severity you can compare. The tests read files only, so hover, keyboard and phone width are not covered yet. [All tests and results](evals/README.md)

## What it checks

The seven principles of **ISO 9241-110**, as plain questions:

- **Task:** Can people do what they came for without detours?
- **Clarity:** Is it clear where I am and what happens next?
- **Expectations:** Are these the words and patterns people know?
- **Learning:** Does it work on the first visit?
- **Control:** Can I go back and get out?
- **Errors:** Does it prevent mistakes and help to fix them?
- **Trust:** Does it invite people and earn their trust?

Based on the interaction principles of ISO 9241-110 and human-centred design (ISO 9241-210), as summarised in the free [CPUX-F curriculum (PDF)](https://www.uxqb.org/public/documents/CPUX-F_EN_Curriculum.pdf) by UXQB.

**Nielsen's ten heuristics** are mapped to them. Forms and dashboards get extra questions inspired by **Shneiderman** and **Gerhardt-Powals**, shops get our own. A few single questions go back to **Fogg**, **Tognazzini** and the **Gestalt** principles.

## Severity

Every finding gets a severity from 1 to 4. In the [example above](#what-you-get), A is a 3 and B is a 2.

Severity follows three questions: does it get in the way of a task, can people get past it on their own, and does it keep coming back? If a mistake can cost health, money, rights or something that cannot be undone, a 1 or 2 goes up one level.

| Severity | Meaning |
|---|---|
| 🔴 4 prevents the task | People do not get past it |
| 🟠 3 major | They get past it only by guessing or with a detour, and it keeps coming back |
| 🟡 2 minor | It slows a task down once, or it blocks something that is not one of the tasks |
| ⚪ 1 cosmetic | People notice it, but it holds nobody up |

It is an estimate. What to fix first is up to whoever knows the business.

## FAQ

### Before you try it

<details>
<summary><b>My website has thousands of pages. Will it ever finish?</b></summary>

Yes. It does not follow every link. It walks the three to five most common tasks and looks at the pages they need, about ten at most. If many pages share one layout, such as product pages, it checks one or two of them. The report says what it checked and what it left out. To keep it small, name the tasks or pages that matter most to you.

</details>

<details>
<summary><b>Does it work in my language?</b></summary>

Yes. Ask in your language, and the report comes in it. The website can be in another one: the skill checks it for the words its own visitors would use. We have used it in English and German. How well other languages work depends on your AI model.

</details>

<details>
<summary><b>Which model was it tested with?</b></summary>

Claude Opus 5.6, see the [tests and results](evals/README.md). Other models may find more, less or something else.

</details>

### What it can and cannot do

<details>
<summary><b>Does it replace a test with real users?</b></summary>

No. It is an inspection by an AI agent and finds likely problems.

</details>

<details>
<summary><b>How does it know what my visitors look for?</b></summary>

From you, if you tell it. Otherwise it is a guess by the AI model, and the skill makes it label such guesses as assumptions. What your customers really ask is always better.

</details>

<details>
<summary><b>Can I give it screenshots or a design draft?</b></summary>

Yes, but more stays open. It is made for the live website, because a picture does not show what happens after a click.

</details>

<details>
<summary><b>Can it audit a single component?</b></summary>

No. A component needs a user story: who uses it, on which page, and to get what done.

</details>

<details>
<summary><b>Does it check accessibility or loading speed?</b></summary>

No, they have audits of their own.

</details>

More answers, such as how to update or use your own branding, are in the [background](docs/background.md#questions), along with all sources and a comparison with other skills.

## Tell us what it missed

Did you try it on a real website? [Open an issue](https://github.com/artursopelnik/usability-audit-skill/issues/new) and say which problem it overlooked or got wrong.

Found a vulnerability? Report it privately via [GitHub private vulnerability reporting](https://github.com/artursopelnik/usability-audit-skill/security/advisories/new) or [me@artursopelnik.de](mailto:me@artursopelnik.de), not in a public issue.

## Credits

Built by [Artur Sopelnik](https://artursopelnik.de), [UXQB certified in usability and UX (CPUX-F)](https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623) since 2021, who builds websites for SMEs at [SoTec Solutions](https://sotec-solutions.com).

Ideas from other skills:

- [ux-audit-skill by Elia Alberti](https://github.com/EliaAlberti/ux-audit-skill): marked screenshots, effort estimates and the list of frameworks that prompted the new questions in version 1.3.0
- [UX skills by Tommy Jepsen](https://www.tommyjepsen.com/skills): the "Start with" line and the form question about work the page could do
- [ux-audit-skill by Pauline Mila Alonso](https://github.com/paulunemoon/ux-audit-skill): the questions about empty states, what is at stake and the way out
- [ux-audit-skill by Andrii Hubanov](https://github.com/andhubanov/ux-audit-skill): the re-audit with a status per finding

[MIT License](LICENSE)
