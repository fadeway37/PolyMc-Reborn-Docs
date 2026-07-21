# Configuration reference

> **For:** server administrators

The strict JSON file is `config/polymc-reborn/config.json`. Schema version 1 requires every field. Unknown fields, comments, wrong types, and out-of-range values are errors. Stop, edit, run `/pmcr config validate`, and restart.

| Key | Type | Default | Meaning |
|---|---|---|---|
| `schema_version` | integer, `1` | `1` | Configuration schema. |
| `enabled` | boolean | `true` | Enable planning and services. |
| `generate_resource_pack` | boolean | `true` | Build client presentation resources. |
| `resource_pack_policy` | `REQUIRED`, `OPTIONAL`, `DISABLED` | `REQUIRED` | Whether clients must accept the pack. |
| `persistent_mappings` | boolean | `true` | Reuse assignments across restarts. |
| `safe_mode` | boolean | `true` | Refuse or quarantine instead of guessing. |
| `log_decision_chains` | boolean | `true` | Keep reasons for reports and logs. |
| `packet_fallback_enabled` | boolean | `false` | Reserved; true currently warns and is a no-op. |
| `creative_reverse_mapping_enabled` | boolean | `false` | Unsafe unfinished path; true is rejected. |
| `override_native_polymer` | boolean | `false` | Dangerous global gate; a narrow rule is also required. |
| `report_formats` | unique array of `json` and/or `markdown` | both | Generated report formats. |
| `cache_limits.max_entries` | integer 1–1,000,000 | `4096` | Cache entry limit. |
| `cache_limits.max_bytes` | integer 1–4,294,967,296 | `67108864` | Cache bytes, 64 MiB default. |
| `resource_extraction_limits.max_files` | integer 1–1,000,000 | `10000` | Extraction file count. |
| `resource_extraction_limits.max_single_file_bytes` | integer 1–268,435,456 | `8388608` | Per-file limit, 8 MiB default. |
| `resource_extraction_limits.max_total_bytes` | integer 1–8,589,934,592 | `268435456` | Total limit, 256 MiB default. |

The single-file limit cannot exceed the total. A complete default file is:

```json
{
  "schema_version": 1,
  "enabled": true,
  "generate_resource_pack": true,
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

All settings are startup configuration. Plan- and service-affecting changes require restart, and configuration never overrides dependency versions.
