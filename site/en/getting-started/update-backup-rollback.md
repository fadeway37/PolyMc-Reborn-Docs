# Update, backup, and rollback

Mod updates can change how Minecraft identifies content. PolyMc Reborn preserves the client-facing assignments for your modded objects in its **Mapping Store** (`mappings-v1.json`), so things don't randomly change appearance after an update. This file is operational state — treat it like your world save, not like a cache.

## Before you update anything

Stop the server. Make a backup that includes **all of these together**:

- The world
- `mods/`
- `config/polymc-reborn/config.json`
- `compat.d/` (compatibility profiles)
- `mappings-v1.json`
- The exact old JAR files
- Your launch command

Put this backup outside your working directory. Then rehearse the changes on a disposable copy:

```
pmcr mapping validate
pmcr mapping diff
pmcr mapping dry-run
pmcr mapping backup
```

| Command | What it does |
|---|---|
| `validate` | Checks the Mapping Store for problems |
| `diff` | Shows what assignments changed |
| `dry-run` | Evaluates without committing anything |
| `backup` | Writes a backup under `config/polymc-reborn/backups/mappings/` and gives you an ID |

Stop if you see capacity pressure, corruption, unsupported content, or unexpected removals.

## Update and verify

1. Stop the test copy.
2. Replace only the intended JARs.
3. Start and wait for the final plan to lock.
4. Run `pmcr config validate`, `pmcr mapping validate`, `pmcr mapping diff`, and `pmcr report`.
5. Join with a clean client. Test existing inventories, placed blocks, recipes, and important interactions.
6. Disconnect, reconnect, and check the same objects again.

?> Registrations, profiles, and mappings all need a restart to take effect. Commands can't change a frozen plan on a running server.

## How to roll back

Stop the server. Restore the world, configuration, JARs, **and** Mapping Store from the same backup set. Never mix a newer world with older registry objects — you can lose content.

For mapping-only recovery:

```
pmcr mapping rollback <backup-id>
```

Use the ID that your own `pmcr mapping backup` command returned. Follow the restart path, then validate and retest.

!> **Never delete a content mod directly from your only live world.** The real modded objects are still stored in the world — removing their defining mod erases the registry entries, regardless of what the vanilla carrier showed. Rehearse removal on a copy, and keep `mappings-v1.json` unless a documented recovery procedure says otherwise.

If validation or rollback fails, see [configuration and mapping problems](../troubleshooting/configuration-and-mappings.md).
