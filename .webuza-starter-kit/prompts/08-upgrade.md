# Обновление Starter Kit

Запускается командой `ОБНОВИТЬ STARTER KIT` (`UPGRADE KIT`). Цель — получить новую версию правил и сценариев, не потеряв ни одного данного проекта. Скрипт сам сообщает в начале сессии, что вышла новая версия, но ничего не обновляет: обновление — только по этой команде и с согласия пользователя.

## 1. Подготовка (ничего не меняя)

1. Текущая версия — `.webuza-starter-kit/VERSION`. Последнюю можно узнать командой `node .webuza-starter-kit/webuza.mjs update-check`.
2. Рабочее дерево чистое. Если нет — предложи сначала `ЗАКРЫВАЕМ СЕССИЮ`.
3. Узнай у пользователя источник новой версии: архив релиза с GitHub или команда `npx degit webuzateam/WebuZa-Starter-kit <временная папка>` (скачивание — с разрешения). Версия на английском — `npx degit webuzateam/WebuZa-Starter-kit#en`; язык текущей установки записан в `.webuza-starter-kit/LANGUAGE`. Распакуй во **временную папку вне проекта**.
4. Прочитай [CHANGELOG](https://github.com/webuzateam/WebuZa-Starter-kit/blob/main/CHANGELOG.md) Starter Kit или сравни файлы и покажи пользователю, что изменится.
5. Сравни формат памяти: `format` в `webuza/memory.yaml` проекта и новой версии. Если в новой версии он больше, обновление включает миграцию памяти — её план показывается отдельно, выполняется после резервной копии.

## 2. Кому принадлежит файл

| Файлы | Принадлежат | Что делать |
|---|---|---|
| `.webuza-starter-kit/` (кроме `config` и `local/`), `.claude/commands/kit-*.md`, `CLAUDE.md` | Starter Kit | Заменить новой версией после показа различий |
| `AGENTS.md` | Смешанный | Взять новую версию, перенести без изменений содержимое между маркерами `PROJECT-RULES` |
| `.gitignore`, `.env.example`, `.webuza-starter-kit/config` | Смешанный | Добавить новые строки и ключи Starter Kit, значения проекта сохранить |
| `.claude/settings.json`, `.codex/hooks.json` | Смешанный | Обновить только хук Starter Kit (команда `webuza.mjs start`), остальные настройки сохранить |
| `webuza/instructions/`, `webuza/starter-kit/questionnaire.md` | Проект | Не перезаписывать. Если в новой версии появились новые правила или вопросы — показать и предложить добавить |
| `webuza/` целиком, `README.md`, `CHANGELOG.md`, `src/`, `docs/`, копии скиллов `.claude/skills/`, `.agents/skills/` и всё прочее | Проект | Никогда не перезаписывать. Если раздела или файла из новой версии в проекте ещё нет — скопировать |

## 3. Применение

Покажи план: какие файлы заменяются, какие объединяются, какие новые правила предлагается добавить. Применяй только после явного подтверждения. Затем:

1. Обнови `.webuza-starter-kit/VERSION`.
2. `node .webuza-starter-kit/webuza.mjs start` — индексы, проверка памяти, скиллы.
3. Запусти аудит `.webuza-starter-kit/prompts/02-audit-project.md`.
4. Запиши обновление в `webuza/wiki/status.md`; при существенных изменениях правил создай решение в `webuza/decisions/`.
5. Удали временную папку с новой версией.

Commit — по команде `ЗАКРЫВАЕМ СЕССИЮ`.

## 4. Переход с версии 1.x

В 1.x память лежала в `docs/`, `logs/`, `knowledge/`, а сценарии — в `prompts/` и `.starter-kit/`. Версия 2.0 хранит память в одной папке `webuza/`. Перенос — только с согласия пользователя и после резервной копии этих папок (архив рядом с проектом).

| Было | Стало |
|---|---|
| `docs/STATUS.md`, `docs/PROJECT_CONTEXT.md` | `webuza/wiki/status.md`, `webuza/wiki/overview.md` |
| `docs/PROJECT_POLICY.md` | файл на правило в `webuza/instructions/`; словарь — в `.webuza-starter-kit/docs/dictionary.md` |
| `docs/GIT_POLICY.md` | `webuza/instructions/git.md` |
| `docs/decisions/NNNN-*.md` | `webuza/decisions/NNNN-*.md` |
| `docs/SECRETS.md`, `docs/INTEGRATIONS.md`, `docs/RECOVERY.md` | `webuza/wiki/secrets.md`, `webuza/wiki/integrations.md`, `webuza/wiki/recovery.md` |
| `docs/PROJECT_QUESTIONNAIRE.md`, `docs/INITIALIZATION_REPORT.md` | `webuza/starter-kit/questionnaire.md`, `webuza/starter-kit/init-report.md` |
| `docs/CHANGELOG.md` | `CHANGELOG.md` в корне |
| `logs/sessions/*.md` | записи до 15 строк в `webuza/wiki/log.md` |
| `knowledge/sources/` | `webuza/raw/` |
| `knowledge/*.md` | страницы `webuza/wiki/` |
| `prompts/`, `.starter-kit/` | `.webuza-starter-kit/` |
| `outputs/` | остаётся как обычная папка проекта |

Каждому перенесённому файлу в `webuza/` допиши шапку; `source` у правил и решений — из старой пометки `ПОДТВЕРЖДЕНО` / `ВЫВЕДЕНО` / `ПО УМОЛЧАНИЮ`. Затем `webuza/memory.yaml`, `node .webuza-starter-kit/webuza.mjs index` и `check`. Откат — распаковать резервную копию и удалить `webuza/` и `.webuza-starter-kit/`.
