---
name: update-deps
description: "Update JS/TS dependencies within current semver ranges using the detected package manager."
disable-model-invocation: true
metadata:
  title: "Update Dependencies"
  category: upkeep
  safety: broad
---

# Update Dependencies

Safely update JavaScript/TypeScript dependencies within the semver ranges already declared in `package.json`. Detect the package manager from lockfiles, show what will change, update, verify, and report. Looking for known vulnerabilities rather than routine updates? Run `/audit-deps` first.

## Steps

1. **Detect package manager** — inspect lockfiles and `package.json#packageManager` (in priority order):
   - `pnpm-lock.yaml` → pnpm
   - `yarn.lock` → yarn (distinguish berry vs classic if needed)
   - `bun.lock` / `bun.lockb` → bun
   - `package-lock.json` → npm
   - Fallback: npm
   - If `packageManager` disagrees with the lockfile, or more than one lockfile exists, stop and ask.

2. **Audit (read-only first)** — run the appropriate outdated command before changing anything:
   - **npm**: `npm outdated` (or `npm outdated --json`)
   - **pnpm**: `pnpm outdated`
   - **yarn classic**: `yarn outdated`
   - **yarn berry**: `yarn npm outdated`
   - **bun**: `bun outdated`

   Filter to updates that stay within existing `package.json` ranges (patch/minor for `^`/`~` ranges). List major versions separately as "available but not applied."

3. **Present plan** — list packages that will be updated (name: current → target). If more than three packages will change, the package manager is ambiguous, or the user scoped specific packages, wait for explicit approval before proceeding.

4. **Run safe update** — only bump within existing semver ranges; do not rewrite `package.json` version specifiers:
   - **npm**: `npm update`
   - **pnpm**: `pnpm update`
   - **yarn classic**: `yarn upgrade`
   - **yarn berry**: `yarn up`
   - **bun**: `bun update`

5. **Regenerate lockfile** — run install to ensure lockfile consistency:
   - `npm install` / `pnpm install` / `yarn install` / `bun install`

6. **Verify** — run available scripts from `package.json` in order (skip missing):
   1. `lint` or `format:check`
   2. `typecheck` or `check`
   3. `test` (with `CI=true` so watch-mode runners exit)
   4. `build`

   Stop and report failures; do not auto-revert unless the user asks.

## Safety

- Before editing: state what you will update and which lockfiles will change.
- Wait for explicit approval before updating when more than three packages change, when the package manager is ambiguous, or when a verification step fails.
- Never apply major version bumps or change semver ranges in `package.json` — report available majors as info only.
- Use the detected package manager's native update commands. Never use `npm-check-updates -u` or similar tools that rewrite ranges.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Packages updated (name: old → new), package manager used, verification results (pass/fail per script), and major upgrades available (informational only).
