# Server won't start

Work from the **first** failure, not the last cascade. Always test on a backup copy first.

## Java and version errors

The supported runtime is Java 25. Run this from the same terminal or service account that launches Minecraft:

```
java -version
```

The first line must say 25. If it's correct interactively but fails when launched by a service, your hosting panel or system service is probably picking a different Java.

Your exact version stack should be:

| Component | Version |
|---|---|
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` |

Replace mismatched JARs. Don't edit dependency metadata to bypass Fabric's version checks.

## Dependency and conflict errors

Check your `mods/` folder:

- One copy of each required JAR — no duplicates
- The Polymer bundled JAR must be there (it supplies all required modules)
- No original PolyMc, no PolyMc-Extra (they're declared incompatible)

To isolate a conflict, copy your server and strip that copy down to just Fabric API, Polymer, and PolyMc Reborn. If it starts, add content mods back in small groups. Never do this on your only live world.

## Configuration errors

PolyMc Reborn rejects unknown fields, wrong types, and unsafe values in `config.json`. If the server won't start after editing config:

1. Keep the broken file — don't overwrite it yet.
2. Compare it against the [configuration reference](../reference/configuration.md).
3. Run `pmcr config validate` once the server can stay up long enough.

Common mistakes:
- `creative_reverse_mapping_enabled: true` — rejected on startup
- `packet_fallback_enabled: true` — warns but doesn't actually work
- Profiles under `compat.d/` that don't match the schema or contain non-JSON

To test profile issues, move only the newly added profile out of the folder on a test copy. Don't throw out all your config.

## Mapping Store errors

If `mappings-v1.json` is corrupt or inconsistent, PolyMc Reborn fails closed instead of silently replacing it. Preserve the file, the `backups/mappings/` folder, and the first error. Restore your world, mod set, config, and mapping from the **same matching backup**.

!> Don't delete the store and carry on. That's like deleting a database because one table has an error.

After collecting the first error, generate a support bundle if the server can start safely. Otherwise, attach your redacted validation evidence when you [ask for help](ask-for-help.md).
