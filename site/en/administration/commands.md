# Commands

> Language: [简体中文](/zh-cn/administration/commands.md)

The primary root is `/polymcreborn`, with `/pmcr` as the short alias; `/polymc` is registered only when that literal is free. `about` is public, while administrative commands require Minecraft `GAMEMASTERS` command-level permission. Inspection reads frozen state and never remaps online.

| Command | Purpose |
|---|---|
| `/pmcr about` | Show version, Minecraft, and plan summary |
| `/pmcr scan` | Regenerate scan/report views without replacing the plan |
| `/pmcr report` | Write JSON and Markdown compatibility reports |
| `/pmcr report json` | Write JSON only |
| `/pmcr report markdown` | Write Markdown only |
| `/pmcr why <registry-id>` | Show candidates, selection, and rejection chain for an entry |
| `/pmcr pack build` | Atomically build a pack from the frozen plan |
| `/pmcr config validate` | Strictly validate main config and Profiles |
| `/pmcr stats` | Show compatibility and runtime counts |
| `/pmcr client-profile <player>` | Show a player's safe client profile |
| `/pmcr mappings status` | Show store, algorithm, SHA-256, pending, and backup state |
| `/pmcr mappings validate` | Strictly parse the current Mapping Store |
| `/pmcr mappings diff` | Show the startup proposal diff |
| `/pmcr mappings dry-run` | Serialize/hash the proposal in memory without writes |
| `/pmcr mappings backup` | Create a checksum-protected data/metadata backup pair |
| `/pmcr mappings rollback <backup-id>` | Validate and stage restart-only rollback |
| `/pmcr diagnostics status` | Show diagnostic-policy state |
| `/pmcr diagnostics validate` | Validate diagnostic policy |
| `/pmcr diagnostics why <code>` | Explain the effective level of one diagnostic code |
| `/pmcr diagnostics list` | List diagnostics |
| `/pmcr diagnostics list <mod-id>` | Filter diagnostics by mod |
| `/pmcr support bundle` | Build a local redacted support bundle |
| `/pmcr support bundle status` | Show recent bundle size, hash, and entry count |

Both `mapping` and `mappings` spellings are accepted. Rollback only writes a pending pair and requires restart; command success does not mean activation is complete. Record the exact command, output, current version, and report time before changing anything.
