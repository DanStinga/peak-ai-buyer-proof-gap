# Observed run receipts

These receipts support the observed evaluation claims. Full transient captures are excluded; the representative input retains sourced excerpts in `demo/input/vendor-evidence-snapshot.md`.

## Representative source retrieval

- Command: `node .agents/skills/buyer-proof-gap/scripts/fetch-sources.mjs demo/input/market-brief.md`
- Started: 2026-08-28T16:40:27.712Z
- Completed: 2026-08-28T16:40:28.135Z
- Elapsed: 422 ms
- Result: 8/8 declared official pages fetched live

| Source | HTTP | Duration | Captured bytes | SHA-256 |
| --- | ---: | ---: | ---: | --- |
| https://cursor.com/docs/skills | 200 | 420 ms | 15,841 | `2587ac7166d70713733870a1215b203fd283d5f8274eef9a2ee1503734a3a195` |
| https://cursor.com/docs/cloud-agent/capabilities | 200 | 417 ms | 17,683 | `09c71379db651451ec30afb32a687edfe783934180426eb9a9f5fe45db95381d` |
| https://cursor.com/docs/agent/agents-window | 200 | 416 ms | 2,976 | `e9dba4de79bf5dd69f8c7ce6ddbd553fe175f72b34a38f5758b99e63b9c31af3` |
| https://cursor.com/docs/account/teams/pricing | 200 | 416 ms | 33,357 | `7ed0e5e0d231dd3722fdb2c7a164c20a8c459363b6632b1bddb109bb4b41eed1` |
| https://docs.github.com/en/copilot/concepts/agents/about-agent-skills | 200 | 377 ms | 1,920 | `b866a42b0ec0d60bc8046fed4f688afdf701454abd71f195a324bc7f7bdd6461` |
| https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent | 200 | 326 ms | 16,142 | `57155f48f6afa409fa007198bafd065feadf2074b2b59a1e23812a1731629f1d` |
| https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli | 200 | 382 ms | 24,176 | `9d7ad21f5e456c5dc8b42b81245eea6fd9d80bc28f42a9413c1cc41b523fec14` |
| https://docs.github.com/en/copilot/concepts/billing/organizations-and-enterprises | 200 | 382 ms | 4,163 | `9914ecf05ebcd637c11f526f3f0bf6b3fb6ea735a9a8b19df386baf498b282fc` |

## Insufficient-evidence retrieval

- Command: `node .agents/skills/buyer-proof-gap/scripts/fetch-sources.mjs demo/input/eval-insufficient-evidence.md`
- Started: 2026-08-28T16:41:15.685Z
- Elapsed: 382 ms
- Result: both declared test pages returned HTTP 404; no replacement pages were fetched

## Reuse retrieval

- Command: `node .agents/skills/buyer-proof-gap/scripts/fetch-sources.mjs demo/input/eval-reuse-team-buyer.md`
- Started: 2026-08-28T16:41:38.900Z
- Elapsed: 209 ms
- Result: 8/8 declared pages fetched live; all eight content hashes matched the representative retrieval

## Report-generation limitation

The representative report was revised with Cursor Agent, GPT-5.6 Sol, at 20:10 EEST to add the ranked objection map. Full agent-composition wall time was not instrumented. These receipts prove source retrieval and captured bytes; they do not represent a verbatim transcript of report generation.
