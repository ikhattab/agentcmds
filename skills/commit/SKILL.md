---
name: commit
description: "Write a Conventional Commit message from the current diff. Text only — you commit."
disable-model-invocation: true
metadata:
  title: "Write Commit Message"
  category: git
  safety: read-only
---

# Write Commit Message

Write a commit message for the current changes. Like the sparkle button in your editor's commit box (Cursor, VS Code): generate text only, the user commits. Want the agent to commit, push, and open a PR too? Use `/commit-push-pr`.

## Steps

1. **Read the diff** — use the staged diff (`git diff --cached`). If nothing is staged, use `git diff` and say the message covers unstaged changes.
2. **Match the repo's convention** — skim `git log --oneline -20`. If history uses Conventional Commits (or there is no clear convention), use the format below. If it uses another style (ticket prefixes, sentence case), follow that instead.
3. **Write the message**:

   ```
   <type>(<scope>): <subject>

   [body: what changed and why, wrapped at 72 characters]

   [footer: BREAKING CHANGE: ..., Closes #123]
   ```

   - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`
   - Scope: the area touched (`auth`, `button`, `deps`). Omit it if the change spans the codebase.
   - Subject: imperative mood ("add", not "added"), max 50 characters, no trailing period.
   - Body: explain what and why, not how. Skip it for trivial changes.
   - Breaking changes: add `!` after the type or scope (`feat(api)!: ...`) and a `BREAKING CHANGE:` footer.
   - Reference issue numbers only when they appear in the branch name, diff, or conversation.

4. **Split if needed** — if the diff mixes unrelated changes, say so and suggest one message per logical commit.

Example:

```
fix(cart): keep quantity when switching variants

Variant changes reset the line item, dropping the user's quantity.
Carry it over and clamp to the new variant's stock.

Closes #412
```

## Safety

- **Read-only.** Output the commit message only. Do not stage changes, run `git add`, or run `git commit` unless the user explicitly asks in the same thread.
- Stop and warn if the diff appears to contain secrets or credentials.

## Output

The commit message in a single code block, ready to paste.
