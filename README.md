# Buyer Proof Gap

**Every agent run ships proof.**

Peak AI’s entry for the 2026 GTM Skillathon, in the `synthetic-buyer-simulations` track.

## The GTM job

An early-stage AI developer-tool founder needs positioning that survives a skeptical technical buyer. `$buyer-proof-gap` runs a constrained simulation using only the buyer criteria supplied in the input, compares exactly two incumbents, and produces one evidence-backed positioning hypothesis or an honest abstention.

The representative run asks what Cursor and GitHub Copilot publicly prove for a technical founder or CTO at a 10–100 person software company.

## What makes the result defensible

- Fetches no more than eight declared official URLs, concurrently and without credentials.
- Gives each factual claim a source URL, retrieval date, and confidence.
- Distinguishes `documented`, `partial`, `not evidenced`, and `unavailable`.
- Returns an evidence-grounded skeptical-buyer reaction for every criterion.
- Never turns missing website evidence into a missing-product claim.
- Uses a dated evidence snapshot when live retrieval fails and labels it cached.
- Stops at a positioning hypothesis with a validation test; it never claims proven market demand.

## Representative result

The current recommendation to test is **“Every agent run ships proof”**: reusable Agent Skills go in; a portable review bundle of tests, diffs, artifacts, approvals, and explicit failures comes out.

The skill recommends this message; it does not build the proposed harness or prove demand. The supplied evidence shows a public-proof opening, not that incumbents lack those capabilities or that buyers will pay for it. Peak AI is the team name, not a vendor.

## Run

Open the repository in an agent that supports Agent Skills and paste [`demo/seed-prompt.md`](demo/seed-prompt.md). The live report is written to `out/positioning-wedge.md`.

When a live source fails, the skill may use the dated source snapshot and labels it cached. If the full stage run stalls, separately use the genuine pre-generated artifact at [`demo/output/positioning-wedge.md`](demo/output/positioning-wedge.md).

## Evidence

| Artifact | Path |
| --- | --- |
| Entry skill | [`.agents/skills/buyer-proof-gap/SKILL.md`](.agents/skills/buyer-proof-gap/SKILL.md) |
| Representative input | [`demo/input/market-brief.md`](demo/input/market-brief.md) |
| Hashed live-fetch receipt | [`demo/receipts/representative-fetch-status.md`](demo/receipts/representative-fetch-status.md) |
| Cached source-evidence fallback | [`demo/input/snapshots/vendor-evidence.md`](demo/input/snapshots/vendor-evidence.md) |
| Pre-generated stage fallback | [`demo/output/positioning-wedge.md`](demo/output/positioning-wedge.md) |
| Three required evals plus reuse check | [`demo/evals.md`](demo/evals.md) |
| Two-minute run sheet | [`DEMO.md`](DEMO.md) |

## Team

Peak AI — Dan Stinga

MIT licensed.
