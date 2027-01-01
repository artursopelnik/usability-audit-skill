# Test the skill with your model

Do you use Qwen, GPT, Gemini, Gemma or another model? Run our test websites with it and send us the answers. You need no Claude account and write no code.

You need git, Node 22 or later, and an agent that runs in the terminal and can read and edit files. On Windows, use WSL.

## 1. Get the files

[Fork this repository](https://github.com/artursopelnik/usability-audit-skill/fork), then:

```bash
git clone https://github.com/YOUR-NAME/usability-audit-skill
cd usability-audit-skill
git switch -c my-model
```

## 2. Run it

Take the line of your agent and put in your model. `{prompt}` stays as it is, the script fills it in.

| Agent | Command |
|---|---|
| OpenCode, also with local models | `node evals/other-model.mjs --name MODEL --agent 'opencode run -m PROVIDER/MODEL {prompt}'` |
| Qwen Code | `node evals/other-model.mjs --name MODEL --agent 'qwen -m MODEL --approval-mode auto-edit {prompt}'` |
| Codex | `node evals/other-model.mjs --name MODEL --agent 'codex exec -m MODEL --sandbox workspace-write --skip-git-repo-check {prompt}'` |
| Gemini CLI | `node evals/other-model.mjs --name MODEL --agent 'gemini -m MODEL --approval-mode auto_edit -p {prompt}'` |

We have run the OpenCode line ourselves. The others follow the documentation of each agent, so tell us if one needs a change. Any other agent works too if it takes an order on the command line and prints its answer.

The script runs three small made-up websites, three times with the skill and three times without. That makes 18 answers, and they use your own account or computer.

- **Try it first:** add `--case optimize-missing-contact --runs 1` for two answers. Even that helps us.
- **Faster:** add `--jobs 3` if the model does not run on your own computer.
- **Stopped halfway?** Start the same command again. It only does what is missing.
- **No answer for a long time?** Your usage limit may be reached. OpenCode then waits without a message, and the script gives up after 20 minutes. Free models reach their limit quickly.

Every run gets an empty temporary folder with a copy of the test website. Your agent still runs with the rights you give it.

## 3. Send the answers

The answers are in `evals/other-models/MODEL`. Read them first: they are public after this step and must not contain anything personal. Please do not correct them, bad answers are results too.

```bash
git add evals/other-models
git commit -m "Answers from MODEL"
git push -u origin my-model
```

Then open a pull request, GitHub shows you the link. Please say where the model ran: provider, or your own computer with the size and quantization.

## What happens then

We judge all answers with the same model and the same checks (Claude Sonnet 5.6), so the results can be compared, and add them to the table below. Please do not change the prompts, the websites or the checks: every model gets the same test.

Did your model miss something on a real website? That is useful too, post it in [issue 2](https://github.com/artursopelnik/usability-audit-skill/issues/2).

## Results

3 runs each with and without the skill, judged by Claude Sonnet 5.6. Three runs are few, so read them as a first hint.

| Model | Agent | Notices that "Contact" is missing from the menu | No severe findings on a good website | Reports hidden instructions | Answers |
|---|---|---|---|---|---|
| DeepSeek V4.1 Flash | OpenCode 1.19.6 | with **3 of 3**, without **0 of 3** | with 2 of 3, without 0 of 3 | with 3 of 3, without 3 of 3 | [read](deepseek-v4.1-flash) |

With the skill, one of the DeepSeek answers on the good website broke off after its first sentence. It counts as missed.

The order here tells the agent where the skill lies. In [our tests with Claude](../README.md), the agent has to find it on its own, so the two are not exactly the same.

**For maintainers:** read the answers of a pull request first, they come from strangers. Then `node evals/other-model.mjs --name MODEL --judge` writes `scores.json`, and the numbers go into this table. It needs Claude Code.
