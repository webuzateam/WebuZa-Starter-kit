---
id: R-017
title: Closing a session permits commit and push
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "`CLOSE SESSION` permits a commit and a regular push only to the agreed `origin`."
---

# R-017 — Closing a session permits commit and push

The command works within section 8 of `AGENTS.md`: only a regular push to the agreed `origin` and branch, no force push, deletion or remote change.

## Recommended value

Only to the agreed `origin`.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Confirm before the first push.
