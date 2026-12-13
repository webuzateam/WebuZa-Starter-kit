# Session log entry

An entry is appended to the end of `webuza/wiki/log.md` when a substantive session is closed. Up to 15 lines, outcome only: not a copy of the chat and not terminal output. Empty items are omitted.

```markdown
## YYYY-MM-DD — short topic

- Request: the original task in one line.
- Done: the result.
- Files: the main changed paths.
- Checks: what ran and the result, or why it was skipped.
- Decisions: D-NNNN or "no significant decisions".
- Materials: studied src-… and changed wiki pages.
- Open: questions and blockers.
- Next: one first step for the next session.
```

In January, entries of the previous year move to `webuza/wiki/log/YYYY.md` — a page with a header (`id` — the year, `type: page`).
