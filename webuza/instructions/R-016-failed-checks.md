---
id: R-016
title: What to do if checks fail
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "Personal project: save and flag the failure; team or production: do not commit."
---

# R-016 — What to do if checks fail

If project checks fail when a session is closed, the agent follows the project value and names the failed check in the report.

## Recommended value

Personal project: save and flag the failure; team/production: do not commit.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Set during `START`.
