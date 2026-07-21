# Server Start and Dependencies

> Language: [简体中文](/zh-cn/troubleshooting/server-start-and-dependencies.md)

## Symptoms

The process exits during loading; Java class version or Minecraft/Loader mismatch appears; `fabric-api`, `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, or `polymer-registry-sync-manipulator` is missing; PolyMc/PolyMc-Extra is detected; configuration or pending rollback blocks startup.

## Common causes and checks

Run `java -version`. Confirm Java 25, Minecraft `26.1.2`, Loader `0.19.3`, Fabric API `0.155.2+26.1.2`, and every Polymer module at `0.16.5+26.1.2`. Inspect server `mods/` for client mods, duplicate JARs, old PolyMc, and PolyMc-Extra. Read the first Reborn exception rather than the final wrapper line.

For config failure, inspect `config/polymc-reborn/config.json`: unknown fields, string/Boolean mistakes, wrong Schema, and inconsistent extraction limits are rejected. For Mapping failure, preserve `mappings-v1.json`, pending data/metadata, and backups before diagnosing checksum, version, or algorithm mismatch.

## Safe repair

Stop and back up the instance. Install exact dependencies or remove conflicting/duplicate JARs. Restore a matching complete pending pair or validated backup, then start a world copy. After success run `/pmcr config validate` and `/pmcr mappings validate`.

> **Do not:** use Java 21 as fallback, mix Minecraft releases, delete the Mapping Store, remove only one pending file, edit JSON to hide an error, or source an unknown JAR outside Releases.

If unresolved, provide exact dependency versions/filenames, first exception, `fabric.mod.json` dependency error, redacted config, Mapping status, and update sequence. Do not attach JARs, Tokens, or a raw world.
