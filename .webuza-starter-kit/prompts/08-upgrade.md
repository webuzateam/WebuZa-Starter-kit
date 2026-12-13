# Upgrading Starter Kit

Runs on the `UPGRADE KIT` command. The goal is to get the new version of rules and flows without losing a single piece of project data. The script reports a new version at session start, but updates nothing: upgrading happens only with this command and with the user's consent.

## 1. Preparation (change nothing)

1. The current version — `.webuza-starter-kit/VERSION`. The latest one can be checked with `node .webuza-starter-kit/webuza.mjs update-check`.
2. The working tree is clean. If not — suggest `CLOSE SESSION` first.
3. Ask the user for the source of the new version: a release archive from GitHub or `npx degit webuzateam/WebuZa-Starter-kit#en <temporary folder>` (downloading — with permission). The Russian edition is `npx degit webuzateam/WebuZa-Starter-kit`; the language of the current installation is recorded in `.webuza-starter-kit/LANGUAGE`. Unpack into a **temporary folder outside the project**.
4. Read the Starter Kit [CHANGELOG](https://github.com/webuzateam/WebuZa-Starter-kit/blob/main/CHANGELOG.md) or compare the files, and show the user what will change.
5. Compare the memory format: `format` in `webuza/memory.yaml` of the project and of the new version. If the new version's is higher, the upgrade includes a memory migration — its plan is shown separately and it runs after a backup.

## 2. Who owns each file

| Files | Owned by | What to do |
|---|---|---|
| `.webuza-starter-kit/` (except `config` and `local/`), `.claude/commands/kit-*.md`, `CLAUDE.md` | Starter Kit | Replace with the new version after showing the differences |
| `AGENTS.md` | Mixed | Take the new version, carry over the content between the `PROJECT-RULES` markers unchanged |
| `.gitignore`, `.env.example`, `.webuza-starter-kit/config` | Mixed | Add new Starter Kit lines and keys, keep project values |
| `.claude/settings.json`, `.codex/hooks.json` | Mixed | Update only the Starter Kit hook (the `webuza.mjs start` command), keep the other settings |
| `webuza/instructions/`, `webuza/starter-kit/questionnaire.md` | Project | Never overwrite. If the new version has new rules or questions — show them and offer to add them |
| `webuza/` as a whole, `README.md`, `CHANGELOG.md`, `src/`, `docs/`, skill copies in `.claude/skills/`, `.agents/skills/` and everything else | Project | Never overwrite. If a section or file from the new version is missing in the project — copy it |

## 3. Applying

Show the plan: which files are replaced, which are merged, which new rules are proposed. Apply only after explicit confirmation. Then:

1. Update `.webuza-starter-kit/VERSION`.
2. `node .webuza-starter-kit/webuza.mjs start` — indexes, memory check, skills.
3. Run the audit `.webuza-starter-kit/prompts/02-audit-project.md`.
4. Record the upgrade in `webuza/wiki/status.md`; for significant rule changes, create a decision in `webuza/decisions/`.
5. Delete the temporary folder with the new version.

Commit — with the `CLOSE SESSION` command.

## 4. Moving from version 1.x

In 1.x, memory lived in `docs/`, `logs/`, `knowledge/`, and the flows in `prompts/` and `.starter-kit/`. Version 2.0 keeps memory in a single `webuza/` folder. The move happens only with the user's consent and after a backup of these folders (an archive next to the project).

| Was | Now |
|---|---|
| `docs/STATUS.md`, `docs/PROJECT_CONTEXT.md` | `webuza/wiki/status.md`, `webuza/wiki/overview.md` |
| `docs/PROJECT_POLICY.md` | one file per rule in `webuza/instructions/`; the glossary — in `.webuza-starter-kit/docs/dictionary.md` |
| `docs/GIT_POLICY.md` | `webuza/instructions/git.md` |
| `docs/decisions/NNNN-*.md` | `webuza/decisions/NNNN-*.md` |
| `docs/SECRETS.md`, `docs/INTEGRATIONS.md`, `docs/RECOVERY.md` | `webuza/wiki/secrets.md`, `webuza/wiki/integrations.md`, `webuza/wiki/recovery.md` |
| `docs/PROJECT_QUESTIONNAIRE.md`, `docs/INITIALIZATION_REPORT.md` | `webuza/starter-kit/questionnaire.md`, `webuza/starter-kit/init-report.md` |
| `docs/CHANGELOG.md` | `CHANGELOG.md` in the root |
| `logs/sessions/*.md` | entries of up to 15 lines in `webuza/wiki/log.md` |
| `knowledge/sources/` | `webuza/raw/` |
| `knowledge/*.md` | `webuza/wiki/` pages |
| `prompts/`, `.starter-kit/` | `.webuza-starter-kit/` |
| `outputs/` | stays as an ordinary project folder |

Add a header to every moved file in `webuza/`; `source` of rules and decisions comes from the old `CONFIRMED` / `INFERRED` / `DEFAULT` label. Then `webuza/memory.yaml`, `node .webuza-starter-kit/webuza.mjs index` and `check`. Rollback — unpack the backup and delete `webuza/` and `.webuza-starter-kit/`.
