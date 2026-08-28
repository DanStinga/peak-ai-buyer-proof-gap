# Dated incumbent evidence snapshot

- **Retrieved:** 2026-08-28
- **Method:** Official pages fetched during the Skillathon build window with public, unauthenticated requests accepting Markdown.
- **Receipt:** [`../../receipts/representative-fetch-manifest.json`](../../receipts/representative-fetch-manifest.json) records HTTP status, timestamps, byte counts, and SHA-256 capture hashes.
- **Use:** Fallback evidence only when the live source manifest is unavailable. Never label this file live.

## C1 — Cursor Agent Skills

Source: https://cursor.com/docs/skills

- “A skill is a portable, version-controlled package that teaches agents how to perform domain-specific tasks.”
- Skills can include scripts, templates, and references.
- Cursor automatically discovers skills from project and user skill directories.

## C2 — Cursor Cloud Agent capabilities

Source: https://cursor.com/docs/cloud-agent/capabilities

- Each cloud agent runs in an isolated VM with a desktop and browser; it can start a server, click through UI flows, and verify changes before pushing a pull request.
- Agents create screenshots, videos, and log references as review artifacts.
- A user can take control of the remote desktop and return control to the agent.
- Cloud agents support configured HTTP and stdio MCP servers.
- Event subscriptions can wake an agent for pull-request activity, CI, Slack, Linear, or timers.
- Cloud Agents automatically try to fix eligible GitHub Actions CI failures on pull requests they create; the documented automatic path is currently Teams-only.

## C3 — Cursor Agents Window

Source: https://cursor.com/docs/agent/agents-window

- The Agents Window spans local, cloud, and remote SSH environments.
- It documents parallel cloud agents, local/cloud handoff, cloud subagents, and isolated Git worktrees.
- Its diff view supports reviewing and committing changes and managing pull requests.

## C4 — Cursor Team Pricing

Source: https://cursor.com/docs/account/teams/pricing

- Teams Standard is listed at $40 per user per month; Premium at $120 with five times the Standard usage.
- Teams usage is allocated per user and does not transfer between members; Enterprise offers pooled usage.
- On-demand usage is enabled by default and can be controlled with spending limits.
- Eligible third-party model usage adds a listed Cursor Token Rate of $0.25 per million tokens.

## G1 — GitHub Copilot agent skills

Source: https://docs.github.com/en/copilot/concepts/agents/about-agent-skills

- Agent skills are folders of instructions, scripts, and resources that Copilot can load when relevant.
- The Agent Skills specification is described as an open standard.
- GitHub documents project and personal skills.
- Skills work across Copilot cloud agent, code review, CLI, app, and agent mode in VS Code and JetBrains IDEs.

## G2 — GitHub Copilot cloud agent

Source: https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent

- The cloud agent can research a repository, plan, modify a branch, and optionally create a pull request.
- Its ephemeral GitHub Actions environment can execute automated tests and linters.
- Work is visible through commits and logs, and users can review diffs and iterate before creating a pull request.
- GitHub documents customization through instructions, MCP, custom agents, hooks, and skills.
- The cloud agent is limited to one repository, one branch, one pull request, and a maximum 59-minute session.

## G3 — GitHub Copilot CLI

Source: https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli

- Copilot CLI provides a local terminal agent that can write and debug code and interact with GitHub.
- It documents custom instructions, MCP servers, custom agents, hooks, skills, and Copilot Memory.
- Its tool controls can allow or deny named tools and MCP-server tools.
- Model choice, context size, and reasoning level affect AI-credit consumption.

## G4 — GitHub Copilot organization billing

Source: https://docs.github.com/en/copilot/concepts/billing/organizations-and-enterprises

- Copilot Business is listed at $19 per user per month with 1,900 AI credits.
- Copilot Enterprise is listed at $39 per user per month with 3,900 AI credits and requires GitHub Enterprise Cloud.
- Included credits contribute to a shared billing-entity pool; usage beyond it is charged at $0.01 per credit.
- Budget controls are documented at user, cost-center, and enterprise levels.

## Snapshot limitation

These excerpts prove only what the cited pages publicly documented on the retrieval date. They do not prove product capability, model quality, current availability, buyer demand, or comparative task success.
