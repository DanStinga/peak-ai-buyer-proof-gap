# Reuse result: team-scale buyer proof gap

- **Founder user:** Early-stage AI developer-tool founder
- **Target buyer:** VP Engineering at a 100–500 person B2B software company
- **Compared incumbents:** Cursor and GitHub Copilot
- **Retrieved:** 2026-08-28
- **Status:** 8/8 declared official pages fetched live in 209 ms by the unchanged bundled fetcher
- **Fetch receipt:** `demo/receipts/reuse-fetch-receipt.json`; all eight content hashes matched the representative run

## Proof matrix

| Priority | Buyer question | Cursor public proof | GitHub Copilot public proof | Classification | Skeptical VP reaction | Confidence |
| --- | --- | --- | --- | --- | --- | --- |
| Review and audit controls | Can a leader review evidence, recover failures, and audit what agents did? | Cursor documents screenshots, videos, log references, remote desktop takeover, run diagnostics, and a diff view for review and commits. [C2][C3] | GitHub documents tests and linters in an Actions environment, reviewable diffs, iteration before PR creation, commits and logs, plus hooks for validation and logging. [G2] | **Differentiated proof:** both support review evidence; Cursor foregrounds artifacts and live takeover, while GitHub foregrounds repository history and PR workflow. | **Follow-up required:** request one failed-check recovery and audit export before approving a team pilot. | High |
| Repeatable team workflows | Can one governed workflow be distributed across teams and execution surfaces? | Cursor describes portable, version-controlled skills with scripts/resources and lists a team marketplace for rules, skills, and plugins. [C1][C4] | GitHub describes project and personal skills across cloud agent, code review, CLI, app, and IDEs; cloud agents also accept repository and organization instructions. [G1][G2] | **Parity with a public-evidence gap:** both prove reusable workflows, but these pages do not establish one portable policy-and-evidence layer across every local and cloud surface. | **Follow-up required:** ask whether one policy and evidence format can govern every deployed surface. | Medium-high |
| Cost predictability and administration | Can a leader forecast usage and enforce spend controls? | Teams Standard is $40/user/month and Premium is $120; Teams usage is per-user, Enterprise offers pooling, and team spending limits are documented. [C4] | Business is $19/user/month with 1,900 credits and Enterprise is $39 with 3,900; credits pool at the billing entity and budget controls are documented. [G4] | **Incomparable economics:** both publish controls, but different usage units prevent a workload-normalized winner. | **Cannot assess:** require a workload-normalized quote before selecting on cost. | High |

## Conditional positioning hypothesis

> If scaling companies care more about governing many agent surfaces than adding another coding model, test a new entrant as the **portable agent-control plane**: distribute one workflow policy, require one evidence bundle, and preserve one approval trail across local, cloud, and pull-request execution.

This differs from the representative startup-CTO result because the declared buyer changed. It is a hypothesis about public proof, not evidence that either incumbent lacks governance capability.

**Validation test:** Ask 6–8 VPs Engineering currently standardizing AI coding tools to rank model choice, seat cost, workflow distribution, review evidence, and policy enforcement. Continue only if workflow distribution or review evidence ranks in the top two for a majority and the cross-surface control concept resolves a named rollout problem.

## Limitations

- This run compares official documentation, not product behavior or governance outcomes.
- Missing public proof does not establish a missing capability.
- Privacy, retention, compliance certification, and normalized total cost were not assessed.
- Interview evidence is still required before describing the hypothesis as an underserved market.

## Source ledger

All sources were fetched live on 2026-08-28.

| ID | Official source |
| --- | --- |
| C1 | https://cursor.com/docs/skills |
| C2 | https://cursor.com/docs/cloud-agent/capabilities |
| C3 | https://cursor.com/docs/agent/agents-window |
| C4 | https://cursor.com/docs/account/teams/pricing |
| G1 | https://docs.github.com/en/copilot/concepts/agents/about-agent-skills |
| G2 | https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent |
| G3 | https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli |
| G4 | https://docs.github.com/en/copilot/concepts/billing/organizations-and-enterprises |
