# Recovering context

Runs on the `RECOVER` command — after losing the chat, switching agent or account, a new clone or a long break.

Rebuild context only from local files. Do not edit files, install dependencies, commit, push or take external actions until the report is ready and the user has confirmed to continue. Building indexes by the script at session start is not a change to memory: it is allowed.

## Recovery order

1. Reads the files in the order of section 2 of `AGENTS.md`: the map `webuza/index.md`, the rules index, the overview, the status — and through the indexes `webuza/instructions/git.md`, `webuza/wiki/integrations.md`, `webuza/wiki/recovery.md`, the latest entries of `webuza/wiki/log.md`, accepted decisions.
2. Checks the project root, `git status`, branch, last commit and `origin`.
3. Checks that required files exist, without revealing secrets, and the result of `node .webuza-starter-kit/webuza.mjs check`.
4. Determines which extensions need installation, trust or authentication.
5. Writes a report before making any changes.

## Reconstruction report

- what the project is, its goal and boundaries;
- current stage, last completed step and open tasks;
- important decisions, risks and blockers;
- readiness level and deferred decisions;
- Git state;
- state of mandatory extensions;
- the first safe next step.

Also state the Starter Kit version from `.webuza-starter-kit/VERSION`.

A deferred question is not an error by itself: check that the related action is blocked and that the event to revisit it is recorded.
