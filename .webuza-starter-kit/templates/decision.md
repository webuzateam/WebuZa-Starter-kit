---
id: D-NNNN
title: Short decision title
type: decision
status: proposed
source: inferred
date: YYYY-MM-DD
summary: One line — what was chosen.
---

# D-NNNN — Short decision title

File: `webuza/decisions/NNNN-short-name.md`, the number is the next free one and is never reused. Owner: project owner.

`status: accepted` — only for a decision the user explicitly approved (`source: confirmed`). An agent's inference or a safe temporary value is recorded as `proposed`. A changed decision is not deleted: a new one is created with `supersedes: D-NNNN`, and the old one gets `status: superseded` and `superseded_by`. Glossary — `.webuza-starter-kit/docs/dictionary.md`.

## Context

What forced the decision?

## Decision

What exactly was chosen?

## Options considered

Which alternatives existed and why didn't they fit?

## Consequences

What becomes easier, harder or riskier? Which work is allowed and which action stays blocked until confirmed?

## Rollback or replacement

How to undo the decision or switch to another option?
