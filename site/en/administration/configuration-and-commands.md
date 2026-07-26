# Common configuration and commands

The main configuration file is `config/polymc-reborn/config.json`. If a field is misspelled, PolyMc Reborn points it out in the startup log instead of pretending the setting took effect. Stop the server before editing, then validate and restart.

## Understanding the defaults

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

- **`safe_mode=true`** — leaves content untranslated when no reliable form is available, avoiding a client/server disagreement. It is normally best left on.
- **`persistent_mappings=true`** — reuses the same presentation after a restart, so existing items do not unexpectedly change appearance. It is normally best left on.
- **`log_decision_chains=true`** — keeps explanations for reports and logs. Useful for debugging.
- **`build_resource_pack_on_startup=false`** — lets the administrator choose when to build the final pack. Set it to `true` when you want one automatic build after startup, together with `generate_resource_pack=true`.

### Options most servers do not need

- `creative_reverse_mapping_enabled=true`: this is unfinished and startup validation rejects it.
- `packet_fallback_enabled=true`: this currently produces a notice but does not enable packet translation.
- `override_native_polymer=true`: this exists for a very specific override and still needs a separate narrow rule. Ordinary servers can leave it `false`.

## Commands you'll use regularly

The root command is `/pmcr` (aliases: `/polymcreborn`, and `/polymc` if that name is free — but scripts should use `/pmcr`).

### Viewing the current state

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

Settings that affect startup analysis, compatibility profiles, or mappings take effect after a restart. The inspection commands do not suddenly change content players are already seeing.

For every field, subcommand, and edge case, see the [configuration reference](../reference/configuration.md) and [command reference](../reference/commands.md).
