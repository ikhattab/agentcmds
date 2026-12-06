# agentcmds

Slash commands for AI coding agents, packaged as skills. 22 tested prompts for the frontend JavaScript/TypeScript jobs you repeat every day: `/commit`, `/review-branch`, `/fix-tests`, `/a11y`.

Each command detects your tooling, says what it may touch, and asks before anything risky. They only run when you type them: every skill sets `disable-model-invocation: true`, so your agent won't pick one up on its own.

Works with Claude Code, Cursor, GitHub Copilot, Codex CLI, Antigravity, and any other agent the [skills CLI](https://github.com/vercel-labs/skills) supports.

## Install

Pick the commands and agents you want:

```sh
npx skills add ikhattab/agentcmds
```

Or install one command for one agent:

```sh
npx skills add ikhattab/agentcmds --skill commit -a claude-code
```

Add `-g` to install for your user instead of the current project. `npx skills update` pulls new versions later, and `npx skills remove <name>` uninstalls one.

### As a Claude Code plugin

In Claude Code you can also install all 22 commands as one plugin:

```
/plugin install agentcmds --marketplace ikhattab/agentcmds
```

Plugin commands are namespaced: run `/agentcmds:commit` instead of `/commit`. Use the skills CLI above if you want the short names.

## Run

Type the command in your agent's chat, like `/commit`. Add arguments after it: `/favicon assets/logo.svg`.

| Agent          | How to run          | Notes                                                                                                                                        |
| -------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code    | `/commit`           |                                                                                                                                              |
| Cursor         | `/commit`           |                                                                                                                                              |
| GitHub Copilot | `/commit`           |                                                                                                                                              |
| Codex CLI      | `$commit`           | Each folder's `agents/openai.yaml` stops Codex from running it on its own. Restart Codex if a new command doesn't show up.                   |
| Antigravity    | `/commit`           | Start a new conversation to load it. Antigravity has no setting to turn off automatic use, so it may also run a command when a task matches. |
| OpenCode       | `/commit`, see note | OpenCode can't run skills as `/name`. Save the file as a command instead: `~/.config/opencode/commands/commit.md`.                           |

## Commands

### Git & PRs

| Command                | What it does                                                                               | Safety    |
| ---------------------- | ------------------------------------------------------------------------------------------ | --------- |
| `/commit`              | Write a Conventional Commit message from the current diff. Text only — you commit.         | read-only |
| `/commit-push-pr`      | Commit changes, push a feature branch, and open a GitHub pull request.                     | git       |
| `/create-pr`           | Push the current feature branch and open a GitHub pull request from existing commits.      | git       |
| `/fix-merge-conflicts` | Resolve merge, rebase, or cherry-pick conflicts. Proposes each resolution before applying. | git       |
| `/groom-github-pr`     | Rebase, squash commits, and refresh a PR title and description to match the latest diff.   | git       |
| `/pr-description`      | Generate or refresh a PR title and description from the branch diff.                       | read-only |
| `/ship-it`             | Fast path for personal projects — commit and push straight to the current branch, no PR.   | git       |
| `/write-changelog`     | Draft release notes or a CHANGELOG entry from commits since the last tag.                  | read-only |

### Code quality

| Command          | What it does                                                                              | Safety      |
| ---------------- | ----------------------------------------------------------------------------------------- | ----------- |
| `/a11y`          | Audit components for accessibility and propose fixes without applying them.               | read-only   |
| `/deslop`        | Strip AI slop from your branch — stray comments, needless try/catch, any-casts.           | broad edit  |
| `/fix-tests`     | Run the test suite, diagnose failures, and fix them until green.                          | scoped edit |
| `/fix-types`     | Fix TypeScript errors properly — no `any`, no `@ts-ignore`, no non-null shortcuts.        | scoped edit |
| `/lint`          | Fix linting and formatting issues without changing behavior.                              | scoped edit |
| `/review-branch` | Review your branch diff like a senior teammate, each finding with file:line. Report only. | read-only   |
| `/root-cause`    | Reproduce, hypothesize, test, and report the root cause before touching the fix.          | read-only   |
| `/write-tests`   | Write tests with your project's test runner and conventions. Plans the cases first.       | broad edit  |

### Refactoring

| Command         | What it does                                                                 | Safety      |
| --------------- | ---------------------------------------------------------------------------- | ----------- |
| `/modernize-js` | Rewrite code with modern JavaScript APIs from Node.js LTS and Baseline 2024. | scoped edit |
| `/typescript`   | Convert JavaScript to TypeScript with real types, matching your tsconfig.    | scoped edit |

### Project upkeep

| Command        | What it does                                                                          | Safety     |
| -------------- | ------------------------------------------------------------------------------------- | ---------- |
| `/audit-deps`  | Run a security audit on your dependencies and triage findings by real exposure.       | read-only  |
| `/dead-code`   | Find unused files, exports, and dependencies with Knip, then remove what you approve. | broad edit |
| `/favicon`     | Generate a complete favicon set and web manifest from one source image.               | broad edit |
| `/update-deps` | Update dependencies within current semver ranges using your package manager.          | broad edit |

## Safety tiers

Every command declares a tier in its **Safety** section:

- **read-only** — reads your code and prints text. Never edits files or runs git writes.
- **scoped edit** — edits only the selection or paths you name. Asks first if the scope is unclear or covers more than three files.
- **broad edit** — states its plan and asks before overwriting files or editing more than three.
- **git** — commits, pushes, or opens a PR. Running the command is your approval for what its description says; anything beyond that, like a force-push or a history rewrite, waits for your go-ahead.

Tiers are instructions the agent follows, not a sandbox. Keep your agent's own approvals for terminal commands and file edits turned on, and review diffs before you commit.

## Security

See [SECURITY.md](SECURITY.md) to report a command that can make an agent overstep its safety tier.

## Contributing

New commands and fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the structure every command follows and the safety rules it must declare.

## License

[MIT](LICENSE)
