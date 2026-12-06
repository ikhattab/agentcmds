---
name: fix-types
description: "Run the TypeScript compiler and fix type errors properly — no any, no @ts-ignore, no non-null shortcuts."
disable-model-invocation: true
metadata:
  title: "Fix Type Errors"
  category: quality
  safety: scoped
---

# Fix Type Errors

Run the TypeScript compiler, then fix the errors with real types instead of escape hatches. Use after a dependency upgrade, a `strict` flag change, or a refactor that left red squiggles. Converting JavaScript files? Use `/typescript`.

## Steps

1. **Run the typecheck** and capture every error with `file:line` and the error code. Prefer the project's script (`typecheck`, `check`, `tsc`); otherwise:
   - Plain TypeScript: `npx tsc --noEmit` (add `-p <tsconfig>` for monorepos or multiple configs)
   - Vue: `npx vue-tsc --noEmit`
   - Svelte: `npx svelte-check`
   - Astro: `npx astro check`
2. **Scope and group** — keep only errors in the paths the user named (or all, if they asked for the whole project). Group errors with the same root cause: one wrong type at the source often explains dozens downstream.
3. **Fix at the source**, in this order of preference:
   - Correct the type where it is declared (interface, return type, generic parameter)
   - Narrow with a type guard, `in` check, discriminated union, or early return
   - Use `satisfies` to check an object literal without widening it
   - Model optional values honestly (`T | undefined`) and handle the undefined case
   - Typed external data (`fetch`, `JSON.parse`, `catch (e)`): treat as `unknown` and validate
4. **Re-run** the typecheck after each group. Repeat until the scoped errors are gone.
5. **Run tests** if the project has them (non-watch: `CI=true`), since some type fixes touch runtime guards.

## Safety

- Scope: selected code or paths the user named. If scope is unclear or more than three files, list targets and wait for approval before editing.
- Never silence errors with `any`, `as any`, `as unknown as T`, `@ts-ignore`, `@ts-expect-error`, or non-null `!`. If one is truly unavoidable, stop and explain why before using it.
- Do not loosen `tsconfig.json` (`strict`, `skipLibCheck`, `noImplicitAny`) or edit `.d.ts` files from dependencies.
- If the correct fix changes runtime behavior, describe it and ask first.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Errors before and after (counts), each root cause fixed in one line, files changed, and any errors left with the reason.
