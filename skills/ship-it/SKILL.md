---
name: ship-it
description: "YOLO fast path for personal projects — commit and push straight to the current branch, no PR."
disable-model-invocation: true
metadata:
  title: "Ship It"
  category: git
  safety: git
---

# Ship It

Fast path for personal projects: commit and push on whatever branch you're on — including `main` or `master`. No new branch, no pull request. Not intended for shared or team repos.

## Context

If a line below still shows a raw `!` command instead of its output, run those commands yourself first.

- Current git status: !`git status`
- Current git diff (staged and unstaged changes): !`git diff HEAD`
- Current branch: !`git branch --show-current`

## Steps

1. **Pre-flight**
   - If the working tree is clean, stop and report.
   - Stop and warn if the diff appears to contain secrets or credentials.
   - Detect the default branch via `git symbolic-ref refs/remotes/origin/HEAD`, upstream tracking, or `main`/`master` — do not assume `main` without checking.
2. **Default branch warning**
   - If on the default branch (`main`, `master`, or detected default), emit a one-line warning (e.g. "Pushing directly to default branch") then continue.
3. **Commit**
   - Stage relevant changes (not unrelated files).
   - Commit with a Conventional Commits message. Use imperative mood, subject max 50 characters. Pass the message via HEREDOC:
     ```bash
     git commit -m "$(cat <<'EOF'
     <type>(<scope>): <subject>

     <body>
     EOF
     )"
     ```
   - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Mark breaking changes with `!` and a `BREAKING CHANGE:` footer.
4. **Push**
   - `git push origin HEAD` (add `-u` if no upstream is set).
   - If push is rejected due to remote updates, report the error — do not force-push unless the user explicitly approves in the same thread.

**Single-turn constraint:** Do all of the above in one agent turn, with no prose before or between tool calls. End with the Output below.

## Safety

- **Git / destructive.** User invocation of this command is approval to commit and push on the current branch.
- Stop and warn if the diff appears to contain secrets or credentials.
- Pushing directly to the default branch is allowed — that is the intended use for personal projects.
- Never force-push unless push is rejected and the user explicitly approves in the same thread.
- Not for shared or team repos — use `/commit-push-pr` instead.

## Output

The commit hash and branch name. No PR, no new branch.
