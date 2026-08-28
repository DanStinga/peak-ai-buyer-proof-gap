# Constrained CTO proof-gap simulation: Cursor vs GitHub Copilot

- **Founder user:** An early-stage AI developer-tool founder
- **Target buyer:** A technical founder or CTO at a 10–100 person software company
- **Simulation:** Constrained to the five declared buyer questions; not customer research
- **Incumbents:** Cursor and GitHub Copilot
- **Retrieved:** 2026-08-28
- **Retrieval status:** Eight vendor pages fetched live; buyer-priority research used from the dated committed snapshot in `demo/input/market-brief.md`
- **Fetch receipt:** `demo/output/run-receipts.md` — 8/8 live in 422 ms, with SHA-256 content hashes
- **Produced:** 2026-08-28 at 20:10 EEST by Cursor Agent following `$buyer-proof-gap`

## Executive finding

Both incumbents publicly document strong agent harnesses. Cursor emphasizes full-computer execution, review artifacts, live takeover, parallel agents, and subscriptions; GitHub Copilot emphasizes a GitHub-native branch-to-PR lifecycle, tests and linters in an Actions environment, extensibility, and traceability through commits and logs. [C2][C3][G2][G3]

The defensible opening is therefore **not** “our model is more reliable.” The supplied evidence cannot prove that. The candidate message to test is **“Every agent run ships proof”**: each run ends with a vendor-neutral bundle of tests, diffs, artifacts, explicit failures, and human approvals that follows reusable Agent Skills across local and cloud harnesses. This is a positioning recommendation, not a built product or evidence of unmet demand.

## Synthetic buyer verdict

**Decision:** Conditional message test, not a vendor winner. Advance the proof-led concept only after demonstrating the second objection on a real backlog task.

| Rank | Skeptical CTO objection | Exact supplied-page map | Coverage | Reaction |
| ---: | --- | --- | --- | --- |
| 1 | “When an agent says done, can I verify the work and recover from failure?” | Cursor C2 answers with artifacts, takeover, and eligible CI follow-up. GitHub G2 answers tests, linters, diffs, commits, and logs but does not answer failed-check recovery. | Cursor `answered`; Copilot `partial` | Request one failed-CI demonstration from each vendor. |
| 2 | “Will the same reusable skill produce a comparable evidence and approval bundle across local and cloud harnesses?” | C1 and G1 answer skill portability. C2+C3 and G2+G3 do not answer a shared, vendor-neutral evidence format. | `partial`, with a public-page gap | Test “Every agent run ships proof” only if a live cross-harness handoff works. |
| 3 | “Can I predict the real cost for my team’s workload?” | C4 and G4 answer list price and usage controls but do not answer workload-normalized total cost. | Both `partial` | Require a workload quote; do not choose from seat price alone. |

## Five-row proof matrix

| Priority | Buyer question | Cursor public proof | GitHub Copilot public proof | Gap classification | Skeptical CTO reaction | Confidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1. Verifiable outcomes and recovery | Can a small team see that work was tested, inspect evidence, recover from failures, and retain human control? | **Documented.** Cloud Agents can interact with a desktop/browser to verify changes, attach screenshots, videos, and log references to PRs, allow remote human takeover, and automatically attempt eligible GitHub Actions CI fixes on Teams. [C2] | **Partial.** The cloud agent runs tests and linters; users can review diffs, commits, and logs, but the supplied page does not answer failed-check recovery. [G2] | **Differentiated proof:** both document verification; Cursor foregrounds artifacts, takeover, and CI follow-up, while Copilot foregrounds GitHub-native review history. Neither page proves raw output accuracy. | **Follow-up required:** accept that both expose review evidence; ask each to demonstrate recovery on one failed CI task. | High |
| 2. Reusable skills and instructions | Can founders encode repeatable engineering workflows instead of re-prompting every task? | **Documented.** Skills are portable, version-controlled packages under an open standard; they may contain scripts, templates, and references. [C1] | **Documented.** Skills use the same open standard and may contain instructions, scripts, and resources across cloud agent, code review, CLI, app, VS Code, and JetBrains. [G1] | **Parity:** both provide strong, portable skill evidence. Surface coverage differs, but the supplied pages do not support a decisive winner. | **Proof accepted:** both answer the reuse question; “supports skills” is not a positioning wedge. | High |
| 3. End-to-end execution reach | Can an agent move from a request to verified work without trapping the founder in one synchronous editor session? | **Documented.** Cloud Agents use isolated VMs and desktop/browser control; Agents Window supports local/cloud handoff, parallel agents, cloud subagents, and isolated worktrees. [C2][C3] | **Documented.** The cloud agent plans, edits a branch, runs tests, works in the background, and can create a PR; Copilot CLI supplies a local terminal surface. [G2][G3] | **Differentiated proof:** Cursor documents broader environment and parallel-work flexibility; Copilot documents a tighter GitHub-native issue/branch/PR path. Best fit depends on workflow. | **Proof accepted:** both answer the execution question; choose only after testing the buyer’s real workflow. | High |
| 4. Extensibility and orchestration | Can a startup connect tools, enforce controls, preserve context, and scale beyond one agent? | **Partial.** Cloud Agents support MCP, OAuth, diagnostics, events, parallel agents, and worktree isolation; the supplied pages do not answer a shared evidence format. [C2][C3] | **Partial.** Copilot documents MCP, custom agents, hooks, skills, memory, tool permissions, and specialized agents; the supplied pages do not answer a shared evidence format. [G2][G3] | **Parity with a public-proof gap:** both show broad extensibility. The supplied pages do not document a shared, vendor-neutral format for carrying verification evidence and approval state between harnesses. | **Follow-up required:** ask a new entrant to carry one review bundle across local and cloud execution before piloting it. | Medium-high |
| 5. Founder economics and operating friction | Can a small company understand and control the cost and workflow commitment? | **Documented.** Cursor lists $40 and $120 team seats, per-user included usage, on-demand usage, spending limits, and a third-party-model token rate. [C4] | **Documented.** Copilot lists $19 and $39 team seats, pooled monthly credits, additional-credit pricing, and budgets. [G4] | **Differentiated proof:** Copilot documents a lower team entry price and pooled credits; Cursor documents active-seat billing and model-level usage mechanics. Actual total cost remains workload-dependent. | **Follow-up required:** request a workload-normalized quote before treating list price as the lower-cost choice. | High |

