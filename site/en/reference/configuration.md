# Configuration reference

The configuration file is `config/polymc-reborn/config.json`. During startup, field names, value types, and ranges are checked, and the log points to a mistake. Older files can omit `build_resource_pack_on_startup`, which then defaults to `false`; newly generated files include it.

A common editing flow is to stop the server, change the file, run `/pmcr config validate`, and then restart.

## Field reference

| Key | Type | Default | What it controls |
|---|---|---|---|
| `schema_version` | int (currently only `1`) | `1` | Schema version |
| `enabled` | bool | `true` | Master on/off for planning and services |
| `generate_resource_pack` | bool | `true` | Build the resource pack |
| `build_resource_pack_on_startup` | bool | `false` | Build the final pack once after the startup plan freezes; requires `generate_resource_pack=true` |
| `resource_pack_policy` | `REQUIRED` / `OPTIONAL` / `DISABLED` | `REQUIRED` | Whether a client may join without loading the pack |
| `persistent_mappings` | bool | `true` | Reuse assignments across restarts |
| `safe_mode` | bool | `true` | Refuse/quarantine instead of guessing |
| `log_decision_chains` | bool | `true` | Keep reasons for reports and logs |
| `packet_fallback_enabled` | bool | `false` | Reserved; `true` warns but does nothing |
| `creative_reverse_mapping_enabled` | bool | `false` | Unsafe; `true` is rejected on startup |
| `override_native_polymer` | bool | `false` | Global gate — also needs a narrow rule |
| `report_formats` | array of `json` and/or `markdown` | both | Which report formats to generate |
| `cache_limits.max_entries` | int (1–1,000,000) | `4096` | Max cache entries |
| `cache_limits.max_bytes` | int (1–4,294,967,296) | `67108864` | Max cache size (64 MiB) |
| `resource_extraction_limits.max_files` | int (1–1,000,000) | `10000` | Max extracted files |
| `resource_extraction_limits.max_single_file_bytes` | int (1–268,435,456) | `8388608` | Max per-file (8 MiB) |
| `resource_extraction_limits.max_total_bytes` | int (1–8,589,934,592) | `268435456` | Max total (256 MiB) |

The single-file limit cannot be larger than the total extraction limit.

## Default config (complete)

```json
{
  "schema_version": 1,
  "enabled": true,
  "generate_resource_pack": true,
  "build_resource_pack_on_startup": false,
  "resource_pack_policy": "REQUIRED",
  "persistent_mappings": true,
  "safe_mode": true,
  "log_decision_chains": true,
  "packet_fallback_enabled": false,
  "creative_reverse_mapping_enabled": false,
  "override_native_polymer": false,
  "report_formats": ["json", "markdown"],
  "cache_limits": {"max_entries": 4096, "max_bytes": 67108864},
  "resource_extraction_limits": {
    "max_files": 10000,
    "max_single_file_bytes": 8388608,
    "max_total_bytes": 268435456
  }
}
```

These fields are read during startup. Configuration changes how Reborn works, but it cannot make mismatched Minecraft, Fabric, or Polymer versions compatible.
