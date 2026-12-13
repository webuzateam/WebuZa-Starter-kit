<!-- webuza:generated format=1 — built by a program, do not edit by hand -->

# Index: instructions

- [R-001 — Project files are long-term memory](R-001-memory-in-files.md) — proposed · 2026-12-13 · Project memory is the webuza/ files; chat history is temporary context.
- [R-002 — Status is the single snapshot of state](R-002-status-is-the-snapshot.md) — proposed · 2026-12-13 · `webuza/wiki/status.md` is the single current snapshot: where the project is and what comes next.
- [R-003 — The agent reads memory before working](R-003-read-before-work.md) — proposed · 2026-12-13 · Before working, the agent reads the memory map, the rules and the status.
- [R-004 — Risky actions only with permission](R-004-risky-actions-need-permission.md) — proposed · 2026-12-13 · Deletion, publishing, deploys and external actions only after the user's explicit yes.
- [R-005 — Installing software and dependencies](R-005-installs-need-permission.md) — proposed · 2026-12-13 · Software and dependencies are installed only with the user's permission.
- [R-006 — Project language](R-006-language.md) — proposed · 2026-12-13 · Main language, translations, and the language of code and technical documentation.
- [R-007 — Session log](R-007-session-log.md) — proposed · 2026-12-13 · The outcome of a substantive session is a short entry in `webuza/wiki/log.md`.
- [R-008 — Changelog only for user-visible changes](R-008-changelog.md) — proposed · 2026-12-13 · `CHANGELOG.md` in the root holds only changes visible to the project's users.
- [R-009 — Knowledge base mode](R-009-knowledge-mode.md) — proposed · 2026-12-13 · How the agent writes summaries of materials: Hybrid — after consent, Auto — on its own and reports.
- [R-010 — One repository per project](R-010-one-repository.md) — proposed · 2026-12-13 · One self-contained project — one Git repository.
- [R-011 — Repository visibility](R-011-repository-visibility.md) — proposed · 2026-12-13 · The repository is private; public only by the user's explicit choice.
- [R-012 — All meaningful data is kept](R-012-save-all-data.md) — proposed · 2026-12-13 · Git keeps all meaningful project data except secrets; caches and builds per policy.
- [R-013 — Force push and history rewriting](R-013-no-force-push.md) — proposed · 2026-12-13 · Force push, rebasing published history, deleting branches and tags — only with permission.
- [R-014 — Secrets are excluded and checked](R-014-secrets.md) — proposed · 2026-12-13 · Secrets are excluded by path (`.gitignore`) and checked by content (`preflight.sh`).
- [R-015 — A large file requires a decision](R-015-large-files.md) — proposed · 2026-12-13 · A file at or above the threshold (50 MiB by default) is not committed without the user's decision.
- [R-016 — What to do if checks fail](R-016-failed-checks.md) — proposed · 2026-12-13 · Personal project: save and flag the failure; team or production: do not commit.
- [R-017 — Closing a session permits commit and push](R-017-close-session-push.md) — proposed · 2026-12-13 · `CLOSE SESSION` permits a commit and a regular push only to the agreed `origin`.
- [R-018 — A new agent rebuilds context first](R-018-recover-first.md) — proposed · 2026-12-13 · A new agent or a new chat starts by rebuilding context from files.
- [R-019 — Extensions are documented and reproducible](R-019-extensions.md) — proposed · 2026-12-13 · Skills, plugins and MCP are listed in `webuza/wiki/integrations.md` without secrets.
- [R-020 — A task ends with a verifiable report](R-020-task-report.md) — proposed · 2026-12-13 · Every task ends with a short report per section 9 of `AGENTS.md`.
- [R-021 — Git and GitHub policy](git.md) — proposed · 2026-12-13 · Project Git parameters, commit preparation, push, large files and what to do if a secret leaks.
