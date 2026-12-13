---
id: R-014
title: Secrets are excluded and checked
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "Secrets are excluded by path (`.gitignore`) and checked by content (`preflight.sh`)."
---

# R-014 — Secrets are excluded and checked

Secret paths go to `.gitignore`; `.webuza-starter-kit/preflight.sh` checks file contents before a commit. Secret values are never shown or written; the map is `webuza/wiki/secrets.md`.

## Recommended value

`.gitignore` + `.webuza-starter-kit/preflight.sh`.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Check before commit.
