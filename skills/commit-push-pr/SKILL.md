---
name: commit-push-pr
description: "Commit any changes, push a feature branch, and open a GitHub pull request, or update the one already open."
disable-model-invocation: true
metadata:
  title: "Commit, Push & PR"
  category: git
  safety: git
---

# Commit, Push & PR

Team workflow in one step: commit your changes if there are any, push a feature branch, and open a GitHub pull request. Already committed? It skips straight to the push. On the default branch, it creates a descriptively named feature branch first. Only need the message? Use `/commit`. PR already open and only the description is stale? Use `/pr-description`.

## Context

If a line below still shows a raw `!` command instead of its output, run those commands yourself first.

- Current git status: !`git status`
- Current git diff (staged and unstaged changes): !`git diff HEAD`
- Current branch: !`git branch --show-current`
- Recent commits: !`git log --oneline -5`

## Steps

1. **Pre-flight**
   - Confirm the `origin` remote points to GitHub (`github.com`). Stop with a clear message for other forges.
   - Detect the default branch via `git symbolic-ref refs/remotes/origin/HEAD`, upstream tracking, or `main`/`master` — do not assume `main` without checking.
   - `git fetch origin`, then count commits ahead of the base: `git log origin/<default-branch>..HEAD --oneline`.
   - If the working tree is clean and no commits are ahead, stop and report: there is nothing to open a PR for.
   - Stop and warn if the diff appears to contain secrets or credentials.
2. **Branch**
   - If on the default branch, create a descriptively named feature branch from `HEAD` (`git switch -c feat/short-summary`, `fix/issue-name`, `chore/deps-bump`). If commits were already made on the default branch, they move with it; tell the user their local default branch is still ahead of `origin` and leave it as is.
   - If already on a feature branch, stay on it.
3. **Commit (only if the working tree is dirty)**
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
   - `git push -u origin HEAD` (skip if the remote is already up to date).
5. **Pull request**
   - If `gh pr view` finds an open PR for this branch, do not create another. Report its URL; the push already updated it.
   - Otherwise read the full diff (`git diff origin/<default-branch>...HEAD`) and run `gh pr create --base <default-branch>`. Title: the commit subject when the branch has one commit; otherwise a concise, imperative summary of the full diff (max ~72 characters). Body:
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

**Single-turn constraint:** Do all of the above in one agent turn, with no prose before or between tool calls. End with the Output below.

## Safety

- **Git / destructive.** User invocation of this command is approval to commit, push, and open a PR.
- Stop and warn if the diff appears to contain secrets or credentials.
- Never force-push or rewrite `main`, `master`, or the repository default branch.
- Requires GitHub CLI (`gh`) for PR creation. If `gh` is unavailable, commit and push, then print copy-pasteable PR title and body and the repo URL from `git remote get-url origin` for manual creation on GitHub.

## Output

Branch name, commit hash (or "no new commit" when the tree was clean), and the PR URL (new or existing).
