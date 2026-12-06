---
name: fix-tests
description: "Run the project's JS/TS test suite, diagnose failures, and fix them until green."
disable-model-invocation: true
metadata:
  title: "Fix Failing Tests"
  category: quality
  safety: scoped
---

# Fix Failing Tests

Run the project's test suite, diagnose failures, and fix them. Targets failing tests and the source code they exercise. Need new tests instead? Use `/write-tests`. Chasing a bug with no failing test yet? Use `/root-cause`.

## Steps

1. **Detect the test runner** (in priority order):
   - `package.json` scripts: `test`, `test:unit`, `test:ci`, `test:e2e`
   - Config files: `vitest.config.*`, `jest.config.*`, `playwright.config.*`, `cypress.config.*`, `karma.conf.*`
   - Read one existing test file to learn naming, import, and assertion conventions.

2. **Run once, non-interactively** — watch mode will hang the agent. Use the single-run form, scope to the files or directories the user named when possible, and capture full failure output (assertions, stack traces, `file:line`):
   - Vitest: `npx vitest run [path]`
   - Jest: `CI=true npx jest [path]`
   - Playwright: `npx playwright test [path] --reporter=line`
   - Cypress: `npx cypress run --spec [path]`
   - `npm test` scripts that default to watch mode: prefix with `CI=true`, or pass `-- --run` for Vitest.

3. **Rule out flakiness** — re-run each failing test once by itself. If it passes on retry, report it as flaky (likely timing, shared state, or test order) instead of changing code.

4. **Diagnose each failure**
   - Read the failing test and the code under test.
   - Decide whether the fix belongs in the test, the source, or both.
   - **Stop and ask** when the correct behavior is ambiguous (regression vs outdated test vs intentional API change).

5. **Fix and re-run**
   - Apply the minimal fix for one failure (or a clearly related group).
   - Re-run the affected tests. Repeat until green or report blockers.

6. **Verify broader scope** — when fixes may have side effects, run the full suite (or the closest CI-equivalent script) once.

## Safety

- Scope: failing tests the user named, or failures from the initial run. If scope is unclear or more than three files will change, list targets and wait for approval before editing.
- Do not change production behavior unless the failure shows a real bug — ask when test vs source fix is ambiguous.
- Fix the root cause. Never delete assertions, add `.skip`/`.only`, loosen matchers, update snapshots blindly, or mock away a real integration failure without explicit approval.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Failures fixed (test name → cause → fix), files changed, flaky tests found, and any remaining failures.
