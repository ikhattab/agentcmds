---
name: commit-push-pr
description: "Commit changes, push a feature branch, and open a GitHub pull request."
disable-model-invocation: true
metadata:
  title: "Commit, Push & PR"
  category: git
  safety: git
---

# Commit, Push & PR

Team workflow in one step: commit your changes, push a feature branch, and open a GitHub pull request. If you're on the default branch, it creates a descriptively named feature branch first. Already committed? Use `/create-pr`. Only need the message? Use `/commit`.

## Context

- Current git status: !`git status`
- Current git diff (staged and unstaged changes): !`git diff HEAD`
- Current branch: !`git branch --show-current`

## Steps

1. **Pre-flight**
   - If the working tree is clean, stop and report.
   - Stop and warn if the diff appears to contain secrets or credentials.
   - Detect the default branch via `git symbolic-ref refs/remotes/origin/HEAD`, upstream tracking, or `main`/`master` — do not assume `main` without checking.
2. **Branch**
   - If on the default branch, create a descriptively named feature branch (e.g. `feat/short-summary`, `fix/issue-name`, `chore/deps-bump`) before committing.
   - If already on a feature branch, stay on it.
3. **Commit**
   - Stage relevant changes by path (not unrelated files, never `git add -A` blindly).
   - Commit with a Conventional Commits message: imperative mood, subject max 50 characters. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Mark breaking changes with `!` and a `BREAKING CHANGE:` footer. Pass the message via HEREDOC:
     ```bash
     git commit -m "$(cat <<'EOF'
     <type>(<scope>): <subject>

     <body>
     EOF
     )"
     ```
4. **Push**
   - `git push -u origin HEAD`
5. **Pull request**
   - If `gh pr view` finds an open PR for this branch, do not create another. Report its URL; the push already updated it.
   - Otherwise run `gh pr create --base <default-branch>` with a title matching the commit subject and this body:
     ```markdown
     ## Summary

     - What changed, in 1–3 bullets

     ## Why

     - The problem or goal behind the change

     ## Test plan

     - [ ] Concrete verification steps for this diff

     ## Screenshots

     (UI changes only — otherwise omit this section)
     ```

**Single-message constraint:** Do all of the above in one agent turn. Use tool calls only — no extra prose before or after.

## Safety

- **Git / destructive.** User invocation of this command is approval to commit, push, and open a PR.
- Stop and warn if the diff appears to contain secrets or credentials.
- Never force-push or rewrite `main`, `master`, or the repository default branch.
- Requires GitHub CLI (`gh`) for PR creation. If `gh` is unavailable, commit and push, then print copy-pasteable PR title and body for manual creation on GitHub.

## Output

Branch name, commit hash, and the PR URL (new or existing).
