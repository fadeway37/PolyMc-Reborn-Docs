# Common configuration and commands

The main config file is `config/polymc-reborn/config.json`. PolyMc Reborn validates it strictly — a typo or unknown field throws an error, not a silent ignore. Edit while the server is stopped, validate, and restart.

## Safe defaults

Here's what you get out of the box:

```json
{
  "enabled": true,
  "generate_resource_pack": true,
  "build_resource_pack_on_startup": false,
  "resource_pack_policy": "REQUIRED",
  "persistent_mappings": true,
  "safe_mode": true,
  "log_decision_chains": true,
  "packet_fallback_enabled": false,
  "creative_reverse_mapping_enabled": false,
  "override_native_polymer": false
}
```

What each does:

- **`safe_mode=true`** — refuses or quarantines instead of guessing. Leave this on.
- **`persistent_mappings=true`** — remembers assignments across restarts. Leave this on.
- **`log_decision_chains=true`** — keeps explanations for reports and logs. Useful for debugging.
- **`build_resource_pack_on_startup=false`** — keeps final pack assembly under administrator control. Set it to `true` only if you want one automatic build after the startup plan freezes; `generate_resource_pack=true` must also stay enabled.

!> **Three settings you should NOT touch:**
- `creative_reverse_mapping_enabled=true` — startup validation rejects this. It's unfinished.
- `packet_fallback_enabled=true` — warns but doesn't actually do anything. Not a real feature.
- `override_native_polymer=true` — a dangerous global gate. Even if enabled, you also need a narrow rule to actually override anything.

## Commands you'll use regularly

The root command is `/pmcr` (aliases: `/polymcreborn`, and `/polymc` if that name is free — but scripts should use `/pmcr`).

### Inspection (safe, read-only)

| Command | What it does |
|---|---|
| `/pmcr about` | Shows version and backend summary. Anyone can run this. |
| `/pmcr scan` | Inspects registered content and summarizes the plan. |
| `/pmcr config validate` | Validates your config file. No changes made. |
| `/pmcr diagnostics status` | Summarizes diagnostic policy and records. |
| `/pmcr report` | Writes compatibility reports. |
| `/pmcr why <registry-id>` | Explains how one piece of content is mapped. |
| `/pmcr stats` | Shows mapping, cache, GUI, and entity counters. |
| `/pmcr client-profile <player>` | Shows established client capabilities. |

### Mapping management

| Command | What it does |
|---|---|
| `/pmcr mapping status` | Store validity, hash, backup count. |
| `/pmcr mapping validate` | Strict validation of `mappings-v1.json`. |
| `/pmcr mapping diff` | What the plan changed since last time. |
| `/pmcr mapping dry-run` | Evaluates proposed changes without committing. |
| `/pmcr mapping backup` | Writes a validated backup, returns an ID. |
| `/pmcr mapping rollback <backup-id>` | Stages a rollback for next restart. |

### Other operations

| Command | What it does |
|---|---|
| `/pmcr pack build` | Rebuilds the resource pack. |
| `/pmcr support bundle` | Creates a sanitized support archive. |

?> Any setting that affects startup planning, profiles, mappings, or safety needs a restart. Commands never change a frozen plan.

For every field, subcommand, and edge case, see the [configuration reference](../reference/configuration.md) and [command reference](../reference/commands.md).
