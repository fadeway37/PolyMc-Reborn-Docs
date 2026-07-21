# Configuration

> Language: [简体中文](/zh-cn/administration/configuration.md)

The main file is `config/polymc-reborn/config.json`. Schema version 1 rejects unknown fields, wrong types, out-of-range values, and unsupported enum values. Mapping-affecting changes apply only after restart; `/pmcr config validate` validates files without changing the frozen plan.

| Field | Default | Meaning |
|---|---:|---|
| `schema_version` | `1` | Must equal 1 |
| `enabled` | `true` | Disables Reborn overlays; native Polymer can still report `NATIVE` |
| `generate_resource_pack` | `true` | When false, custom models are omitted and automatic block textures are unavailable |
| `resource_pack_policy` | `REQUIRED` | `REQUIRED`, `OPTIONAL`, or `DISABLED` |
| `persistent_mappings` | `true` | When false, the Mapping Store is not read/written and restart stability is not promised |
| `safe_mode` | `true` | Supplied to Providers; false does not remove hard safety boundaries |
| `log_decision_chains` | `true` | Emits frozen chains at debug level |
| `packet_fallback_enabled` | `false` | True only warns; the backend remains a disabled no-op |
| `creative_reverse_mapping_enabled` | `false` | True blocks startup |
| `override_native_polymer` | `false` | Second gate used only with an explicit rule requesting native replacement |
| `report_formats` | `["json","markdown"]` | At least one; only `json`/`markdown` |

`cache_limits` defaults to `max_entries=4096` and `max_bytes=67108864`. `resource_extraction_limits` defaults to `max_files=10000`, `max_single_file_bytes=8388608`, and `max_total_bytes=268435456`; the single-file limit cannot exceed the total.

`compat.d/*.json` contains strict compatibility profiles; `reports/` and `cache/` are rebuildable; `mappings-v1.json` and `backups/mappings/` are production state that must be backed up with the world. Stop and back up before manual edits, validate, then restart.

> **Safety boundary:** do not add unknown fields to “enable” features, treat `safe_mode=false` as unrestricted mode, enable creative reverse mapping, or allow Profiles to run scripts, classes, or downloads.
