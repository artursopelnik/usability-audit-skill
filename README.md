![Animation in three steps. 1, understand the visitor: a woman with a phone just has a question. 2, try it like a visitor: she goes through the menu, but Kontakt (contact) is missing. 3, report what gets in the way: Kontakt is added to the menu, and she is happy.](docs/images/missing-contact.gif)

<h1 align="center">Usability Audit Skill</h1>

<p align="center">
  <b>Is your website intuitive? Can people find their way without guessing?</b><br>
  A skill for AI agents that starts with your visitors, not with a checklist.<br>
  Free and open source. Install it with one command, then ask in your own words.
</p>

<p align="center">
  <a href="#what-you-get">What you get</a> &bull;
  <a href="#install">Install</a> &bull;
  <a href="#usage">Usage</a> &bull;
  <a href="#why-it-works">Why it works</a> &bull;
  <a href="#what-it-checks">What it checks</a> &bull;
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <a href="#what-it-checks"><img src="https://img.shields.io/badge/core-ISO_9241--110-26378b" alt="Core: ISO 9241-110"></a>
  <a href="#install"><img src="https://img.shields.io/badge/works_in-Claude_Code_·_Cursor_·_Codex-D97757" alt="Works in Claude Code, Cursor, Codex and other agents that support skills"></a>
  <a href="https://skills.sh/artursopelnik/usability-audit-skill"><img src="https://img.shields.io/badge/skills.sh-usability--audit-black" alt="Listed on skills.sh"></a>
  <a href="evals/README.md"><img src="https://img.shields.io/badge/tests-11_passing-brightgreen" alt="Tests: 11 passing with Claude Opus 5.6"></a>
  <a href="https://github.com/artursopelnik/usability-audit-skill/releases/latest"><img src="https://img.shields.io/github/v/release/artursopelnik/usability-audit-skill" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
</p>

## What you get

Give your agent the address of a website. It goes through it like a visitor and hands you a report:

- **A result for every task**, such as "find the price" or "ask a question": done, done with guessing, or not done
- **Findings sorted by severity**, each with evidence, the smallest fix and a rough effort
- **Marked screenshots** of the worst findings and of missing words, if your agent can take them
- **What already works**, so it survives the next redesign
- **What is still open**, because the agent could not check it

![Two phone screens with two marked findings. Finding A, severity 3, major: a dashed box shows where Kontakt (contact) is missing from the menu. Finding H, severity 1, cosmetic: an error page with one tiny line of text and no menu.](docs/images/example-findings.png)

Example output: two findings from an audit of an older version of our own website, both fixed since.

- **A. Add "Kontakt" (contact) to the menu** (severity 3, major). People with a question have to guess.
- **H. Improve the error page** (severity 1, cosmetic). The text is tiny, but the link home helps.

**[Read a real report](docs/examples/real-report.md)** from a later audit: five findings, four of them fixed the same day. There is also a [made-up example](skills/usability-audit/examples/sample-report.md) with a [severity 4](docs/examples/images/emergency-marked.png) and a [missing word](docs/examples/images/menu-marked.png).

Found something useful? A star helps others find it.

## Install

