---
name: lint
description: "Fix JS/TS linting and formatting issues without changing behavior."
disable-model-invocation: true
metadata:
  title: "Fix Lint Errors"
  category: quality
  safety: scoped
---

# Fix Lint Errors

Fix linting and formatting issues in the selected code or named paths without changing behavior. Scope: frontend JavaScript/TypeScript linting and formatting. For compiler errors from `tsc`, use `/fix-types`.

## Steps

1. **Detect tooling** — inspect the repo for linter and formatter config:
   - ESLint: `eslint.config.*`, `.eslintrc*`
   - Prettier: `.prettierrc*`, `prettier.config.*`, `prettier` key in `package.json`
   - Biome: `biome.json`, `biome.jsonc`
   - Oxlint: `.oxlintrc.json`
   - Stylelint: `.stylelintrc*`, `stylelint.config.*`

2. **Pick the command** — prefer `package.json` scripts (`lint:fix`, `lint`, `format`, `check`). With no script, call the installed tool directly:
   - ESLint: `npx eslint --fix <paths>`
   - Prettier: `npx prettier --write <paths>`
   - Biome: `npx biome check --write <paths>`
   - Oxlint: `npx oxlint --fix <paths>`

3. **Auto-fix first** — run the fixer on the scoped files only (e.g. `npm run lint -- --fix <paths>`). Do not run repo-wide autofix unless the user scoped the whole project.

4. **Hand-fix the remainder** — resolve what the autofixer could not:
   - Unused variables and imports (remove, or use if clearly intended)
   - `react-hooks/exhaustive-deps`: add the missing dependency only when it's safe; otherwise stop and explain the trade-off
   - `no-explicit-any`, `no-floating-promises`, and similar typed rules: fix with real types or `void`/`await`, not casts
   - Accessibility rules (`jsx-a11y/*`): add the missing label, role, or `alt`

5. **Verify** — re-run the lint (and format check, if available) on the same scope. Stop and report if errors remain.

## Safety

- Scope: selected code or paths the user named. If scope is unclear or more than three files, list targets and wait for approval before editing.
- Do not change logic or behavior — lint and formatting fixes only. If a rule can't be satisfied without a behavior change, report it instead.
- Match the project's existing ESLint/Prettier/Biome config. Never edit lint config or add `eslint-disable` comments unless the user explicitly asks.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Files changed, fixes applied (grouped by rule), and any violations left with the reason.
