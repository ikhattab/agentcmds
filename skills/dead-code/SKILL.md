---
name: dead-code
description: "Find unused files, exports, and dependencies with Knip, then remove only what you approve."
disable-model-invocation: true
metadata:
  title: "Remove Dead Code"
  category: upkeep
  safety: broad
---

# Remove Dead Code

Find files, exports, types, and dependencies nothing uses anymore, using [Knip](https://knip.dev), then remove the ones you approve. Smaller codebase, faster installs, less to read. Cleaning up only the current branch's AI leftovers? Use `/deslop`.

## Steps

1. **Run Knip (read-only)**
   - If the project has a `knip` script or config (`knip.json`, `knip.config.ts`, `knip` key in `package.json`), use it.
   - Otherwise run it once without installing: `npx knip --reporter compact`. For monorepos, Knip reads workspaces automatically; scope with `--workspace <name>` if the user asked.
   - Knip auto-detects most frameworks (Next.js, Vite, Astro, Vitest, Storybook, ESLint). Note any it reports as unconfigured.
2. **Triage the results** — don't trust the list blindly. Search for each name across the repo (including non-JS files) before marking anything as safe, and check for false positives:
   - Entry points Knip doesn't know about: framework file conventions, scripts referenced from CI, `package.json` `bin`/`exports`, dynamic `import()` with computed paths
   - Public API of a published package (exports meant for consumers)
   - Dependencies used only in config files, shell scripts, or `npx` calls
   - Types exported for consumers or declaration merging
3. **Present the plan** in three groups: **safe to remove**, **probably unused (needs your call)**, and **false positives** (with a suggested `ignore` entry for Knip config).
4. **Remove after approval** — delete approved files, remove unused exports (or the `export` keyword if the symbol is still used locally), and uninstall approved dependencies with the detected package manager.
5. **Verify** — run `lint`, `typecheck`, `test` (with `CI=true`), and `build` when available. Re-run Knip to confirm. Restore anything that breaks.

## Safety

- Before editing: list every file to delete, export to remove, and dependency to uninstall.
- **Wait for explicit approval** before deleting any file or uninstalling any dependency, even if Knip is confident.
- Do not add Knip as a dependency or create a config file unless the user asks.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Counts removed (files, exports, dependencies), the list of what was removed, false positives found, verification results, and an optional Knip `ignore` config for the false positives.
