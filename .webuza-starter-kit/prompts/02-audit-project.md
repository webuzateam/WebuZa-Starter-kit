# Project audit

A read-only check. Do not fix what you find without permission — except for an audit inside an already confirmed `APPLY` command.

## Structure

- Starter Kit files sit directly in the root; there is no accidental nested copy of the project.
- Required files exist: `AGENTS.md`, `README.md`, `.gitignore`, `.webuza-starter-kit/VERSION`, `.webuza-starter-kit/config`, `.webuza-starter-kit/preflight.sh`, `.webuza-starter-kit/webuza.mjs`, the flows in `.webuza-starter-kit/prompts/`, the memory `webuza/memory.yaml` and the map `webuza/index.md`.
- Internal links and paths are consistent.
- No system junk; caches and dependencies follow the policy.
- `node .webuza-starter-kit/webuza.mjs check` has no errors; warnings (stale index, material without a sidecar, edit in a skill copy) are listed in the report.
- The session start hooks are in place: `.claude/settings.json`, `.codex/hooks.json`.

## Setup

- The START mode is recorded, the summary applied, all 13 blocks covered.
- Significant data has a source; agent inferences are not marked as confirmed.
- The working language is defined.
- Every deferred question lists the allowed work, the blocked action and the event to revisit it.
- Unknown permission for a dangerous action is treated as "no".
- `README.md` describes the project and does not contradict `webuza/wiki/overview.md` and `webuza/wiki/status.md`.
- The `PROJECT-RULES` section in `AGENTS.md` is filled; the safety sections are unchanged.
- Overview, rules, status and `.webuza-starter-kit/config` do not contradict each other; a rule is `active` only with `source: confirmed`.
- Extensions are listed in `webuza/wiki/integrations.md` or explicitly deferred.

## Git and security

- `.gitignore` excludes the agreed secret paths; `.env.example` is not excluded.
- `.webuza-starter-kit/preflight.sh` runs without `STOP` (if Git is initialized).
- Visibility, `origin` and branch are agreed, or Git actions are explicitly blocked.
- Large files are listed before a commit.

## Handoff score (0–10)

Clarity of the goal; clarity of the boundaries; freshness of the state; visibility of decisions; clarity of the next step; safety; Git readiness; reproducibility of extensions; readiness for a new agent.

## Report

Scores; readiness level (glossary — `.webuza-starter-kit/docs/dictionary.md`); gaps with severity; allowed work; blocked actions; concrete fixes.
