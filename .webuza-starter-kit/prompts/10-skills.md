# User skills

A skill is a procedure the agent runs on demand: a folder with a `SKILL.md` file and, if needed, helper files. A rule is always in context and short; a skill is read only when needed. Starter Kit offers no skills of its own: it stores the user's skills and lays out copies for the agents.

## Where they live

- Project skills — `webuza/skills/<name>/SKILL.md`. This is the source: only it is edited.
- Copies for the agents are built by the script: `.claude/skills/<name>/` (Claude Code) and `.agents/skills/<name>/` (Codex). Copies are in Git, so skills work right after a clone. Never edit copies by hand.
- Global skills for all of the user's projects — `~/.webuza/skills/<name>/`, copies — in `~/.claude/skills/` and `~/.agents/skills/`.
- Details and what to do on a conflict — `webuza/wiki/integrations.md`, the "User skills" section.

## How to create a skill

When the user asks to save a procedure as a skill or agrees to your suggestion:

1. The name — lowercase Latin letters, digits and hyphens, up to 64 characters, for example `release-notes`.
2. Create `webuza/skills/<name>/SKILL.md`:

```markdown
---
name: <name>
description: When to use it — one phrase; the agent decides from it whether the skill is needed.
id: <name>
title: Title in the memory language
type: skill
status: active
date: YYYY-MM-DD
summary: What the skill does, one line.
---

# Title

The steps of the procedure: what to read, what to do, how to check the result.
```

3. `status: active` — the skill is laid out into copies. A draft is `proposed`, an unneeded one is `retired`: those are not laid out.
4. Run `node .webuza-starter-kit/webuza.mjs skills` and `node .webuza-starter-kit/webuza.mjs index`. Tell the user how to invoke the skill: in Claude Code — `/<name>` or a request in their own words; in Codex — a request in their own words or via the skills list.
5. Record difficulties met while following the skill in `webuza/skills/<name>/journal.md`: it is not copied.

## Script messages

- **Edit in the copy** — the copy was edited by hand. Show the user the difference from the source. A needed edit is moved to the source; then, with the user's consent, `node .webuza-starter-kit/webuza.mjs skills --replace <name>`.
- **Source removed** — remove the copy only with consent: `skills --remove <name>`.
- **Folder without a label** — `.claude/skills/` or `.agents/skills/` already holds someone else's skill with the same name. Leave it alone; suggest another name for the user's skill.
- **Override** — a project skill overrides a global one with the same name. That is fine if intended.
