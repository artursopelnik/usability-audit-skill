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

![Two phone screens with two marked findings. Finding A, severity 3, major: an error page with one tiny line of text and no menu. Finding B, severity 2, minor: a dashed box shows where Über uns (about us) is missing from the menu.](docs/images/example-output.png)

Example output: two findings on our own website.

- **A. Give the error page the normal menu** (severity 3, major). The text is tiny, and people may think the site is broken.
- **B. Add "Über uns" (about us)** (severity 2, minor). It is missing from the menu (dashed box), so people have to guess who is behind the company.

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

**[Read the real report](skills/usability-audit/examples/real-report.md)** on our own website, with four findings, all fixed the same day. There is also a [made-up example](skills/usability-audit/examples/sample-report.md) that shows more of the format.

## Install

Your agent needs a way to open web pages, such as a browser tool.

```bash
npx skills add artursopelnik/usability-audit-skill
```

Or as a plugin in Claude Code (2.1.275 or later):

```
/plugin install usability-audit --marketplace artursopelnik/usability-audit-skill
```

The report comes in the language you ask in, so you need only this one version. The skill changes nothing on your website and submits nothing. One example of the effort: a single page and some of the pages it links to took about 3 minutes and 285,000 tokens.

## Usage

Ask in your own words:

> Do a usability audit of example.com. Visitors are mostly homeowners on their phones.

![Shortened replay of an audit: the request, the visitor's question, the menu with the missing words Über uns (about us), and the list of findings.](docs/images/demo.gif)

Shortened replay of a real audit of our own website. It plays twice and stops at the findings.

## Why it works

Our own menu once had no "Kontakt" (contact), and our automated check said nothing. It only looked at what was there. So this skill starts with people:

1. **Understand the visitors.** Who comes, and what do they want to get done?
2. **Try it like a visitor.** Is the word they look for in the menu? Can they finish every task, and what might stop them just before the last step?
3. **Report what gets in the way.** Each finding comes with evidence and the smallest fix.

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

Every finding gets a severity from 1 to 4. In the [example at the top](#usability-audit-skill), A is a 3 and B is a 2.

Severity follows three questions: does it get in the way of a task, can people get past it on their own, and does it keep coming back?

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
<summary><b>Does it change anything on my site?</b></summary>

No, and it submits nothing. It brings no scripts and sends nothing anywhere: your agent audits only the website you name. It may look at two or three comparable sites to see which words they use.

</details>

<details>
<summary><b>How long does it take, and what does it use up?</b></summary>

One example: a check of a single page and some of the pages it links to took about 3 minutes and 285,000 tokens. The skill itself is only up to about 11,000 of them. The rest is mostly the pages and screenshots your agent looks at, so a larger website takes more.

</details>

<details>
<summary><b>My website has thousands of pages. Will it ever finish?</b></summary>

Yes. It does not follow every link. It walks the three to five most common tasks and looks at the pages they need, about ten at most. If many pages share one layout, such as product pages, it checks one or two of them. The report says what it checked and what it left out. To keep it small, name the tasks or pages that matter most to you.

</details>

<details>
<summary><b>What does my agent need?</b></summary>

A way to open the page, such as a browser tool.

</details>

<details>
<summary><b>Which model was it tested with?</b></summary>

Claude Opus 5.6. Other models may find more, less or something else.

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

### Language

<details>
<summary><b>Can I get the report in my language?</b></summary>

Yes, just ask in it. The report comes in the language you write in.

</details>

<details>
<summary><b>Do I need the German version for a German report?</b></summary>

No. The install commands above give you the English skill, and it writes the report in the language you ask in. Nein, frag einfach auf Deutsch, dann kommt auch der Bericht auf Deutsch.

The [German translation](translations/de/SKILL.md) is for you if you want to read or change the skill itself in German. It has the same name, so install it instead of the English one, not in addition:

```bash
npx skills add https://github.com/artursopelnik/usability-audit-skill/tree/main/translations/de
```

</details>

More answers, such as how to update or use your own branding, are in the [background](docs/background.md#questions), along with all sources and a comparison with other skills.

## Tell us what it missed

Did you try it on a real website? [Open an issue](https://github.com/artursopelnik/usability-audit-skill/issues/new) and say which problem it overlooked or got wrong.

Found a vulnerability? Report it privately via [GitHub private vulnerability reporting](https://github.com/artursopelnik/usability-audit-skill/security/advisories/new) or [me@artursopelnik.de](mailto:me@artursopelnik.de), not in a public issue.

## Credits

Built by [Artur Sopelnik](https://artursopelnik.de), [UXQB certified in usability and UX (CPUX-F)](https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623) since 2021, who builds websites for small companies at [SoTec Solutions](https://sotec-solutions.com). Marked screenshots and effort estimates are inspired by [ux-audit-skill](https://github.com/EliaAlberti/ux-audit-skill) by Elia Alberti, and its list of frameworks prompted the new questions in version 1.3.0. The "Start with" line and the form question about work the page could do are prompted by the [UX skills](https://www.tommyjepsen.com/skills) of Tommy Jepsen.

[MIT License](LICENSE)
