---
name: root-cause
description: "Debug by finding the root cause before touching the fix — reproduce, hypothesize, test, and report. No guess-and-patch."
disable-model-invocation: true
metadata:
  title: "Find Root Cause"
  category: quality
  safety: read-only
---

# Find Root Cause

Track down the root cause of a bug methodically instead of patching symptoms. You describe what's wrong; the agent reproduces it, tests hypotheses one at a time, and reports the cause with evidence before any fix is written. A test is already failing? `/fix-tests` covers that loop.

## Steps

1. **Pin down the bug** — from the user's description, write down: expected behavior, actual behavior, and how to trigger it. If any of these is missing, ask before going further. Collect the exact error message, stack trace, and browser/Node version if relevant.
2. **Reproduce** — find the smallest reliable way to trigger it: a failing test, a script, a `curl` command, or exact UI steps. If you can't reproduce it, say so and list what you'd need.
3. **Narrow down** — follow the data from the trigger to the symptom. Read the code on that path. Check recent history with `git log -p --since=<when it last worked> -- <paths>`; if a known-good commit exists, suggest `git bisect`.
4. **Form hypotheses** — list 2–4 plausible causes, most likely first. Common frontend culprits: stale closure or state, effect dependency arrays, hydration mismatch, race between requests, cached data, timezone or locale, environment variables differing between dev and prod.
5. **Test one hypothesis at a time** — use temporary logging or a debugger statement, run the reproduction, and record what you observed. Rule hypotheses in or out with evidence, not intuition.
6. **Confirm the root cause** — explain why the bug happens, not just where. Check whether the same cause affects other code paths.
7. **Propose the fix** — describe the minimal fix and a regression test that would have caught it. Apply it only if the user asks.

## Safety

- **Read-only by default.** Investigate and report. Temporary instrumentation (logs, debug flags) is allowed only in the working tree, and must be listed and removed before you finish.
- Do not implement the fix unless the user explicitly asks in the same thread.
- Do not modify data, databases, or remote services while reproducing. Ask before running anything with side effects.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Root cause in 1–2 sentences, the evidence that confirms it, hypotheses ruled out, the proposed fix, and a regression test outline. Confirm all temporary instrumentation was removed.
