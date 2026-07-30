# Server won't start

Start with the **first** error in the log. The last one is often only a consequence of startup failing. A copy of the server is easier to recover while testing configuration and mod changes.

## Java and version errors

The supported runtime is Java 25. Run this from the same terminal or service account that launches Minecraft:

```
java -version
```

The first line should say 25. If it is correct in a terminal but a panel launch fails, the panel or system service may be selecting a different Java.

Your exact version stack should be:

| Component | Version |
|---|---|
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` |
| PolyMc Reborn | `0.9.1+26.1.2` |

Replace mismatched JARs. Fabric's version check is reporting a real dependency difference; editing mod metadata cannot supply a missing API.

## Dependency and conflict errors

Check your `mods/` folder:

- One copy of each required JAR — no duplicates
- The Polymer bundled JAR is present (it supplies the modules Reborn uses)
- No original PolyMc, no PolyMc-Extra (they're declared incompatible)

To isolate a conflict, copy the server and reduce that copy to Fabric API, Polymer, and PolyMc Reborn. If it starts, add content mods back in small groups. The live world stays untouched.

## Configuration errors

PolyMc Reborn rejects unknown fields, wrong types, and unsafe values in `config.json`. If the server won't start after editing config:

1. Keep the failing file so you can compare it later.
2. Compare it against the [configuration reference](../reference/configuration.md).
3. Run `pmcr config validate` once the server can stay up long enough.

Common mistakes:
- `creative_reverse_mapping_enabled: true` — rejected on startup
- `packet_fallback_enabled: true` — warns but doesn't actually work
- Profiles under `compat.d/` that don't match the schema or contain non-JSON

To test profile issues, move only the newly added profile out of the folder on a test copy. Don't throw out all your config.

## Mapping Store errors

If `mappings-v1.json` is corrupt or inconsistent, PolyMc Reborn fails closed instead of silently replacing it. Preserve the file, the `backups/mappings/` folder, and the first error. Restore your world, mod set, config, and mapping from the **same matching backup**.

Do not bypass the error by deleting the mapping file. The original and its backups may still contain information needed to recover the world.

After collecting the first error, generate a support bundle if the server can start safely. Otherwise, attach your redacted validation evidence when you [ask for help](ask-for-help.md).
