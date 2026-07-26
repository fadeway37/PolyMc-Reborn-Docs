# Statuses and terms

`/pmcr why` and compatibility reports show labels such as `NATIVE` and `FALLBACK`. Each status only explains the presentation chosen for **one piece of content**; it is not a score for the entire mod.

## Statuses

| Status | What it means | Example |
|---|---|---|
| `NATIVE` | The content mod provides its own Polymer presentation. | A Polymer-aware item keeps its own form. |
| `EXPLICIT` | A registered adapter made a direct choice for this content. | A CompatibilityProvider maps one material item. |
| `LEGACY` | A ported old PolyMc registration provided the candidate. | Recompiled `registerItemPoly` feeds the bridge. |
| `PROFILE` | A data-only JSON profile matched. | One exact ID classified as food. |
| `HEURISTIC` | Automatic analysis recognised a known pattern. | A simple item is recognised as food or a tool. |
| `FALLBACK` | A simpler vanilla form is used. | The item looks plain but keeps its server identity and behaviour. |
| `UNSUPPORTED` | No reliable client form exists yet. | A custom screen needs client code. |
| `ERROR` | Processing failed for this entry. | Invalid decision data could not be applied. |

## When several rules match

When multiple providers propose decisions, this order decides the winner:

`NATIVE` > `ADMIN_FORCE` > `EXPLICIT` > `LEGACY` > `PROFILE` > `HEURISTIC` > `FALLBACK` > `UNSUPPORTED`

Entries farther left take priority. A mod's own Polymer presentation is retained by default and is only replaced when `override_native_polymer` is enabled together with a specific narrow rule.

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
