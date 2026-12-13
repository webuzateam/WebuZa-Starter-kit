---
id: R-013
title: Force push and history rewriting
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "Force push, rebasing published history, deleting branches and tags — only with permission."
---

# R-013 — Force push and history rewriting

Force push, rewriting published history, deleting branches and tags, changing `origin` — only with the user's explicit permission. A protective rule: cannot be disabled.

## Recommended value

Forbidden without permission.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Unknown means "no".
