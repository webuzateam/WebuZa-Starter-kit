# How it works — an explanation for beginners

This document explains AI Project Starter Kit in plain words. No programming knowledge is needed.

## The problem it solves

When you work on a project with an AI assistant (ChatGPT, Claude, Codex, Cursor and others), every agreement lives **in the chat window**: what we are building, which decisions were made, what is done, what comes next.

And a chat is an unreliable place:

- it ends, or "forgets" the beginning when it gets too long;
- it can be closed or lost by accident;
- a new chat, another AI or another account knows nothing about the project;
- a month later you won't remember why you did things a certain way.

So you have to explain everything again and again, and the AI sometimes "fills in" things that never happened.

## The idea in one sentence

**The project's memory lives not in the chat but in ordinary files inside the project folder.** Any AI assistant reads these files and immediately understands where you stopped.

## An analogy: the ship's log

Picture a ship whose captains keep changing. Each new captain knows nothing of what happened before. But on the bridge lies a **ship's log**: the course, the rules, important events, where the ship is now and where it is going next. The new captain opens the log and five minutes later is steering the ship onward.

Starter Kit is that ship's log for your project, and AI assistants are the changing captains.

## What's in the folder

```text
my-project/
├── README.md        ← the "cover": what this project is (for people)
├── AGENTS.md        ← rules for the AI: what is allowed and what is not
├── webuza/          ← the project's memory
│   ├── index.md         the memory map — the AI reads it first
│   ├── wiki/            overview (the "passport"), status (the "bookmark"), session diary, summaries of materials
│   ├── instructions/    agreed working rules, one file per rule
│   ├── decisions/       why important decisions were made
│   ├── raw/             materials you gave to study
│   └── skills/          your skills — ready-made procedures for the AI
├── .webuza-starter-kit/ ← Starter Kit internals: flows for the AI, scripts, settings
└── src/             ← your main work: code, texts, data
```

Only three files really matter:

| File | Question it answers |
|---|---|
| `AGENTS.md` | "How do we work here and what is forbidden?" |
| `webuza/wiki/overview.md` | "What are we building and why?" |
| `webuza/wiki/status.md` | "Where did we stop and what's next?" |

Every memory folder holds a table of contents, `index.md`. A script builds it when work starts, so the AI finds the right rule or decision at once instead of going through every file. The script needs Node.js — the same one you used to install Starter Kit.

## How to use it: five steps

### 1. Copy Starter Kit into your project folder

The files must sit directly in the folder's root, without an extra nested folder.

### 2. Open the folder in your AI assistant and type `START`

One word, as a separate message. The AI briefly explains the system and offers a setup mode:

- **Guided** (recommended) — the AI asks clear questions with answer options, like a quiz. You can answer any question with "don't know, decide later".
- **Quick** — only 7 key questions; the rest is filled with safe settings.
- **No brief** — the AI studies the folder itself and proposes settings. Handy if the project already exists.

### 3. Check the summary and type `APPLY`

The AI shows the result: what it understood about the project and which rules it proposes. Nothing changes until you type `APPLY`. After that, the AI fills the memory files and the project is ready to work.

### 4. Work as usual

Just give the AI tasks. It reads the memory files before working and adds the important things to them: new decisions, agreements, changes.

Want the AI to dig into an article, document or example? Send the file or a link and write "study this". The AI saves the material, writes a summary and connects it with what has already been studied. Then you can ask questions — the AI answers from the knowledge base with links to the materials. By default it shows the summary and writes it only after you agree.

### 5. At the end, type `CLOSE SESSION`

The AI updates the "bookmark" (`status.md`), writes a short entry in the diary (`log.md`), asks whether something that kept repeating should become a rule, checks that no passwords or oversized files slipped into the save, and saves everything to Git (if it is set up).

Next time — even in a new chat or with another AI — work continues from the same place.

## The main commands

| Command | When to type it | What happens |
|---|---|---|
| `START` | The first time, or to see the status | Setup or a short project summary |
| `APPLY` | After the setup summary | The AI writes the settings into the files |
| `CLOSE SESSION` | At the end of work | Memory update, checks and saving to Git |
| `RECOVER` | New chat, another AI, a long break | The AI reads the files and tells you where the project stopped |

A command fires only when written **as a separate message**.

## What Git is and why it's here

**Git** is a "time machine" for a folder: it remembers every saved version of the files. **GitHub** is a website where that history is stored online. If your computer breaks, you can download the project back with its full history.

Starter Kit sets Git up so that:

- everything important is saved: texts, code, documents, results;
- **passwords and keys are never saved** — they stay only with you;
- the repository is **private** by default, i.e. visible only to you. You can make it public, but only by your explicit decision.

If you don't need Git yet, that's fine: memory in files works without it.

## How the AI is protected from mistakes

The AI can do a lot on its own, but some actions **always** require your "yes":

- deleting files;
- publishing anything or sending data outside;
- changing where the project is stored on GitHub or making it public;
- rewriting the history of changes.

Before every save to Git, an automatic check runs (`.webuza-starter-kit/preflight.sh`). It looks for passwords and keys and for oversized files, and checks that the save goes where you agreed. If something is wrong, the save stops and the AI asks you.

When the AI doesn't know something, it doesn't make it up but marks it: "I inferred this", "this is a default value" or "this is deferred until you decide".

## FAQ

**Do I need to know how to code?** No. Starter Kit works for any project: code, texts, research, design, business tasks.

**Which AI does it work with?** Any assistant that can read files in the project folder: Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and others. `AGENTS.md` is the common file name for AI instructions.

**What is the session start hook?** A short command the AI app runs by itself when you open the project: rebuild the memory's tables of contents, check the memory and lay out the skills. In Claude Code it works right away. On first launch Codex asks whether you trust the project and its hooks — answer yes if the folder is yours. If the hook did not run, or the app does not support hooks, the AI runs the command itself, following the rule in `AGENTS.md`.

**What if the chat is gone?** Open the folder in a new chat (or another AI) and type `RECOVER`.

**Can I change the rules later?** Yes: the `CHANGE RULES` command.

**How do I learn about a new version?** Once a day, when work starts, the script checks whether a new version is out, and the AI tells you. It does not update anything itself. No project data is sent during the check; you can turn it off with the line `update_check=off` in `.webuza-starter-kit/config`.

**How do I update Starter Kit?** The `UPGRADE KIT` command. Your project data is not overwritten.

**Can I teach the AI my own procedure?** Yes: ask it to save the procedure as a skill. It goes to `webuza/skills/`, and copies for Claude Code and Codex appear automatically.

**Where can I see a filled example?** On the website: https://starter-kit.webuza.ru/en/example/ — the full guide is at https://starter-kit.webuza.ru/en/guide/
