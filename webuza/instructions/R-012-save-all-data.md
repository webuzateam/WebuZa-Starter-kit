---
id: R-012
title: All meaningful data is kept
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "Git keeps all meaningful project data except secrets; caches and builds per policy."
---

# R-012 — All meaningful data is kept

Sources, documents, data, results and non-reproducible materials are kept. Secrets are always excluded; caches, builds and dependencies follow the decision in the "Project value" section.

## Recommended value

Secrets excluded; caches and builds per policy.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Check before commit.
