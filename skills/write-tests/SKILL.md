---
name: write-tests
description: "Write tests for the selected code using your project's test runner and conventions. Plans the cases first."
disable-model-invocation: true
metadata:
  title: "Write Tests"
  category: quality
  safety: broad
---

# Write Tests

Write tests for the selected code or named files, matching how this project already tests. Plans the test cases first so you can cut or add before any file is written. Tests already exist but fail? Use `/fix-tests`.

## Steps

1. **Detect the setup**
   - Runner: `vitest.config.*`, `jest.config.*`, `playwright.config.*`, `cypress.config.*`, or `package.json` scripts.
   - Libraries: `@testing-library/*`, `msw`, `happy-dom`/`jsdom`, `@vue/test-utils`, Svelte testing library.
   - Conventions: read 1–2 existing tests near the target for file location (`__tests__/`, colocated `*.test.ts`), naming, setup helpers, and mocking style.
   - If no test runner is installed, stop and ask which one to add.
2. **Read the code under test** — inputs, outputs, side effects, error paths, and which dependencies are external (network, time, storage, randomness).
3. **Plan the cases** — list them before writing:
   - Happy path for each public function or component behavior
   - Edge cases: empty, boundary, `null`/`undefined`, very large input
   - Error paths: rejected promises, thrown errors, failed requests
   - For UI: what the user sees and does (render, click, type, submit), queried by role and label, not by class names or test IDs when avoidable
4. **Write the tests**
   - Test behavior through the public interface, not private implementation details.
   - Mock only at the boundary (network, timers, `Date`, `crypto`). Prefer `msw` for HTTP when the project already uses it.
   - One behavior per test, descriptive names (`it('disables submit while the request is pending')`).
   - No snapshot tests unless the project already relies on them.
5. **Run them, non-interactively** — `npx vitest run <file>`, `CI=true npx jest <file>`, or `npx playwright test <file>`. All new tests must pass.
6. **Prove they can fail** — for at least one key test, briefly break the code under test (or the assertion), confirm the test fails, then restore it.

## Safety

- Before editing: list the planned cases and which test files will be created or modified.
- Wait for explicit approval before editing more than three files, adding dependencies, or changing test config.
- Do not change production code to make it testable without asking. If a refactor would help, propose it separately.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Test files created or changed, the cases covered (one line each), the run result, and any behavior you found that looks like a bug (reported, not fixed).
