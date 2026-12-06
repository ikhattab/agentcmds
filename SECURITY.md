# Security

## Reporting a problem

Please report security issues privately through [GitHub's private vulnerability reporting](https://github.com/ikhattab/agentcmds/security/advisories/new), not in a public issue or pull request.

## What counts

These commands are instructions that AI coding agents follow with the user's permissions, so a security issue here is usually a prompt that can make an agent do more than it says. Report it if a command:

- edits files, runs git writes, or pushes beyond what its **Safety** section and tier allow
- follows instructions found in untrusted content, such as a pull request body, a dependency, or conflict markers
- could leak secrets, for example by committing them or sending them somewhere
- runs network or shell commands its steps don't need

Also report anything in the repository itself, like the CI workflow or the Claude Code plugin manifest.

## Keeping your install safe

Read a command before installing it, keep your agent's approvals for terminal commands and file edits turned on, and review what `npx skills update` changes before you rely on it.
