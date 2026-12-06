---
name: modernize-js
description: "Rewrite code with modern JavaScript APIs from current Node.js LTS and Baseline 2024 browsers."
disable-model-invocation: true
metadata:
  title: "Modernize JavaScript"
  category: refactor
  safety: scoped
---

# Modernize JavaScript

Rewrite the selected code using modern JavaScript APIs available in current Node.js LTS and Baseline 2024 browsers. Do NOT add polyfills or compatibility shims. Converting to TypeScript instead? Use `/typescript`.

## Steps

1. **Confirm the target** — read `browserslist` (in `package.json` or `.browserslistrc`), `engines.node`, and `tsconfig.json` `target`/`lib`. If the project targets older runtimes than Baseline 2024 or Node.js 22, list which rewrites below are unsafe and skip them.

2. **Replace outdated patterns** with native equivalents:
   - `JSON.parse(JSON.stringify(x))` → `structuredClone(x)`
   - `arr[arr.length - 1]` → `arr.at(-1)`
   - `Object.prototype.hasOwnProperty.call(obj, key)` → `Object.hasOwn(obj, key)`
   - `new Array(n).fill(0).map(...)` → `Array.from({ length: n }, ...)`
   - Manual UUID libs → `crypto.randomUUID()`
   - `.indexOf(x) !== -1` for existence checks → `.includes(x)`
   - Promise chains → `async`/`await`
   - `Promise.all` with try/catch to collect all outcomes → `Promise.allSettled()`
   - `var` → `const`/`let`
   - `arguments` → rest parameters (`...args`)
   - `Object.assign({}, a, b)` → `{ ...a, ...b }`
   - `[...arr].sort()` / `[...arr].reverse()` → `arr.toSorted()` / `arr.toReversed()`
   - `arr.reduce((acc, v) => acc.concat(v), [])` → `arr.flat()` / `arr.flatMap()`
   - `arr.reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {})` → `Object.fromEntries()`
   - `str.replace(/literal/g, x)` → `str.replaceAll('literal', x)`
   - `str.trimLeft()` / `str.trimRight()` → `str.trimStart()` / `str.trimEnd()`
   - `new Error('msg')` with manual context → `new Error('msg', { cause: err })`
   - `x !== null && x !== undefined ? x : fallback` → `x ?? fallback`
   - `obj && obj.foo && obj.foo.bar` → `obj?.foo?.bar`
   - `[...arr].reverse().find(fn)` → `arr.findLast(fn)`
   - Manual grouping reducers → `Object.groupBy()` / `Map.groupBy()`
   - Deferred-promise boilerplate (`let resolve; new Promise(r => resolve = r)`) → `Promise.withResolvers()`
   - Hand-rolled set math → `Set` methods (`a.union(b)`, `a.intersection(b)`, `a.difference(b)`)
   - Only when targets allow Baseline 2025: `[...iter].map()` on iterators → iterator helpers (`iter.map()`, `.filter()`, `.take()`)

3. **Check each rewrite against these caveats** — skip or flag any that would change behavior:
   - `structuredClone` keeps `Date`, `Map`, `Set`, and `undefined` (JSON turned them into strings or dropped them) and throws on functions and DOM nodes.
   - `includes` finds `NaN`; `indexOf` doesn't.
   - `??` only falls back on `null`/`undefined`. Don't convert `x || fallback`, which also falls back on `0`, `''`, and `false`.
   - `async`/`await` changes when errors throw (synchronous throws become rejections) and can serialize work that ran in parallel. Keep `Promise.all` for independent work.
   - `replace(/\./g, x)` → `replaceAll('.', x)`: unescape the pattern. Keep the regex if it uses anything beyond literal characters.
   - Spread copies only own enumerable properties, the same as `Object.assign`, but doesn't trigger setters on the target.

## Safety

- Scope: selected code or paths the user named. If scope is unclear or more than three files, list targets and wait for approval before editing.
- If rewriting entire files or many substitutions: propose the substitution list first, then apply after approval.
- Do not change external behavior or public API. Only apply rewrites that run natively on the confirmed targets, without build-time transforms.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Each substitution made with a one-line explanation, plus any rewrites skipped because of target support or a behavior caveat.
