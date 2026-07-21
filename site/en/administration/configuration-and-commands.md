# Common configuration and commands

> **For:** server administrators

The main file is `config/polymc-reborn/config.json`. PolyMc Reborn validates it strictly: a misspelled or unknown field is an error rather than a silently ignored setting. Edit while the server is stopped, validate, and restart.

## A safe starting point

These defaults keep risky features closed:

```json
{
  "enabled": true,
  "generate_resource_pack": true,
  "resource_pack_policy": "REQUIRED",
  "persistent_mappings": true,
  "safe_mode": true,
  "log_decision_chains": true,
  "packet_fallback_enabled": false,
  "creative_reverse_mapping_enabled": false,
  "override_native_polymer": false
}
```

`safe_mode` favors refusal or quarantine over an unsafe guess. `persistent_mappings` preserves stable assignments. `log_decision_chains` keeps explanations available.

Do not enable `creative_reverse_mapping_enabled`; current startup validation rejects it. `packet_fallback_enabled` remains a warning-only no-op rather than a general packet transformer. `override_native_polymer` is a dangerous global gate and does nothing safely by itself; native behavior remains protected unless a narrow rule also authorizes replacement.

## Commands used in normal operation

`/pmcr about` is available without administrator permission. Other management commands require game-master/operator permission.

- `/pmcr config validate` — validate current configuration; no state change.
- `/pmcr scan` — inspect registered content and summarize the plan.
- `/pmcr report [json|markdown]` — write compatibility reports.
- `/pmcr why <registry-id>` — explain one mapping.
- `/pmcr pack build` — request a resource-pack build.
- `/pmcr mapping status`, `validate`, `diff`, and `dry-run` — inspect mapping state.
- `/pmcr mapping backup` and `rollback <backup-id>` — recovery operations.
- `/pmcr support bundle` — create a local sanitized archive.
- `/pmcr stats` and `/pmcr client-profile <player>` — inspect runtime state.

The root alias is normally `/polymcreborn` or `/pmcr`. `/polymc` is registered only when that name is free, so scripts should use `/pmcr`.

Any setting that changes startup planning, resources, profiles, mappings, or safety policy needs a restart. Commands never mutate a frozen plan. Use the [configuration reference](../reference/configuration.md) and [command reference](../reference/commands.md) for every field and subcommand.
