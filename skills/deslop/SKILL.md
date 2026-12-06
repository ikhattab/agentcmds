---
name: deslop
description: "Strip AI slop from your branch — stray comments, needless try/catch, any-casts — and match the file's style."
disable-model-invocation: true
metadata:
  title: "Remove AI Code Slop"
  category: quality
  safety: broad
---

# Remove AI Code Slop

Find code on the current branch that a careful human on this team wouldn't have written, and remove it. Only touches lines this branch introduced. Want a full review instead of a cleanup? Use `/review-branch`.

## Steps

1. **Get the branch diff** — detect the base branch via `git symbolic-ref refs/remotes/origin/HEAD`, upstream tracking, or `main`/`master` (do not assume `main` without checking), then read `git diff <base>...HEAD`.
2. **Look for slop** in the added lines, judged against the rest of the file:
   - Comments that restate the code (`// increment counter`), narrate the change (`// updated to use new API`), or don't match the file's comment density
   - `try`/`catch` or null checks around trusted, already-validated code paths
   - Casts to `any`, `as unknown as T`, and `as` assertions that the types don't need
   - Leftover `console.log`, debug flags, and commented-out code
   - Single-use helpers and wrappers that add indirection without reuse
   - Defensive defaults that hide bugs (`?? []` on values that can't be undefined)
   - Naming, formatting, or patterns inconsistent with the surrounding file
3. **Plan** — list each planned removal with `file:line` and a few words on why.
4. **Edit** — remove or simplify. Keep behavior identical.
5. **Verify** — run the project's `lint`, `typecheck`, and `test` scripts when they exist. Revert any removal that breaks them.

## Safety

- Before editing: **list planned removals** and which files will change.
- If changes span more than three files, wait for explicit approval before editing.
- Only edit lines introduced on this branch. Don't "fix" pre-existing code.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

A 1–3 sentence summary of what you removed, plus verification results.
