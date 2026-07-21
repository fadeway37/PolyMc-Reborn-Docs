# Command reference

> **For:** server administrators

Use `/pmcr` in game; `/polymcreborn` is the full root. `/polymc` exists only when the name is free, so scripts should not use it. In the server console, omit the slash. `about` is public; every other command requires game-master/operator permission. No command mutates the frozen mapping plan.

| Command | Purpose | Changes state? |
|---|---|---|
| `/pmcr about` | Show product, Minecraft, and backend summary. | No |
| `/pmcr scan` | Count the frozen plan. | No |
| `/pmcr report [json\|markdown]` | Refresh both reports or the selected format. | Writes reports |
| `/pmcr why <registry-id>` | Explain decisions and candidates for an exact ID. | No |
| `/pmcr pack build` | Build `polymc-reborn-resource-pack.zip` and its report. | Writes files |
| `/pmcr config validate` | Validate `config.json` and `compat.d/`. | No |
| `/pmcr diagnostics status` | Summarize diagnostic policy and records. | No |
| `/pmcr diagnostics validate` | Validate `diagnostics-policy.json`. | No |
| `/pmcr diagnostics why <code>` | Explain records for a diagnostic code. | No |
| `/pmcr diagnostics list [mod-id]` | List up to 100 records, optionally filtered. | No |
| `/pmcr support bundle [status]` | Create a local sanitized ZIP, or describe the latest. | Writes only when creating |
| `/pmcr mapping status` | Show store validity, hash, schema, algorithm, and backups. | No |
| `/pmcr mapping validate` | Strictly validate `mappings-v1.json`. | No |
| `/pmcr mapping diff` | Show the startup mapping difference. | No |
| `/pmcr mapping dry-run` | Calculate proposed bytes/hash without writing. | No |
| `/pmcr mapping backup` | Write a validated backup and return its ID. | Writes backup |
| `/pmcr mapping rollback <backup-id>` | Validate and stage rollback for next restart. | Writes staged state |
| `/pmcr mappings …` | Alias with the same mapping subcommands. | Same |
| `/pmcr stats` | Show mapping, cache, GUI, and entity counters. | No |
| `/pmcr client-profile <player>` | Show profile; unknown clients default to `VANILLA`. | No |

Examples:

```text
/pmcr why farmersdelight:tomato
/pmcr diagnostics list farmersdelight
/pmcr mapping rollback <backup-id>
/pmcr client-profile Steve
```

Use an ID returned by your server. Configuration, profile, registration, or mapping changes require restart. Reports and scans cannot make unsupported content supported.
