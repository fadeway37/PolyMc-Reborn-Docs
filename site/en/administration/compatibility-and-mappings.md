# Compatibility and Mappings

> Language: [简体中文](/zh-cn/administration/compatibility-and-mappings.md)

Each canonical registry entry and client profile is decided independently. A single mod may contain `NATIVE`, `EXPLICIT`, `HEURISTIC`, and `UNSUPPORTED` content. Provider precedence is native Polymer, administrator force, explicit Java Adapter, Legacy Adapter, bundled Profile, conservative heuristic, safe fallback, then Unsupported. Administrator candidates replace native Polymer only when an explicit rule and the global dangerous switch both authorize it.

`compat.d/*.json` Profiles evaluate by descending priority, then ID, then rule-array order. Profiles are strict data and cannot execute code. Use `/pmcr why <registry-id>` for accepted/rejected candidates and `/pmcr report` for stable reports. A status is not a quality score; also inspect carrier, confidence, degradation, resources, warnings, and failure reason.

The Mapping Store is `config/polymc-reborn/mappings-v1.json`, with Schema `1`, algorithm `reborn-2`, and a 32 MiB maximum. Records sort by content type, registry ID, and canonical block state. Existing assignments replay first; new content appends without reordering valid old assignments. Temporarily absent mod allocations remain dormant so re-adding cannot recycle the wrong carrier.

Mapping Diff flags are `ADDED`, `REMOVED`, `PRESERVED`, `REASSIGNED`, `INVALIDATED`, `RESOURCE_CHANGED`, and `CAPACITY_RISK`. Reassignment, invalidation, and capacity risk are incompatible and must be resolved before admitting players.

The safe sequence is `/pmcr mappings status` → `/pmcr mappings validate` → `/pmcr mappings diff` → `/pmcr mappings dry-run` → `/pmcr mappings backup`. For rollback, use `/pmcr mappings rollback <backup-id>` and verify after restart.

> **Capacity and corruption:** replay mismatch, missing safe carrier, ambiguous resources, exhaustion, or corruption are explicit errors. Reuse, silent remapping, and empty replacement are forbidden. Never edit the Mapping Store directly.
