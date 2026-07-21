# Configuration and Command Reference

> Language: [简体中文](/zh-cn/reference/configuration-and-command-reference.md)

## Main configuration fields

`config/polymc-reborn/config.json` uses strict Schema 1. Fields/defaults are `schema_version=1`, `enabled=true`, `generate_resource_pack=true`, `resource_pack_policy=REQUIRED`, `persistent_mappings=true`, `safe_mode=true`, `log_decision_chains=true`, `packet_fallback_enabled=false`, `creative_reverse_mapping_enabled=false`, `override_native_polymer=false`, and `report_formats=[json,markdown]`.

`cache_limits`: `max_entries=4096`, `max_bytes=67108864`; ranges are 1..1,000,000 and 1..4,294,967,296. `resource_extraction_limits`: `max_files=10000`, `max_single_file_bytes=8388608`, `max_total_bytes=268435456`; Schema maxima are 1,000,000, 268,435,456, and 8,589,934,592, with single-file not exceeding total.

`resource_pack_policy` permits only `REQUIRED`/`OPTIONAL`/`DISABLED`. `report_formats` permits only non-empty `json`/`markdown`. Unknown fields fail and mapping-affecting changes require restart.

## Command quick reference

```text
/pmcr about
/pmcr scan
/pmcr report [json|markdown]
/pmcr why <registry-id>
/pmcr pack build
/pmcr config validate
/pmcr stats
/pmcr client-profile <player>
/pmcr mappings <status|validate|diff|dry-run|backup|rollback>
/pmcr mappings rollback <backup-id>
/pmcr diagnostics <status|validate|why|list>
/pmcr diagnostics why <code>
/pmcr diagnostics list <mod-id>
/pmcr support bundle
/pmcr support bundle status
```

Primary root is `/polymcreborn`, short root `/pmcr`, and conditional alias `/polymc`. Administrative surfaces other than `about` require `GAMEMASTERS` permission. Both `mapping`/`mappings` work. Inspection never changes the frozen plan; rollback only stages state and requires restart.

See [Configuration](/en/administration/configuration.md) and [Commands](/en/administration/commands.md) for semantics.
