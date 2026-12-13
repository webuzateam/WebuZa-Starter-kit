# Material to study

Materials the user gives to study are kept in `webuza/raw/`. The procedure is `.webuza-starter-kit/prompts/09-knowledge.md`.

**Text or a web page** — the file `webuza/raw/src-YYYYMMDD-NN.md`: a header, then the text of the material unchanged.

```markdown
---
id: src-YYYYMMDD-NN
title: Material title
type: source
status: new
date: YYYY-MM-DD
summary: One line — what the material is about.
url: page address, if this is a copy from the web
---

The text of the material, unchanged.
```

**A file in another format** (PDF, image, spreadsheet) — the file itself `webuza/raw/src-YYYYMMDD-NN-short-name.<extension>` and next to it a sidecar file `<same name>.<extension>.md` with the same header. The sidecar goes into the index.

- The number `NN` is the next free one for that date, starting from `01`.
- The agent never changes the text of a material: it is the original. Only `status` in the header changes: `new` → `processed` after studying.
- Do not put secrets, passwords or personal data in `raw/`. `.webuza-starter-kit/preflight.sh` checks for them before every commit.
