---
id: recovery
title: Project recovery
type: page
status: active
date: 2026-12-13
summary: "What Git does not keep, the second copy and the last recovery drill."
---

# Project recovery

Recovery specifics of this project. The general order and report — `.webuza-starter-kit/prompts/07-recovery.md` (the `RECOVER` command).

## What Git keeps

The remote repository keeps everything that is added, committed and pushed: by project policy that is all meaningful data except secrets and files for which other storage was chosen. Git does not store empty folders, so the `webuza/` sections hold `index.md` indexes.

## What Git does not keep

- Secrets from `.gitignore` — their values live in the user's secure storage, the map is `webuza/wiki/secrets.md`.
- Uncommitted changes and unpushed commits.
- Files the user chose to store separately, and materials outside the project root.
- Installed plugins, global skills (`~/.webuza/skills/`), global MCP settings, OAuth sessions and tokens — their recovery is described in `webuza/wiki/integrations.md`.
- Personal and temporary Starter Kit files in `.webuza-starter-kit/local/`.

## Second copy

A second independent copy (cloud, external drive) is set up only by the user's decision and is described here after setup.

## Recovery drill

After the first setup and major structural changes: clone the repository into a separate folder, restore secrets safely, run the checks from `webuza/wiki/overview.md` and `webuza/wiki/integrations.md`, and ask a new agent to run `RECOVER`.

The drill succeeds if the new agent, without the old chat, explains the project, names the important files and proposes a correct next step.

Last successful drill: not performed yet.
