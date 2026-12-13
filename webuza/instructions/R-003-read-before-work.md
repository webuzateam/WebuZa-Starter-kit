---
id: R-003
title: The agent reads memory before working
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "Before working, the agent reads the memory map, the rules and the status."
---

# R-003 — The agent reads memory before working

Before working, the agent reads `AGENTS.md`, the map `webuza/index.md`, the rules index and `webuza/wiki/status.md`.

## Recommended value

On.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Set during `START`.
