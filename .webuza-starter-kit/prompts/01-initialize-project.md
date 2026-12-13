# Setup and apply

## General rules

- Cover all 13 blocks of `webuza/starter-kit/questionnaire.md` in the chosen way. After the first recorded block, set the status to `IN PROGRESS`.
- Every significant value gets a source, every rule a status (glossary — `.webuza-starter-kit/docs/dictionary.md`). Never call an agent's inference confirmed.
- A contradiction that affects safety or the current result is resolved before applying. A low-risk unknown is deferred.
- Unknown permission for a risky action is always "no": the rule stays `proposed`, and its "Checkpoint" section says `BLOCKED` and names the action.
- The memory language is the user's language, unless they chose another one in block 2. It is recorded in `webuza/memory.yaml` (`language`); one language for the whole memory.

## Modes

**Guided.** Ask 3–5 questions at a time, as cards. Show blocks where recommendations suffice as one "accept / change" summary.

**Quick.** Ask only the ★ questions. Fill the rest with safe values and do not hide them in the summary.

**No brief.**

1. Read-only analysis of the structure, README, configurations, sources, documents and Git state.
2. Record only facts with an observable basis (`INFERRED` + path).
3. For reversible internal settings — safe values (`DEFAULT`).
4. Unknowns — `DEFERRED`; permissions for risky actions — `BLOCKED`.
5. Form a working name and description from context and mark them `INFERRED`.
6. Ask a question only for a contradiction that prevents safe setup.

## Final summary

When all blocks are covered:

1. Set the status to `AWAITING APPLY`.
2. Show: the mode; the project passport with sources; accepted and changed rules; deferred decisions and blocked actions; language and Git policy; secret paths; the large file threshold; check commands; the preliminary readiness level.
3. List the files that will be filled, including a full replacement of `README.md`.
4. Warn that creating a repository, publishing and deploying do not happen at this stage.
5. Ask for a separate `APPLY` command.

## After the APPLY command

The command allows writing the configuration into the project files and confirms the final summary. It does not allow creating a repository, publishing, deploying or other external actions.

1. `webuza/memory.yaml` — the memory language, if it differs from `en`. Memory files are written in this language.
2. `webuza/wiki/overview.md` — no invented facts, with sources.
3. `README.md` — **replace it completely** with the project's README: name, what it is, for whom, current stage, structure, how to run and check (mark unknowns as such), links to `webuza/wiki/overview.md`, `webuza/wiki/status.md` and `.webuza-starter-kit/docs/how-it-works.md`. Do not keep the `WebuZa-Starter-kit` heading. You may add the line "This project is managed with WebuZa Starter Kit".
4. Rules in `webuza/instructions/`: in each file, the "Project value" and "Checkpoint" sections; in the header, `status` and `source` per the glossary, `updated` — today. Rules from the summary confirmed by the `APPLY` command become `active` with `source: confirmed`; deferred ones stay `proposed`; unneeded ones become `retired` with a reason. A new project rule is a new file `R-NNN-name.md` with the next free number.
5. `AGENTS.md` — fill only the section between the `PROJECT-RULES` markers: briefly, with links to the rule files; do not remove safety rules.
6. `.gitignore` — add confirmed or discovered secret paths and the decisions on caches and dependencies. Do not add a guessed path without a basis.
7. `.env.example` — variable names only. `webuza/wiki/secrets.md` — a map without values.
8. `.webuza-starter-kit/config` and the table in `webuza/instructions/git.md` — known values; leave unknown ones empty (the script will then block pushes).
9. `webuza/wiki/integrations.md` — discovered or chosen extensions, or an explicit "none found".
10. `webuza/wiki/recovery.md` — additional recovery materials, if any.
11. `webuza/decisions/0001-project-rules-and-structure.md` from the template `.webuza-starter-kit/templates/decision.md` (`id: D-0001`).
12. `webuza/wiki/status.md` — date, mode, readiness level, current work, deferred decisions, blocked actions, next step; `summary` in the header — one line about the state.
13. Questionnaire status `COMPLETE` (means "summary applied", not "everything is known").
14. `node .webuza-starter-kit/webuza.mjs index`, then `node .webuza-starter-kit/webuza.mjs check`: there must be no errors.
15. Audit with `.webuza-starter-kit/prompts/02-audit-project.md`; fix gaps found within the applied summary.
16. `webuza/starter-kit/init-report.md` and `index` again.

## Final report

Project and root; mode; amount of data per source; accepted and changed rules; deferred decisions; blocked actions; audit result; readiness level; what's next — usually a work task or Git setup via `.webuza-starter-kit/prompts/03-setup-git-github.md`.
