# Mappings, Configuration, and Conflicts

> Language: [简体中文](/zh-cn/troubleshooting/mappings-config-and-conflicts.md)

## Symptoms

Mapping Store corruption/over 32 MiB, capacity exhaustion, `REASSIGNED`/`CAPACITY_RISK`, Schema errors, an ineffective Profile, protected native Polymer, PolyMc/PolyMc-Extra conflicts, or wrong carriers after removing and re-adding a mod.

## Checks

Run `/pmcr config validate`, `/pmcr mappings status`, `/pmcr mappings validate`, `/pmcr mappings diff`, and `/pmcr mappings dry-run`. Preserve `mappings-v1.json` and `reports/mapping-diff-latest.*`. For Profiles check every required field, unknown fields, `target_mod`/`target_version`, optional dependencies, priority, strict match/action values, and filename order.

Native Polymer precedence is intentional. Override needs `override_native_polymer=true` on the matching rule and main-config `override_native_polymer=true`; without both, native wins with a warning. `creative_reverse_mapping_enabled=true` must block startup, while `packet_fallback_enabled=true` does not activate conversion.

## Safe repair

Create a checksum backup with `/pmcr mappings backup`. Correct JSON/Profile data, remove conflicting implementations, restore a complete matching backup, or stage `/pmcr mappings rollback <backup-id>` and restart. Preserve dormant records when re-adding a mod; do not recycle carriers.

> **Do not:** delete/format the Mapping Store, edit carriers, ignore checksums, keep half a pending pair, broadly override native behavior, or let Profiles execute scripts/load Java classes.

Issue information: config JSON-path error, Profile file/source, Mapping Schema/algorithm/hash/entries, diff, backup ID, exact mod-change sequence, conflicting JAR list, and `/pmcr why <registry-id>`.