It works in Claude Code, Cursor, Codex and other agents that support skills. Your agent needs a browser tool, such as [Playwright MCP](https://github.com/microsoft/playwright-mcp). Not sure? Ask it to open a page and take a screenshot.

**Best for most people**, because it works for all supported agents. Run it in your terminal:

```bash
npx skills add artursopelnik/usability-audit-skill
```

**Only in Claude Code** (2.1.275 or later), you can install it as a plugin instead. You need one of the two, not both:

```
/plugin install usability-audit --marketplace artursopelnik/usability-audit-skill
```

**Safe:** an audit changes nothing on your website and submits nothing. Your agent edits files only if you ask for changes. The skill contains no scripts and sends nothing to us. Your AI provider sees the pages your agent opens, as always. Your agent audits only the website you name, and may look at two or three comparable sites to see which words they use.

**Cost:** the skill is free, an audit uses tokens from your AI plan. With Claude Opus 5.6, one page and some of the pages it links to took about 3 minutes and 285,000 tokens. The skill itself is up to about 11,000 of them, the rest is mostly pages and screenshots. Larger websites take more, and other models may differ.

## Usage

Ask your agent in your own words:

```
Do a usability audit of example.com.
Visitors are mostly homeowners on their phones.
```

The report comes as the answer in your chat. If you want a file, just ask for one.

**Already in your website's project?** "Optimize the usability" is enough. It audits first, then changes things. If you ask for an audit, it changes nothing and offers fixes at the end.

**After you changed something**, hand over the earlier report:

```
Do a re-audit of example.com. Here is the earlier report: report.md
```

You see which findings are fixed, partly fixed or still open, and whether the changes brought new ones.

## Why it works

Our own menu once had no "Kontakt" (contact). That is easy to miss, because nothing looks wrong. Asked to optimize a website, Claude Opus 5.6 noticed such a gap in [0 of 10 tests](evals/README.md) on a small made-up website, and in all 10 with the skill. The skill starts with people:

1. **Understand the visitors.** Who comes, and what do they want to get done?
2. **Try it like a visitor.** Is the word they look for in the menu? Can they finish every task, and what might stop them just before the last step?
3. **Report what gets in the way.** Each finding comes with evidence and the smallest fix.

Working on a design system? Read [Audit Design Systems with AI Agents: Find Usability Issues Faster](https://www.designsystemscollective.com/audit-design-systems-with-ai-agents-find-usability-issues-faster-ad4ca7888cee) on Medium.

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

**Nielsen's ten heuristics** are mapped to them. Forms and dashboards get extra questions inspired by **Shneiderman** and **Gerhardt-Powals**, shops get our own. A few questions go back to **Fogg**, **Tognazzini** and the **Gestalt** principles.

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

Claude Opus 5.6 and Sonnet 5.6, see the [tests and results](evals/README.md). Haiku 5.5 did not work reliably, with or without the skill, so we do not recommend it. Other models may find more, less or something else. Do you use one? [Test it with one command](evals/other-models/README.md) and send us the answers.

</details>

<details>
<summary><b>How can I save tokens?</b></summary>

The skill itself is small, up to about 11,000 tokens. Most of an audit goes into the pages and screenshots your agent reads. At the API prices of Claude Opus 5.6, an audit like the one [above](#install) costs roughly one US dollar. On a subscription it counts towards your limit instead.

- Use Sonnet 5.6. It costs half as much per token and came close to Opus in [our tests](evals/README.md).
- Name the pages or tasks that matter most to you. Fewer pages, fewer tokens.

</details>

<details>
<summary><b>What do the severity numbers mean?</b></summary>

Every finding gets a severity from 1 to 4. In the [example above](#what-you-get), A is a 3 and H is a 1.

Severity follows three questions: does it get in the way of a task, can people get past it on their own, and does it keep coming back? If a mistake can cost health, money or rights, or cannot be undone, a 1 or 2 goes up one level.

| Severity | Meaning |
|---|---|
| 🔴 4 prevents the task | People do not get past it |
| 🟠 3 major | They get past it only by guessing or with a detour, and it keeps coming back |
| 🟡 2 minor | It slows a task down once, or it blocks something that is not one of the tasks |
| ⚪ 1 cosmetic | People notice it, but it holds nobody up |

It is an estimate. What to fix first is up to whoever knows the business.

</details>

### What it can and cannot do

<details>
<summary><b>Is it a complete UX audit?</b></summary>

No. It looks at usability: can people find what they need and finish their task? Product goals and conversion are not its focus. For those, try the [ux-audit-skill by Andrii Hubanov](https://github.com/andhubanov/ux-audit-skill). The two complement each other, but even together they do not replace a UX audit by humans.

</details>

<details>
<summary><b>Does it replace a test with real users?</b></summary>

No. It is an inspection by an AI agent and finds likely problems.

</details>

<details>
<summary><b>Why does every new audit find something else?</b></summary>

Two runs can find different things, just like two experts would. Each audit picks visitors, tasks and pages anew, and your fixes change the website too. You do not need to get to zero findings. If all tasks work without guessing and no finding has severity 3 or 4, stop and test with real people. To check only your fixes, ask for a re-audit.

</details>

<details>
<summary><b>How does it know what my visitors look for?</b></summary>

From you, if you tell it. Otherwise it is a guess by the AI model, and the skill makes it label such guesses as assumptions. What your customers really ask is always better.

</details>

<details>
<summary><b>Can I give it screenshots or a design draft?</b></summary>

Yes, but more stays open. A picture does not show what happens after a click.

</details>

<details>
<summary><b>Can it audit a single component?</b></summary>

No. A component needs a user story: who uses it, on which page, and to get what done.

</details>

<details>
<summary><b>We build with a design system. What does it add?</b></summary>

A design system check tells you if screens use your components correctly. This skill tells you if people reach their goal with them. A screen can follow every rule and still confuse people, so you need both. It does not rate the design system itself, such as its documentation or how AI-ready it is.

</details>

<details>
<summary><b>Does it check accessibility or loading speed?</b></summary>

No, they have audits of their own.

</details>

More answers, such as how to update or remove it or use your own branding, are in the [background](docs/background.md#questions), along with all sources and a comparison with other skills.

## Tell us what it missed

Did you try it on a real website? [Open an issue](https://github.com/artursopelnik/usability-audit-skill/issues/new) (needs a GitHub account) and say what it overlooked or got wrong.

Found a vulnerability? Report it via [GitHub private vulnerability reporting](https://github.com/artursopelnik/usability-audit-skill/security/advisories/new) or [me@artursopelnik.de](mailto:me@artursopelnik.de), not in a public issue.

## Credits

Built by [Artur Sopelnik](https://artursopelnik.de), [UXQB certified in usability and UX (CPUX-F)](https://skillshub.isqi.org/e31d3f4b-b926-4d6e-8e7c-2d5eabcd0623) since 2021, who builds websites for SMEs at [SoTec Solutions](https://sotec-solutions.com).

Ideas from other skills:

- [ux-audit-skill by Elia Alberti](https://github.com/EliaAlberti/ux-audit-skill): marked screenshots, effort estimates and the list of frameworks that prompted the new questions in version 1.3.0
- [UX skills by Tommy Jepsen](https://www.tommyjepsen.com/skills): the "Start with" line and the form question about work the page could do
- [ux-audit-skill by Pauline Mila Alonso](https://github.com/paulunemoon/ux-audit-skill): the questions about empty states, what is at stake and the way out
- [ux-audit-skill by Andrii Hubanov](https://github.com/andhubanov/ux-audit-skill): the re-audit with a status per finding
- [Impeccable by Paul Bakaus](https://github.com/pbakaus/impeccable): the question at the end and the one about shortcuts in tools for daily work

[MIT License](LICENSE)
