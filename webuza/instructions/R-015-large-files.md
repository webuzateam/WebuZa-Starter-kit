---
id: R-015
title: A large file requires a decision
type: rule
status: proposed
source: default
date: 2026-12-13
summary: "A file at or above the threshold (50 MiB by default) is not committed without the user's decision."
---

# R-015 — A large file requires a decision

`preflight.sh` stops a commit with a file at or above the threshold from `.webuza-starter-kit/config`. The agent shows the options: plain Git, Git LFS, compression, splitting, external storage, exclusion.

## Recommended value

From 50 MiB.

## Project value

Set during `START`. A changed value is recorded here together with the reason and consequences.

## Checkpoint

Check before commit.
