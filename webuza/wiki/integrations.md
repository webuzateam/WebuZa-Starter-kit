---
id: integrations
title: Skills, plugins and MCP
type: page
status: active
date: 2026-12-13
summary: "The project's extension register and how to restore it: sources, versions, checks, no secrets."
---

# Skills, plugins and MCP

Document status: **AWAITING START**

The project's extension register and recovery guide. It holds names, sources, versions and checks — never tokens, passwords or OAuth sessions.

## Core principle

Starter Kit requires no extensions. Folders and configurations are created only when the user chooses a specific extension or the project already contains its safe configuration. Discovering an extension does not mean permission to install, update or authenticate it.

## User skills

A skill is a folder with a `SKILL.md` file: a procedure the agent runs on demand. You keep your skills in one place, and Starter Kit lays out copies for the agents.

| What | Where |
|---|---|
| Source: project skills | `webuza/skills/<name>/SKILL.md` — edit only here |
| Copy for Claude Code | `.claude/skills/<name>/` — built automatically, in Git |
| Copy for Codex | `.agents/skills/<name>/` — built automatically, in Git |
| Global skills for all projects | `~/.webuza/skills/<name>/` → copies in `~/.claude/skills/` and `~/.agents/skills/` |

- Copies are built by `.webuza-starter-kit/webuza.mjs` at session start or with `node .webuza-starter-kit/webuza.mjs skills` (global ones — `skills --global`). Each copy holds a `.webuza-skill.json` label with a hash.
- Only skills with `status: active` in the `SKILL.md` header are laid out. How to create a skill — `.webuza-starter-kit/prompts/10-skills.md`.
- If a copy was edited by hand, the script does not overwrite it and reports a conflict. Move the edit to the source or confirm the replacement: `skills --replace <name>`.
- If the source was removed, the copy stays until you agree to remove it: `skills --remove <name>`.
- The script leaves alone a folder without a label in `.claude/skills/` or `.agents/skills/`: it is not its skill.
- A project skill overrides a global one with the same name; the script shows the override.
- A `journal.md` file in a skill folder holds notes on difficulties; it is not copied.

## What goes where

Paths depend on the AI client. Check the client's current documentation before adding anything.

| Type | Stored in the project (Git) | Restored separately |
|---|---|---|
| Project skill | Source `webuza/skills/<name>/` and copies `.claude/skills/<name>/`, `.agents/skills/<name>/` | System dependencies and access |
| Global skill | Only an entry in this register | The `~/.webuza/skills/<name>/` folder on each computer |
| Project MCP | Codex: `.codex/config.toml`; Claude Code: `.mcp.json`; Cursor: `.cursor/mcp.json` — safe configuration only | Project trust, dependencies, sign-in, secret variables |
| Project plugin | Plugin sources, if the plugin belongs to the project | Installation, cache, OAuth |
| Global MCP, plugin | Only an entry in this register: source, version, instructions | Installation on a specific computer or account |
| Starter Kit commands for Claude Code | `.claude/commands/kit-*.md` | Nothing — they work right after copying |
| Starter Kit session start hook | Claude Code: `.claude/settings.json`; Codex: `.codex/hooks.json` | Node.js on the computer; in Codex — trusting the project and allowing its hooks on first launch |

A successful clone does not mean every extension is installed and authenticated.

## Register

There are no mandatory extensions by default. During `START`, add one row per chosen or discovered extension. Project skills are not listed here: their list is `webuza/skills/index.md`, built automatically.

| Name | Type | Mandatory | Source and version | Config in project | How to restore and verify | Status |
|---|---|---|---|---|---|---|
| None | — | — | — | — | — | Not selected |

Statuses: `NOT SELECTED`, `DISCOVERED`, `CONFIGURED`, `DEFERRED`, `NEEDS INSTALL`, `NEEDS AUTH`, `NOT APPLICABLE`.

## Rules for adding

1. Exact name, official source, version or commit.
2. Scope: project or user/global.
3. Only project-owned sources and safe configuration go into Git.
4. Secrets only via environment variables or secure storage; Git holds only variable names.
5. A short command or observable health check.
6. Do not create empty extension folders in advance.

## Check after a clone or agent change

1. Read the register before installing anything.
2. Check that project-local files came from Git.
3. Install user extensions and dependencies from the recorded sources — with the user's permission.
4. Trust a project MCP configuration only after reviewing its contents.
5. Restore secret variables without printing the values.
6. Run the check from each row and update its status.

If an extension is unavailable, the agent reports which function is lost and whether there is a safe alternative. The source and version are never silently changed.
