---
id: init-report
title: Initialization report
type: note
status: active
date: 2026-12-13
summary: "Created after APPLY: what the project started with, deferred decisions and the audit result."
---

# Initialization report

Status: **NOT CREATED** — created after `APPLY`.

The report confirms what the project started with. It does not hide deferred decisions and never turns unknown permission into consent. Status glossary — `.webuza-starter-kit/docs/dictionary.md`.

## Project

- Name: —
- Root folder: —
- Starter Kit version: —
- START mode: —
- Readiness level: **NOT READY**

## Data sources

| Source | Number of significant values |
|---|---|
| `CONFIRMED` | 0 |
| `INFERRED` | 0 |
| `DEFAULT` | 0 |
| `DEFERRED` | 0 |

## Rules

| Status | Count |
|---|---|
| `active` — accepted or changed | 0 |
| `proposed` — needs decision | 0 |
| `retired` — not applicable | 0 |
| of them with a `BLOCKED` checkpoint | 0 |

## Readiness checks

| Check | Result |
|---|---|
| Mode chosen, summary applied, 13 blocks covered | No |
| Significant data has a source | No |
| `README.md` describes the project, not Starter Kit | No |
| Working language defined | No |
| Contradictions that block work resolved | No |
| Deferred decisions and blocked actions listed | No |
| Secret paths and `.gitignore` configured | No |
| `.webuza-starter-kit/config` filled or Git actions blocked | No |
| Memory indexes built, `webuza.mjs check` without errors | No |
| Extension register filled or explicitly deferred | No |
| Recovery order accepted | No |

## Deferred decisions

Filled after `APPLY`: question, reason, allowed work, blocked action, event to revisit.

## Audit

Filled with the result of `.webuza-starter-kit/prompts/02-audit-project.md`.

## Result

**PROJECT NOT READY. SEND `START`.**
