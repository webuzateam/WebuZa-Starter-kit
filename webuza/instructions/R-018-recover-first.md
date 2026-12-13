---
id: R-018
title: A new agent rebuilds context first
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "A new agent or a new chat starts by rebuilding context from files."
---

# R-018 — A new agent rebuilds context first

After a lost chat, a change of agent or a long break, the agent first runs `RECOVER` and changes nothing until the report is ready.

## Recommended value

On.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Safe default allowed.
