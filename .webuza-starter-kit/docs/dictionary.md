# Status glossary

The single Starter Kit glossary: every other file refers to it instead of defining its own terms. This file belongs to Starter Kit and is replaced on upgrade.

## Memory file header

Every file in the `webuza/` sections starts with a header — a block between `---` lines. Header keys and status values are always in English: this is structure for programs. The file text is in the project's memory language (`webuza/memory.yaml`).

```markdown
---
id: R-004
title: Risky actions only with permission
type: rule
status: active
source: confirmed
date: 2026-12-13
summary: Deletion, publishing, deploys and external actions only after the user's explicit "yes".
---
```

| Field | What it is |
|---|---|
| `id` | A permanent number or name, unique within the section, never reused |
| `title` | Title |
| `type` | `rule` in `instructions/`, `decision` in `decisions/`, `page` in `wiki/`, `source` in `raw/`, `skill` in `skills/`, `note` in `starter-kit/` |
| `status` | A status from the tables below |
| `date` | Creation date, `YYYY-MM-DD` |
| `summary` | One "what it is about" line, up to 160 characters. The index line is built from it |
| `source` | Source: required for rules and decisions, optional for the rest |

Optional fields: `updated` (date of the last edit), `tags` (list), `sources` (list of material `id`s from `raw/`), `supersedes` and `superseded_by`, `owner`.

Numbers: rule `R-NNN`, decision `D-NNNN` (file `NNNN-name.md`), material `src-YYYYMMDD-NN`. For a wiki page, a note and a skill, `id` equals the file or folder name.

## Data source

| `source` in the header | Label in text | Meaning |
|---|---|---|
| `confirmed` | `CONFIRMED` | The user explicitly chose or wrote this value |
| `inferred` | `INFERRED` | The agent derived it from project files; a path or short reason is given next to it |
| `default` | `DEFAULT` | A safe recommended Starter Kit value was applied |
| — | `DEFERRED` | The value is unknown; the event to revisit it and the blocked action are recorded |

Labels in text go next to significant values in the project overview, questionnaire and rules. An agent's inference is never called confirmed.

## Rule status

| `status` in the header | How we say it | When |
|---|---|---|
| `active` | Accepted or changed | The rule applies. Only with `source: confirmed`. A changed value is recorded in the "Project value" section |
| `proposed` | Needs decision | Before `APPLY`, and a rule with a deferred decision. If the related action is forbidden until an answer, the "Checkpoint" section says `BLOCKED` and names the action |
| `retired` | Not applicable | The project does not need the rule; the reason is recorded in the file |

The `APPLY` command confirms the final setup summary: the rules from the summary become `active` with `source: confirmed`. Exceptions are the repository owner, name, visibility, `origin` and the first push: they are confirmed separately.

Protective rules (`R-004`, `R-013`) never get the `retired` status.

## Decision status

| `status` in the header | Meaning |
|---|---|
| `proposed` | Proposed: an agent's inference or a temporary safe value |
| `accepted` | Accepted: the user explicitly approved it. Only with `source: confirmed` |
| `rejected` | Rejected |
| `superseded` | Superseded: `superseded_by` in the header holds the number of the new decision |

## Wiki page and material status

| Type | `status` | Meaning |
|---|---|---|
| `wiki/` page | `active` | In force |
| `wiki/` page | `stale` | Outdated; the text links to the page that replaces it. Pages are never deleted |
| `raw/` material | `new` | Saved, not studied yet |
| `raw/` material | `processed` | Studied, summaries are written to the wiki |

## Setup state

`NOT STARTED` → `IN PROGRESS` → `AWAITING APPLY` → `COMPLETE`. Stored in the text of `webuza/starter-kit/questionnaire.md`.

## Readiness level

Exactly one level is used. Stored in `webuza/wiki/status.md`.

| Level | When |
|---|---|
| `NOT READY` | `APPLY` has not been run, or a contradiction prevents safe work |
| `READY FOR INTERNAL WORK` | Setup is applied and protection is active, but the goal or current task still needs clarification |
| `WORKING WITH DEFERRED DECISIONS` | Current work is clear; future or risky actions have explicit checkpoints |
| `FULLY CONFIGURED` | No critical deferred decisions |

The level does not cancel checkpoints: unknown permission for a risky action means "no".
