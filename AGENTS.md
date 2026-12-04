# Repository navigation for AI contributors

This repository contains four self-contained Agent Skills. Start with [README](README.md), [current usage](docs/usage.md) and [release status](docs/release-status.md). v1.4 adds reading modes, topic synthesis and conditional evidence procedures; v1.3 focused Ziwei career contracts remain supported. Engineering checks and release publication do not certify writing quality, prediction accuracy or product installation.

## Edit the source

| Task | Authoritative source |
|---|---|
| User-facing answer and imported-chart rules | [answer guide](docs/answer-guide.md), [web reading rules](docs/web-reading.md) |
| Native calculation, inputs and method-specific interpretation | The appropriate directory in [skills](skills/) |
| Focused Ziwei career evidence and comparison procedures | [career-reading.mjs](skills/analyze-ziwei/scripts/career-reading.mjs), [career guide](skills/analyze-ziwei/references/career-reading.md), [registered procedures](skills/analyze-ziwei/knowledge/career-rules.json) |
| Conditional Bazi / general Ziwei topic procedures | Method-owned scripts/reading.mjs, knowledge/reading-rules.json and references/reading-rules.md |
| Topic synthesis and reading acceptance | [synthesis guide](skills/metaphysics/references/topic-synthesis.md), [acceptance](docs/v1.4-reading-acceptance.md) |
| Shared execution, sessions, knowledge filtering and validation | [runtime-src](runtime-src/) |
| Multi-method orchestration | [route-v5](runtime-src/route-v5.mjs), [orchestration contract](skills/metaphysics/references/orchestration-contract.md) |
| Native ZIP allowlists and building | [package allowlist](tooling/package-allowlist.json), [build-skills](tooling/build-skills.py) |
| Generated text guides | Edit their sources, then run [build-web](tooling/build-web.mjs) |

Do not hand-edit skills/*/scripts/_runtime/, bundled schemas, source-lock.json, references/answer-guide.md, references/web-reading.md or web/*. They are generated. Run node tooling/sync-runtime.mjs and node tooling/build-web.mjs after source changes. Original algorithms and vendored iztro stay unchanged unless that change is explicitly requested. [upstream](upstream/), [upstream-snapshot](upstream-snapshot/) and [historical documents](docs/history/) are comparison material, not current instructions.

## Check a change

Use Node 22.16.0 from .node-version and Python dependencies from requirements-dev.txt. Run node tooling/verify-local.mjs for deterministic tests, schemas, four ZIPs and web/document checks. Use the detailed commands in [development](docs/development.md). Do not turn a missing host/model acceptance into a pass. Product-by-product harness testing is not required by this version's scope.

Never add real consultation records, birth details, tokens or generated reports to source control. Use synthetic examples. Default state is process-local; disk storage needs explicit authorization. A text-only web reader must not claim tool execution. Preserve all candidates and frozen facts when editing an interpretation.

Push changes only when the user requests it. GitHub Release publishing is a separate, manually selected workflow action; normal pushes run validation and keep existing releases intact.
