# Closing a session

Runs on the separate `CLOSE SESSION` command. The command grants advance permission to update memory, run checks, create a commit and do a regular push to the agreed `origin` — within the boundaries of section 8 of `AGENTS.md`.

## 1. Update memory

- `webuza/wiki/status.md`: date, result, readiness level, deferred decisions, blocked actions, next step; `summary` and `updated` in the header. Up to 60 lines.
- An entry at the end of `webuza/wiki/log.md` following `.webuza-starter-kit/templates/log-entry.md` — if the work was substantive. Up to 15 lines; studied materials and changed wiki pages go under "Materials".
- `CHANGELOG.md`, decisions, rules, `webuza/wiki/recovery.md`, `webuza/wiki/integrations.md` — only if what they describe has changed.
- Did something repeat in this session (the same request, correction, check)? Ask the user: "This kept repeating — make it a rule?" If they agree — a new file in `webuza/instructions/`; if not — nothing.

## 2. Checks

- `node .webuza-starter-kit/webuza.mjs index`, then `node .webuza-starter-kit/webuza.mjs check`. Fix header errors; put warnings in the report, they do not block a commit. If there is no Node.js — say so in the report.
- Run the agreed project checks and record the result.
- If checks fail — follow rule `R-016` (`webuza/instructions/R-016-failed-checks.md`).

## 3. Preflight

If Git is not set up — finish with the report and suggest `.webuza-starter-kit/prompts/03-setup-git-github.md`.

If there is no remote repository yet (`origin` is not set and `remote` in `.webuza-starter-kit/config` is empty), the project lives only on this computer. Run `.webuza-starter-kit/preflight.sh` without `--push`, make only a local commit in section 4 and skip the push. In the report, remind the user there is no copy outside this computer and suggest `03-setup-git-github.md`.

1. `.webuza-starter-kit/preflight.sh --push` (with no remote repository — without `--push`).
2. `STOP` — stop. Show paths and reasons (without secret values) and the options.
3. `WARN` — assess and mention it in the report.
4. Separately check that no deferred decision blocks the commit or push. Never close a checkpoint by an agent's assumption.

## 4. Commit and push

1. Add all meaningful changes per the Git policy.
2. `git diff --cached --stat` and `git diff --cached --check`.
3. `.webuza-starter-kit/preflight.sh --staged` — a final check of the staged set.
4. No changes — do not create a commit.
5. A meaningful commit message.
6. A regular push (with no remote repository — skip it). Rejected, conflict, diverged history, authentication needed — stop and report; never force push.
7. Check the commit, branch, remote and a clean working tree.

## 5. Report

1. What is complete.
2. Which memory documents were updated.
3. Which files were added, changed, deleted.
4. Checks: passed / failed.
5. Preflight result (secrets, large files, remote, visibility).
6. Branch, remote, commit, push.
7. Readiness level, deferred decisions, the first next step.
