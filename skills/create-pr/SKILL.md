---
name: create-pr
description: "Push the current feature branch and open a GitHub pull request from existing commits."
disable-model-invocation: true
metadata:
  title: "Create Pull Request"
  category: git
  safety: git
---

# Create Pull Request

Open a GitHub pull request from the current branch. Assumes work is already committed. Still have uncommitted changes? Use `/commit-push-pr`. PR already open and only the description is stale? Use `/pr-description`.

## Context

- Current git status: !`git status`
- Current branch: !`git branch --show-current`
- Recent commits on branch: !`git log --oneline -5`

## Steps

1. **Pre-flight**
   - If the working tree is dirty, stop and report — commit or stash first, or use `/commit-push-pr`.
   - Confirm the `origin` remote points to GitHub (`github.com`). Stop with a clear message for other forges.
   - Detect the default branch via `git symbolic-ref refs/remotes/origin/HEAD`, upstream tracking, or `main`/`master` — do not assume `main` without checking.
   - If on the default branch, stop and tell the user to create a feature branch first.
   - If `gh pr view` finds an open PR for this branch, push any new commits, report the existing URL, and stop.
2. **Gather diff**
   - `git fetch origin`
   - `git diff origin/<default-branch>...HEAD` (full diff for the PR body)
   - `git log origin/<default-branch>..HEAD --oneline`
   - If there are no commits ahead of the base, stop and report.
3. **Push**
   - `git push -u origin HEAD` (skip if already up to date with remote).
4. **Create PR**
   - Detect GitHub CLI: `command -v gh`
   - **With `gh`:** `gh pr create --base <default-branch>` with a concise, imperative title (max ~72 characters) summarizing the full diff, and this body:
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
   - **Without `gh`:** print copy-pasteable PR title and body for manual creation on GitHub. Include the repo URL from `git remote get-url origin`.

**Single-message constraint:** Do all of the above in one agent turn. Use tool calls only — no extra prose before or after.

## Safety

- **Git / destructive.** User invocation of this command is approval to push and open a PR.
- Never commit, force-push, or rewrite `main`, `master`, or the repository default branch.
- Requires GitHub CLI (`gh`) for automated PR creation. If `gh` is unavailable, push and print copy-pasteable title and body for manual creation.

## Output

The PR URL (new or existing), or the copy-pasteable title and body when `gh` is unavailable.
