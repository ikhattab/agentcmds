---
name: a11y
description: "Audit components for accessibility — semantics, labels, keyboard, focus, ARIA — and propose fixes without applying them."
disable-model-invocation: true
metadata:
  title: "Accessibility Audit"
  category: quality
  safety: read-only
---

# Accessibility Audit

Audit the selected components or pages for accessibility problems that keep keyboard, screen reader, and low-vision users from using the UI. Reports issues with concrete fixes; applies nothing. Ask for the fixes afterwards, or run `/lint` if the project uses `eslint-plugin-jsx-a11y`.

## Steps

1. **Scope** — use the components, files, or routes the user named. If none, ask. Read the markup (JSX, Vue, Svelte, Astro, HTML) and the styles it depends on.
2. **Check each area**:
   - **Semantics** — `<button>` for actions and `<a href>` for navigation (not clickable `<div>`s), one `<h1>` and no skipped heading levels, landmarks (`<main>`, `<nav>`, `<header>`), lists marked up as lists.
   - **Names and labels** — every input has a visible `<label>` (placeholder isn't a label), icon-only buttons have `aria-label`, images have meaningful `alt` or `alt=""` when decorative, links make sense out of context (no bare "click here").
   - **Keyboard** — everything clickable is reachable with Tab and works with Enter/Space, no positive `tabindex`, no keyboard traps, Escape closes dialogs and menus.
   - **Focus** — visible focus styles (no `outline: none` without a replacement), focus moves into opened dialogs and returns to the trigger on close, route changes move focus or announce the new page.
   - **ARIA** — no ARIA where native HTML works, roles have their required states (`aria-expanded`, `aria-selected`, `aria-checked`), `aria-live` regions for async updates like toasts and form errors, no `aria-hidden` on focusable elements.
   - **Forms** — errors linked to fields with `aria-describedby`, required fields marked, error messages announced.
   - **Visual** — text contrast likely below 4.5:1 (3:1 for large text) based on the colors in code, information conveyed by color alone, motion without a `prefers-reduced-motion` alternative, touch targets under 24×24px.
3. **Automated check, if available** — when the project has Playwright or Storybook with `@axe-core/*`, offer to run it. Don't install anything.
4. **Rank** — blockers (can't complete a task) first, then serious, then minor.

## Safety

- **Read-only.** Analyze and report only. Do not edit files, stage changes, or run `git commit` / `git push`.
- Do not implement suggested fixes unless the user explicitly asks in the same thread.
- Contrast findings from static code are estimates; say so, and suggest verifying in the browser.

## Output

Issues grouped by severity. Each: `file:line`, who it affects, the relevant WCAG 2.2 criterion (e.g. 1.3.1, 2.1.1, 4.1.2), and the fix as a short code snippet.
