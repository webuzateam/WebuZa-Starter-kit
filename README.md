# WebuZa-Starter-kit

**Your project remembers, even when the chat doesn't.** A free memory system for projects built with AI assistants: goals, rules, decisions and current status live in project files, in the `webuza/` folder, not in chat history. Any agent — Claude Code, Codex, Cursor, Copilot, Gemini CLI — opens the folder and continues exactly where you left off.

[Website](https://starter-kit.webuza.ru/en/) · [Full guide](https://starter-kit.webuza.ru/en/guide/) · [Filled example project](https://starter-kit.webuza.ru/en/example/) · [How it works — for beginners](.webuza-starter-kit/docs/how-it-works.md) · [Русская версия](https://github.com/webuzateam/WebuZa-Starter-kit)

## What you need

- An AI assistant that reads files in the project folder: Claude Code, Codex, Cursor and others.
- Node.js 18 or newer: it installs Starter Kit and runs the memory script that builds indexes and lays out your skills.
- Git — optional: memory in files works without it too.

## Install

**New project:**

```bash
npx degit webuzateam/WebuZa-Starter-kit#en my-project
```

**Existing project** — inside its folder:

```bash
npx degit webuzateam/WebuZa-Starter-kit#en . --force
```

`--force` allows writing into a non-empty folder: files with the same names will be replaced — `README.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.claude/settings.json`, `.codex/hooks.json`. Save copies of them first.

**No terminal** — download `starter-kit-vX.Y.Z-en.zip` from [Releases](https://github.com/webuzateam/WebuZa-Starter-kit/releases/latest) and unzip its contents straight into the project root.

Install this way rather than with `git clone`: the archive contains only Starter Kit, without this repository's service files.

## Quick start

1. Open the project folder in your AI assistant.
2. Send `START` as a separate message and pick a mode: **guided**, **quick** or **no brief**.
3. Review the final summary and send `APPLY`. This README will be replaced with a description of your project.
4. Work as usual. Send an article, link or example with the words "study this" — the AI saves the material in `webuza/raw/` and writes a summary in the project wiki. At the end, send `CLOSE SESSION` as a separate message.
5. New chat or another agent? Send `RECOVER`.

## Commands

| Command | What it does |
|---|---|
| `START` | First run or a short status |
| `APPLY` | Write the setup summary into the files |
| `CLOSE SESSION` | Update memory, run checks, commit and push |
| `RECOVER` | Rebuild context in a new chat or with a new agent |
| `CHANGE RULES` | Revisit the settings |
| `UPGRADE KIT` | Update Starter Kit without losing project data |

A command fires only as a separate message. In Claude Code the same flows are available as `/kit-start`, `/kit-apply`, `/kit-close`, `/kit-recover`, `/kit-audit`, `/kit-upgrade`.

## File map

| Path | Purpose |
|---|---|
| `AGENTS.md` | Shared rules for AI: commands, reading order, autonomy boundaries |
| `CLAUDE.md` | Connects `AGENTS.md` for Claude Code |
| `webuza/` | **Project memory.** Entry point — the map `webuza/index.md` |
| `webuza/wiki/` | Project wiki: overview `overview.md`, status `status.md`, session log `log.md`, secrets, extensions, recovery, summaries of materials |
| `webuza/instructions/` | Project rules, one file per rule; `git.md` — Git rules |
| `webuza/decisions/` | Important decisions and their reasons |
| `webuza/raw/` | Materials you give to study |
| `webuza/skills/` | Your skills; copies for Claude Code and Codex are built automatically |
| `webuza/starter-kit/` | First-run questionnaire and setup report |
| `.webuza-starter-kit/` | Starter Kit internals: flows, glossary, templates, the memory script `webuza.mjs`, the `preflight.sh` check, version and settings. Replaced on upgrade, except `config` |
| `.claude/` | `/kit-*` commands and the session start hook for Claude Code |
| `.codex/hooks.json` | Session start hook for Codex |
| `.gitignore`, `.env.example` | Keeping secrets out of Git; variable names without values |
| `src/` | The project's working materials |

Every file in `webuza/` starts with a short header: number, title, status, date, one "what it is about" line. The script builds the `index.md` indexes from the headers: the AI uses them to find the right rule or decision without going through the folder.

## Safe by default

- Deleting, publishing, deploying, changing the remote or visibility, force pushing — only with your explicit permission.
- Secrets stay out of Git: `.gitignore` protects by path, `.webuza-starter-kit/preflight.sh` by content.
- The project repository is private by default; public only if you choose so.
- The AI does not pass guesses off as facts: every significant value has a source.
- Project data is never sent anywhere. Once a day the script checks whether a new Starter Kit version is out (it reads the release number on GitHub) and only tells you about it. Turn it off with `update_check=off` in `.webuza-starter-kit/config`.

## Feedback and license

Questions, bugs and suggestions — open an [issue](https://github.com/webuzateam/WebuZa-Starter-kit/issues). Report vulnerabilities privately as described in [SECURITY](https://github.com/webuzateam/WebuZa-Starter-kit/blob/main/.github/SECURITY.md).

[MIT](https://github.com/webuzateam/WebuZa-Starter-kit/blob/main/LICENSE) license (copy in `.webuza-starter-kit/LICENSE`): free to use, including commercial projects. Version — `.webuza-starter-kit/VERSION`.
