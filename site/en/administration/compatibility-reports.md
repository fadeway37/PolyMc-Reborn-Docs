# Compatibility reports

A compatibility report answers two questions: "What can players see?" and "Why does this specific thing look like that?" It records the frozen plan — generating a report never changes what the server does.

## Generate a report

```
/pmcr report
```

Reports land under `config/polymc-reborn/reports/` in both JSON (for tools) and Markdown (for reading). If you only want one format:

```
/pmcr report json
/pmcr report markdown
```

Start by looking at **unsupported** and **error** entries. Then check fallback entries for content your players actually use. A big native count looks nice but proves nothing about real-world interactions.

## Explain one item

```
/pmcr why farmersdelight:tomato
```

The output gives you the status, winning provider tier, client representation, and a decision explanation. The exact wording varies by build, so read what *your* server says — don't compare it to a screenshot.

| Status | What it means |
|---|---|
| `NATIVE` | The mod already provides Polymer behavior. Protected by default. |
| `EXPLICIT` | A purpose-built adapter made a tested choice. |
| `PROFILE` | A data-only JSON profile matched. |
| `HEURISTIC` | An automatic rule recognized a safe pattern. |
| `LEGACY` | A ported old PolyMc registration supplied this choice. |
| `FALLBACK` | A conservative vanilla carrier. Fine if identity and mechanics stay correct. |
| `UNSUPPORTED` | No safe client form. Don't force this onto players. |
| `ERROR` | Planning failed. Stop and investigate. |

## Turning a result into action

| If the status is... | Then... |
|---|---|
| `FALLBACK` | Test the item properly — name, stack, use, drop/pickup, reconnect. It might be fine. |
| `UNSUPPORTED` | Usually needs an explicit adapter, not a different resource pack. |
| `NATIVE` but looks wrong | Check `override_native_polymer` — it should stay `false` unless you have a very specific reason. |

For diagnostic codes, use `/pmcr diagnostics why <code>` and `/pmcr diagnostics list <mod-id>`. These help narrow down issues to specific mods.

!> Reports may contain mod IDs, config details, and operational data. Review them before posting publicly. For sharing safely, use the sanitized support bundle instead — see [support and security](support-and-security.md).
