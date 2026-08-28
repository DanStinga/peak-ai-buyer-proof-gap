# Reuse result: team-scale buyer proof gap

- **Founder user:** Early-stage AI developer-tool founder
- **Target buyer:** VP Engineering at a 100–500 person B2B software company
- **Compared incumbents:** Cursor and GitHub Copilot
- **Retrieved:** 2026-08-28
- **Status:** 8/8 declared official pages fetched live in 209 ms by the unchanged bundled fetcher
- **Fetch receipt:** `demo/output/run-receipts.md`; all eight content hashes matched the representative run

## Synthetic VP Engineering verdict

**Decision:** Advance the governance message to a pilot test only if one control policy and evidence trail survive across the team’s actual agent surfaces.

| Rank | Buyer objection | Exact supplied-page map | Coverage |
| ---: | --- | --- | --- |
| 1 | “Can I audit work and recovery across the team?” | C2+C3 answer Cursor artifacts, takeover, diagnostics, and diffs; G2 answers Copilot tests, logs, and review history but not a consolidated audit export. | `partial` |
| 2 | “Can one governed workflow span every local and cloud surface?” | C1+G1 answer reusable skills; C2+C3 and G2+G3 do not answer one cross-surface policy-and-evidence format. | `partial`, with a public-page gap |
| 3 | “Can I forecast cost across teams?” | C4+G4 answer seat prices, allocation, pools, and budgets but not workload-normalized total cost. | `partial` |

## Proof matrix

| Priority | Buyer question | Cursor public proof | GitHub Copilot public proof | Classification | Skeptical VP reaction | Confidence |
| --- | --- | --- | --- | --- | --- | --- |
| Review and audit controls | Can a leader review evidence, recover failures, and audit what agents did? | **Documented.** Cursor provides screenshots, videos, log references, takeover, diagnostics, and a reviewable diff. [C2][C3] | **Partial.** GitHub provides tests, linters, diffs, commits, logs, and validation hooks but does not answer a consolidated audit export. [G2] | **Differentiated proof:** both support review evidence; Cursor foregrounds artifacts and live takeover, while GitHub foregrounds repository history and PR workflow. | **Follow-up required:** request one failed-check recovery and audit export before approving a team pilot. | High |
| Repeatable team workflows | Can one governed workflow be distributed across teams and execution surfaces? | **Partial.** Cursor provides version-controlled skills and a team marketplace, but these pages do not answer one cross-surface policy-and-evidence layer. [C1][C4] | **Partial.** GitHub provides skills and repository or organization instructions, but these pages do not answer one cross-surface policy-and-evidence layer. [G1][G2] | **Parity with a public-evidence gap:** both prove reusable workflows, but these pages do not establish one portable policy-and-evidence layer across every local and cloud surface. | **Follow-up required:** ask whether one policy and evidence format can govern every deployed surface. | Medium-high |
| Cost predictability and administration | Can a leader forecast usage and enforce spend controls? | **Documented.** Teams lists $40 and $120 seats, per-user usage, Enterprise pooling, and spending limits. [C4] | **Documented.** Business and Enterprise list $19 and $39 seats, pooled credits, and budget controls. [G4] | **Incomparable economics:** both publish controls, but different usage units prevent a workload-normalized winner. | **Cannot assess:** require a workload-normalized quote before selecting on cost. | High |

## Conditional positioning hypothesis

> If scaling companies care more about governing many agent surfaces than adding another coding model, test a new entrant as the **portable agent-control plane**: distribute one workflow policy, require one evidence bundle, and preserve one approval trail across local, cloud, and pull-request execution.

This differs from the representative startup-CTO result because the declared buyer changed. It is a hypothesis about public proof, not evidence that either incumbent lacks governance capability.

**Validation test:** Ask 6–8 VPs Engineering currently standardizing AI coding tools to rank model choice, seat cost, workflow distribution, review evidence, and policy enforcement. Continue only if workflow distribution or review evidence ranks in the top two for a majority and the cross-surface control concept resolves a named rollout problem.

## What this does not prove

- This run compares official documentation, not product behavior or governance outcomes.
- An unresolved objection means the supplied pages did not answer it, not that the product lacks the capability.
- Missing public proof does not establish a missing capability.
- Privacy, retention, compliance certification, and normalized total cost were not assessed.
- Interview evidence is still required before describing the hypothesis as an underserved market.

## Source ledger

| ID | Page | Vendor | URL | Retrieved | Status |
| --- | --- | --- | --- | --- | --- |
| C1 | Agent Skills | Cursor | https://cursor.com/docs/skills | 2026-08-28 | Live |
| C2 | Cloud Agent capabilities | Cursor | https://cursor.com/docs/cloud-agent/capabilities | 2026-08-28 | Live |
| C3 | Agents Window | Cursor | https://cursor.com/docs/agent/agents-window | 2026-08-28 | Live |
| C4 | Team Pricing | Cursor | https://cursor.com/docs/account/teams/pricing | 2026-08-28 | Live |
| G1 | About agent skills | GitHub Copilot | https://docs.github.com/en/copilot/concepts/agents/about-agent-skills | 2026-08-28 | Live |
| G2 | About GitHub Copilot cloud agent | GitHub Copilot | https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent | 2026-08-28 | Live |
| G3 | About Copilot CLI | GitHub Copilot | https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli | 2026-08-28 | Live |
| G4 | Organization and enterprise billing | GitHub Copilot | https://docs.github.com/en/copilot/concepts/billing/organizations-and-enterprises | 2026-08-28 | Live |
