# WebuZa-Starter-kit

**Проект помнит, даже если чат — нет.** Бесплатная система памяти для проектов с AI-помощниками: цель, правила, решения и текущее состояние хранятся в файлах проекта, в папке `webuza/`, а не в истории чата. Любой агент — Claude Code, Codex, Cursor, Copilot, Gemini CLI — открывает папку и продолжает работу с того места, где вы остановились.

[Сайт](https://starter-kit.webuza.ru/) · [Полная инструкция](https://starter-kit.webuza.ru/guide/) · [Пример заполненного проекта](https://starter-kit.webuza.ru/example/) · [Как это работает — для новичков](.webuza-starter-kit/docs/how-it-works.md) · [English edition](https://github.com/webuzateam/WebuZa-Starter-kit/tree/en)

## Что нужно

- AI-помощник, который читает файлы в папке проекта: Claude Code, Codex, Cursor и другие.
- Node.js 18 или новее: им ставится Starter Kit, и на нём работает скрипт памяти, который собирает индексы и раскладывает ваши скиллы.
- Git — по желанию: память в файлах работает и без него.

## Установка

**Новый проект:**

```bash
npx degit webuzateam/WebuZa-Starter-kit my-project
```

**Существующий проект** — внутри его папки:

```bash
npx degit webuzateam/WebuZa-Starter-kit . --force
```

`--force` разрешает запись в непустую папку: файлы с совпадающими именами будут заменены — это `README.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.claude/settings.json`, `.codex/hooks.json`. Сначала сохраните их копии.

**Без терминала** — скачайте `starter-kit-vX.Y.Z-ru.zip` со страницы [Releases](https://github.com/webuzateam/WebuZa-Starter-kit/releases/latest) и распакуйте содержимое прямо в корень проекта.

Устанавливайте именно так, а не через `git clone`: в архив попадает только Starter Kit, без служебных файлов этого репозитория.

## Быстрый старт

1. Откройте папку проекта в AI-помощнике.
2. Отправьте отдельное сообщение `START` и выберите режим: **с сопровождением**, **быстрый** или **без брифа**.
3. Проверьте итоговую сводку и отправьте `ПРИМЕНИТЬ`. Этот README будет заменён описанием вашего проекта.
4. Работайте. Статью, ссылку или пример для изучения пришлите со словом «изучи» — AI сохранит материал в `webuza/raw/` и запишет выжимку в вики проекта. В конце — отдельное сообщение `ЗАКРЫВАЕМ СЕССИЮ`.
5. Новый чат или другой агент? Отправьте `ВОССТАНОВИТЬ`.

## Команды

| Команда | Что делает |
|---|---|
| `START` | Первый запуск или краткий статус |
| `ПРИМЕНИТЬ` / `APPLY` | Записать сводку настройки в файлы |
| `ЗАКРЫВАЕМ СЕССИЮ` / `CLOSE SESSION` | Обновить память, проверить, commit и push |
| `ВОССТАНОВИТЬ` / `RECOVER` | Восстановить контекст в новом чате или у нового агента |
| `ИЗМЕНИТЬ ПРАВИЛА ПРОЕКТА` / `CHANGE RULES` | Пересмотреть настройки |
| `ОБНОВИТЬ STARTER KIT` / `UPGRADE KIT` | Обновить Starter Kit без потери данных проекта |

Команда срабатывает только отдельным сообщением. В Claude Code те же сценарии доступны как `/kit-start`, `/kit-apply`, `/kit-close`, `/kit-recover`, `/kit-audit`, `/kit-upgrade`.

## Карта файлов

| Путь | Назначение |
|---|---|
| `AGENTS.md` | Единые правила для AI: команды, порядок чтения, границы автономности |
| `CLAUDE.md` | Подключает `AGENTS.md` для Claude Code |
| `webuza/` | **Память проекта.** Вход — карта `webuza/index.md` |
| `webuza/wiki/` | Вики проекта: обзор `overview.md`, статус `status.md`, хронология сессий `log.md`, секреты, расширения, восстановление, выжимки из материалов |
| `webuza/instructions/` | Правила проекта, файл на правило; `git.md` — правила Git |
| `webuza/decisions/` | Важные решения и их причины |
| `webuza/raw/` | Материалы, которые вы даёте изучить |
| `webuza/skills/` | Ваши скиллы; копии для Claude Code и Codex собираются сами |
| `webuza/starter-kit/` | Опрос первого запуска и отчёт настройки |
| `.webuza-starter-kit/` | Внутренности Starter Kit: сценарии, словарь, шаблоны, скрипт памяти `webuza.mjs`, проверка `preflight.sh`, версия и настройки. Заменяются при обновлении, кроме `config` |
| `.claude/` | Команды `/kit-*` и хук начала сессии для Claude Code |
| `.codex/hooks.json` | Хук начала сессии для Codex |
| `.gitignore`, `.env.example` | Исключение секретов из Git; имена переменных без значений |
| `src/` | Рабочие материалы проекта |

Каждый файл в `webuza/` начинается с короткой шапки: номер, название, статус, дата, одна строка «о чём». Из шапок скрипт собирает индексы `index.md`: по ним AI находит нужное правило или решение, не перебирая папку.

## Безопасность по умолчанию

- Удаление, публикация, deploy, смена remote или видимости, force push — только с вашего явного разрешения.
- Секреты не попадают в Git: `.gitignore` защищает по пути, `.webuza-starter-kit/preflight.sh` — по содержимому.
- Репозиторий проекта по умолчанию приватный; публичный — только по вашему выбору.
- AI не выдаёт догадки за факты: у каждого значимого значения указан источник.
- Данные проекта никуда не отправляются. Раз в сутки скрипт проверяет, вышла ли новая версия Starter Kit (читает номер релиза на GitHub), и только сообщает об этом. Выключить — `update_check=off` в `.webuza-starter-kit/config`.

## Обратная связь и лицензия

Вопросы, ошибки и предложения — в [issues](https://github.com/webuzateam/WebuZa-Starter-kit/issues). Уязвимости сообщайте приватно по [SECURITY](https://github.com/webuzateam/WebuZa-Starter-kit/blob/main/.github/SECURITY.md).

Лицензия [MIT](https://github.com/webuzateam/WebuZa-Starter-kit/blob/main/LICENSE) (копия — `.webuza-starter-kit/LICENSE`): используйте бесплатно, в том числе в коммерческих проектах. Версия — `.webuza-starter-kit/VERSION`.

---

## English

**WebuZa-Starter-kit** keeps your AI project's memory in plain files in the `webuza/` folder — goals, rules, decisions and current status — instead of a chat history. Any coding agent that reads `AGENTS.md` (Claude Code, Codex, Cursor, Copilot, Gemini CLI…) can pick up exactly where you left off.

This is the Russian edition. **The English edition lives in the [`en` branch](https://github.com/webuzateam/WebuZa-Starter-kit/tree/en):**

```bash
npx degit webuzateam/WebuZa-Starter-kit#en my-project
```

Open the folder in your AI assistant and send `START`. Website in English: [starter-kit.webuza.ru/en/](https://starter-kit.webuza.ru/en/).

Safe by default: deletion, publishing, remote changes and force pushes always require your explicit approval; `.webuza-starter-kit/preflight.sh` blocks commits that contain secrets or oversized files. Licensed under MIT.
