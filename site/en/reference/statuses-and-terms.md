# Statuses and terms

A **status** explains how one piece of content was mapped to a client form. It's a label for a single registry entry — not a grade for an entire mod.

## Statuses

| Status | What it means | Example |
|---|---|---|
| `NATIVE` | The content mod already provides Polymer behavior. Protected by default. | A Polymer-aware item keeps its own form. |
| `EXPLICIT` | A purpose-built adapter picked a tested choice. | Your CompatibilityProvider maps one material item. |
| `LEGACY` | A ported old PolyMc registration provided the candidate. | Recompiled `registerItemPoly` feeds the bridge. |
| `PROFILE` | A data-only JSON profile matched. | One exact ID classified as food. |
| `HEURISTIC` | An automatic rule recognized a safe pattern. | A simple known item gets a semantic category. |
| `FALLBACK` | A conservative last-resort vanilla form. | Item looks plain but keeps server identity and behavior. |
| `UNSUPPORTED` | No safe form — refused to guess. | A custom screen needs unavailable client code. |
| `ERROR` | Planning failed for this entry. | Invalid decision data couldn't be applied. |

## Provider precedence

When multiple providers propose decisions, this order decides the winner:

`NATIVE` > `ADMIN_FORCE` > `EXPLICIT` > `LEGACY` > `PROFILE` > `HEURISTIC` > `FALLBACK` > `UNSUPPORTED`

Native Polymer wins unless you've enabled both the global gate (`override_native_polymer: true`) and a narrow authorizing rule.

## Key terms

| Term | Definition |
|---|---|
| **Registry ID** | Unique namespaced name like `farmersdelight:tomato` |
| **Carrier** | The vanilla item/block sent to the client as the visible form. Server identity stays. |
| **Projection** | The client-facing form of an item, block, GUI, or entity |
| **Mapping Store** | `mappings-v1.json` — preserves assignments across restarts |
| **Fail closed** | Refuse, quarantine, or mark unsupported when safety is unknown |
| **Client profile** | Established capabilities for a connection; unknown defaults to `VANILLA` |
| **`FULL_FOR_TESTED_SCOPE`** | Every explicitly listed scenario passed. Makes no broader claim. |

Use `/pmcr why <registry-id>` to inspect a real result on your server.
