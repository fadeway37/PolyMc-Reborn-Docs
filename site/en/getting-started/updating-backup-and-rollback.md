# Updating, Backup, and Rollback

> Language: [简体中文](/zh-cn/getting-started/updating-backup-and-rollback.md)

Before updating, stop new joins and back up the world, server `config/`, `config/polymc-reborn/mappings-v1.json`, `compat.d/`, the complete mod/version inventory, pack configuration, and current reports. The Mapping Store is production data, not disposable cache.

## Safe update

1. Read target Release Notes and confirm Minecraft, Java, Loader, Fabric API, Polymer, config Schema, Mapping Schema/algorithm, and API coordinate.
2. Run `/pmcr mappings validate`, `/pmcr mappings diff`, `/pmcr mappings dry-run`, and `/pmcr mappings backup`; record the backup ID and SHA-256.
3. Stop the server, copy backups, and update exact JARs/dependencies without simultaneously changing unrelated mods.
4. Start a world copy and inspect configuration, compatibility, Mapping Diff, resource-pack, and support reports.
5. Test login, content interactions, and reconnect before reopening production.

`dry-run` only serializes and hashes the already computed proposal; it neither writes the primary store nor rebuilds registries. `/pmcr mappings rollback <backup-id>` validates path, metadata, size, SHA-256, Minecraft, Schema, and algorithm; creates a safety backup; and stages `mappings-v1.rollback-pending.json` plus metadata. It does not replace the frozen live plan. Startup validates again and activates the pair before planning.

> **Never:** delete, splice, or overwrite `mappings-v1.json` by hand; remove only half of a pending pair; or force a rollback across versions. Corruption, a partial pending pair, checksum mismatch, or incompatible algorithm must block startup rather than trigger silent regeneration.

To roll back the whole release, restore a matching world, configuration, mod set, Mapping Store, and resource assets. Mapping rollback cannot restore removed registry objects or mod files.
