# Compatibility reports

When several pieces of content look wrong at once, a compatibility report gives you the overview: the form chosen for each entry and the reason behind it. For one item, `/pmcr why <registry-id>` is usually the quicker place to start.

## Generate a report

```
/pmcr report
```

Reports land under `config/polymc-reborn/reports/` in both JSON (for tools) and Markdown (for reading). If you only want one format:

```
/pmcr report json
/pmcr report markdown
```

Start with `UNSUPPORTED` and `ERROR`, since those are most likely to need attention. Then look only at `FALLBACK` entries your players will use and try their real behaviour. Counts in the report are troubleshooting clues, not a compatibility score for an entire mod.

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
| `UNSUPPORTED` | There is no reliable client form for this entry yet. |
| `ERROR` | Planning failed for this entry. |

## Turning a result into action

| If the status is... | Then... |
|---|---|
| `FALLBACK` | Test the item properly — name, stack, use, drop/pickup, reconnect. It might be fine. |
| `UNSUPPORTED` | Usually needs a new general capability or an explicit adapter; a different pack rarely fixes it. |
| `NATIVE` but looks wrong | First confirm that the issue comes from the mod's own Polymer presentation. Enabling `override_native_polymer` is normally unnecessary. |

For diagnostic codes, use `/pmcr diagnostics why <code>` and `/pmcr diagnostics list <mod-id>`. These help narrow down issues to specific mods.

Reports can contain mod IDs, configuration details, and operational data. Read them before sharing. A sanitized support bundle is usually the easier option; see [support and security](support-and-security.md).
