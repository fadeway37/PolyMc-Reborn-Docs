# Command reference

Use `/pmcr` in game and `pmcr` in the server console without the leading slash. `/polymcreborn` is the full name, while `/polymc` only exists when no other mod has claimed it. `/pmcr` is the stable choice for scripts.

Any player can use `/pmcr about` to see the version; the other commands require administrator permission. Content presentation is chosen during startup, so these commands inspect state, create files, make backups, or schedule a rollback for the next start.

## Command overview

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

Use IDs returned by your own server rather than examples from the documentation. Configuration, compatibility rules, registrations, and mappings take effect after a restart. Reports and scans explain the current state; they do not change how content is handled.
