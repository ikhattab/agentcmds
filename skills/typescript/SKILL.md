---
name: typescript
description: "Convert JavaScript to TypeScript with real types, matching your tsconfig strictness."
disable-model-invocation: true
metadata:
  title: "Convert to TypeScript"
  category: refactor
  safety: scoped
---

# Convert to TypeScript

Convert the selected JavaScript files or code to TypeScript with real types, not `any` placeholders. Already on TypeScript and just fighting compiler errors? Use `/fix-types`.

## Steps

1. **Read the project setup**
   - `tsconfig.json`: `strict`, `noImplicitAny`, `allowJs`, `checkJs`, `moduleResolution`, `jsx`. If there is no `tsconfig.json`, stop and ask whether to create one.
   - Existing `.ts` files: copy their conventions (interfaces vs types, import style, where shared types live).
   - JSDoc annotations in the source: reuse them as the starting point for types, then remove the redundant JSDoc type tags.
2. **Rename files**
   - `.js` → `.ts`, `.jsx` (or `.js` containing JSX) → `.tsx`. Use `git mv` so history follows the file.
   - Update imports that include the extension, plus any config or script that references the old path.
3. **Add types**
   - Parameters, return types of exported functions, and anything inference can't get right.
   - Interfaces for object shapes, props, and API responses. Export types other modules will need.
   - Unions and literal types instead of loose `string` where the values are known.
   - Generics only where a function is actually reused across types.
   - Null handling: model optional values explicitly and narrow with type guards instead of `!`.
   - Unknown external data (JSON, `fetch` responses, `catch` errors): type it as `unknown` and narrow.
4. **Verify** — run `npx tsc --noEmit` (or the project's `typecheck` script). Fix the errors your change introduced. Report pre-existing errors elsewhere without fixing them.

## Safety

- Scope: selected code or paths the user named. If scope is unclear or more than three files, list targets and wait for approval before editing.
- Do not change runtime behavior. Types only, plus the file renames above.
- Never use `any`, `@ts-ignore`, or `@ts-expect-error` to make errors go away. If a type is genuinely unknowable, use `unknown` and explain.
- Ask before adding new dependencies (e.g. `@types/*` packages) or changing `tsconfig.json`.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Files renamed, notable types added (one line each), typecheck result, and any spots where you had to use `unknown` or a loose type.
