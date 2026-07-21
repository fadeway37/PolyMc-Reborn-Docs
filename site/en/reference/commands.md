# Command reference

All commands use `/pmcr` in-game or `pmcr` (no slash) in the server console. The full root is `/polymcreborn`. `/polymc` works only when that name isn't taken — scripts should stick to `/pmcr`.

`/pmcr about` is public. Everything else needs operator/game-master permission. No command mutates the frozen mapping plan while the server is running.

## Quick reference — all commands

| Command | What it does | Writes files? |
|---|---|---|
| `/pmcr about` | Version and backend summary | No |
| `/pmcr scan` | Count the frozen plan | No |
| `/pmcr report [json\|markdown]` | Write compatibility reports | Yes |
| `/pmcr why <registry-id>` | Explain mapping decisions for one item | No |
| `/pmcr pack build` | Build the resource pack | Yes |
| `/pmcr config validate` | Validate `config.json` and `compat.d/` | No |
| `/pmcr diagnostics status` | Diagnostic policy summary | No |
| `/pmcr diagnostics validate` | Validate diagnostics-policy.json | No |
| `/pmcr diagnostics why <code>` | Explain a diagnostic code | No |
| `/pmcr diagnostics list [mod-id]` | List up to 100 diagnostic records | No |
| `/pmcr support bundle [status]` | Create sanitized archive or inspect last one | Yes (on create) |
| `/pmcr mapping status` | Store validity, hash, schema, backups | No |
| `/pmcr mapping validate` | Strict validation of mappings-v1.json | No |
| `/pmcr mapping diff` | Show startup mapping differences | No |
| `/pmcr mapping dry-run` | Evaluate proposed change without writing | No |
| `/pmcr mapping backup` | Write validated backup, return ID | Yes |
| `/pmcr mapping rollback <backup-id>` | Stage rollback for next restart | Yes |
| `/pmcr mappings …` | Alias for above mapping commands | Same |
| `/pmcr stats` | Mapping, cache, GUI, entity counters | No |
| `/pmcr client-profile <player>` | Show client capabilities (unknown = VANILLA) | No |

## Examples

```
/pmcr why farmersdelight:tomato
/pmcr diagnostics list farmersdelight
/pmcr mapping rollback abc123
/pmcr client-profile Steve
```

Use IDs your own server returns, not examples from docs. Configuration, profile, registration, and mapping changes need a restart. Reports and scans can't make unsupported content supported.
