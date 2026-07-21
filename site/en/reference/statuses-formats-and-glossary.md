# Statuses, Formats, and Glossary

> Language: [简体中文](/zh-cn/reference/statuses-formats-and-glossary.md)

## Decision statuses

| Status | Meaning |
|---|---|
| `NATIVE` | The registration already has Polymer behavior |
| `EXPLICIT` | A reviewed Reborn Java Adapter handles it |
| `LEGACY` | A recompiled legacy API Adapter supplied a candidate |
| `PROFILE` | A strict declarative rule supplied the decision |
| `HEURISTIC` | Conservative automatic analysis selected a safe representation |
| `FALLBACK` | A safe but materially degraded representation is used |
| `UNSUPPORTED` | No safe representation exists; protocol-only quarantine may remain |
| `ERROR` | Input, persistence, capacity, or backend failed |

External validation classifications: `FULL_FOR_TESTED_SCOPE` means every named assertion passed for exact versions, not the whole Mod; `PARTIAL` means only part of the named scope passed; `FALLBACK` is degraded presentation; `UNSUPPORTED` has no safe support; `CRASH` is a product/game-process crash; `INFRASTRUCTURE_FAILURE` means the test infrastructure produced no valid product conclusion.

## Key objects

- `ClientProfile`: client capability; only `VANILLA` is active.
- `pack_status` / PackStatus: a normalized string filter dimension in diagnostic context, not a current public API enum. Actual policy is `ResourcePackPolicy`; internal pack sessions track runtime state.
- `MappingPlan`: deterministic compatibility decisions frozen before players join.
- Mapping Store: stable carrier allocation in `mappings-v1.json`, Schema 1 / `reborn-2`.
- Carrier: a vanilla item/block state the client understands, not the real server object.
- Projection: a vanilla client view driven by a real server GUI/entity.
- `ResourceContributor`: supplies deterministic resource bytes through a path-validating sink.
- Support Bundle: local whitelisted, redacted, bounded diagnostic ZIP; never uploaded.
- Fail Closed: reject, degrade, quarantine, or stop on unsafe/unknown input instead of guessing success.

Reports are stable-order JSON/Markdown and omit absolute paths by default. Resources/bundles use SHA-256. Mapping Diff uses `ADDED`/`REMOVED`/`PRESERVED`/`REASSIGNED`/`INVALIDATED`/`RESOURCE_CHANGED`/`CAPACITY_RISK`.