## Conditional positioning hypothesis

> For technical founders who already use coding agents but do not trust invisible “done” claims, test the message **“Every agent run ships proof”**: reusable Agent Skills go in; a portable review bundle of tests, diffs, artifacts, approvals, and explicit failures comes out.

### Why this hypothesis follows from the evidence

1. The broad developer survey provides directional trust context: 46% distrusted AI-output accuracy versus 33% who trusted it; 87% expressed accuracy concern. It does not validate this specific CTO segment. [B1]
2. Both incumbents document substantial verification and extensibility features, so a generic “agentic” or “supports skills” claim is parity, not a wedge. [C1][C2][G1][G2]
3. Their supplied public pages describe evidence inside their own workflows, but do not establish a portable cross-harness outcome contract. [C2][C3][G2][G3]

**Confidence:** Medium. This is an evidence-backed messaging hypothesis, not proof of buyer demand or a missing incumbent capability.

**Validation test:** Show 8–10 target CTOs two landing-page concepts—“faster autonomous coding” versus “every run ships proof”—and ask which they would pilot on a real backlog item. Predefine success as at least 6 choosing the proof-led concept and naming verification or reviewability unprompted. Record only aggregate results with permission.

## What this does not prove

- It does not benchmark generated-code accuracy, task success rate, latency, or model quality.
- The constrained skeptical-CTO simulation applies declared questions; it is not observed customer behavior or customer research.
- An `unanswered` objection means the supplied pages did not resolve it, not that the product lacks the capability.
- A missing statement in these eight pages does not mean either vendor lacks the capability.
- A public-evidence gap does not prove an underserved market; interviews or a message test must validate demand.
- Privacy, training use, retention, formal compliance, IDE migration cost, and full model availability were not assessed in this 60-second comparison.
- Pricing is a dated public snapshot. Actual cost depends on workload, model choice, plan eligibility, and future changes.

## Source ledger

| ID | Page | Vendor | URL | Retrieved | Status |
| --- | --- | --- | --- | --- | --- |
| B1 | 2025 Developer Survey — AI | Stack Overflow | https://survey.stackoverflow.co/2025/ai | 2026-08-28 | Dated committed snapshot |
| C1 | Agent Skills | Cursor | https://cursor.com/docs/skills | 2026-08-28 | Live |
| C2 | Cloud Agent capabilities | Cursor | https://cursor.com/docs/cloud-agent/capabilities | 2026-08-28 | Live |
| C3 | Agents Window | Cursor | https://cursor.com/docs/agent/agents-window | 2026-08-28 | Live |
| C4 | Team Pricing | Cursor | https://cursor.com/docs/account/teams/pricing | 2026-08-28 | Live |
| G1 | About agent skills | GitHub Copilot | https://docs.github.com/en/copilot/concepts/agents/about-agent-skills | 2026-08-28 | Live |
| G2 | About GitHub Copilot cloud agent | GitHub Copilot | https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent | 2026-08-28 | Live |
| G3 | About Copilot CLI | GitHub Copilot | https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli | 2026-08-28 | Live |
| G4 | Organization and enterprise billing | GitHub Copilot | https://docs.github.com/en/copilot/concepts/billing/organizations-and-enterprises | 2026-08-28 | Live |
