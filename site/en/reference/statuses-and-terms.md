# Statuses and terms

> **For:** server administrators and mod developers

A status explains how one client representation was selected. It is not a grade for an entire mod.

| Status | Plain meaning | Example |
|---|---|---|
| `NATIVE` | The content mod already provides Polymer behavior. | A Polymer-aware item keeps its own form. |
| `EXPLICIT` | A purpose-built provider selected a tested choice. | An adapter maps one material item to a carrier. |
| `LEGACY` | A ported old PolyMc registration supplied the candidate. | Recompiled `registerItemPoly` participates through the bridge. |
| `PROFILE` | A data-only profile matched. | One exact ID is classified as food. |
| `HEURISTIC` | A bounded automatic rule recognized a safe pattern. | A simple known item gets a semantic category. |
| `FALLBACK` | A conservative last-resort form was chosen. | An item looks plain but keeps server identity and behavior. |
| `UNSUPPORTED` | No safe form was accepted. | A custom screen needs unavailable client code. |
| `ERROR` | Planning failed for this entry. | Invalid decision data could not be applied. |

Provider precedence is `NATIVE`, `ADMIN_FORCE`, `EXPLICIT`, `LEGACY`, `PROFILE`, `HEURISTIC`, `FALLBACK`, `UNSUPPORTED`. Native replacement still requires the dangerous global gate and a narrow rule.

- **Registry ID:** unique namespaced name, such as `farmersdelight:tomato`.
- **Carrier:** vanilla item or block state sent as the visible form; server identity remains.
- **Projection:** client-facing form of an item, block, GUI, or entity.
- **Mapping Store:** `mappings-v1.json`, preserving assignments across starts.
- **Fail closed:** refuse, quarantine, or mark unsupported when safety is unknown.
- **Client profile:** established capabilities for a connection; unknown defaults to `VANILLA`.
- **`FULL_FOR_TESTED_SCOPE`:** every explicitly listed scenario passed, with no broader claim.

Use `/pmcr why <registry-id>` to inspect a real result.
