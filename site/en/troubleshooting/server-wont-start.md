# Server will not start

> **For:** server administrators

Work from the first failure, not the last cascade. Start with a backup copy and run `java -version` from the same terminal or service account that launches Minecraft.

## Java and version errors

The supported runtime is Java 25. The exact stack is Minecraft `26.1.2`, Fabric Loader `0.19.3`, Fabric API `0.155.2+26.1.2`, Polymer `0.16.5+26.1.2`, and PolyMc Reborn `0.4.0-rc.2+26.1.2`. Replace mismatched JARs; do not edit dependency metadata to bypass Fabric.

If `java -version` is correct interactively but the service fails, inspect the service's executable path. Hosting panels and system services can select a different Java.

## Dependency and conflict errors

Check `mods/` for one copy of each required JAR. The Polymer bundled JAR must provide the required modules. Remove original PolyMc and PolyMc-Extra; product metadata declares PolyMc-Extra incompatible. Do not solve a missing dependency by adding unrelated mirrors or random library bundles.

To isolate a conflict, copy the server and reduce that copy to Fabric API, Polymer, and PolyMc Reborn. If it starts, add content mods back in small recorded groups. Never perform this reduction on the only live world.

## Configuration errors

`config/polymc-reborn/config.json` rejects unknown fields and wrong types. Keep the broken file, compare it with the [configuration reference](../reference/configuration.md), and run `pmcr config validate` only after the server can remain up long enough. `creative_reverse_mapping_enabled=true` is rejected. `packet_fallback_enabled=true` warns but does not turn the setting into a working general transformer.

Profiles under `compat.d/` must match the profile schema and cannot contain scripts. Move only the newly added profile out of the test copy to identify it; do not discard all configuration.

## Mapping Store errors

If `mappings-v1.json` is corrupt or inconsistent, PolyMc Reborn fails closed instead of silently replacing it. Preserve the file, `backups/mappings/`, and first error. Restore the world, mod set, configuration, and mapping from one matching backup. Do not delete the store and continue.

When the first error is collected, generate a support bundle if the server can start safely or attach redacted validation evidence using [ask for help](ask-for-help.md).
