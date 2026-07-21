# Mappings and recovery

A **mapping** is the link between a real server-side object and the vanilla form your players see. The **Mapping Store** (`config/polymc-reborn/mappings-v1.json`) preserves those assignments so things look the same after every restart.

!> Deleting `mappings-v1.json` can change how items look, use up the carrier pool differently, or break the connection between your world and its saved state. This file isn't a cache. Treat it like a world save.

## Routine checks

Run these before and after changing your mod set:

```
/pmcr mapping status
/pmcr mapping validate
/pmcr mapping diff
/pmcr mapping dry-run
```

| Command | What it tells you |
|---|---|
| `status` | Summary of the store — validity, hash, backup count |
| `validate` | Structural consistency check |
| `diff` | How the current plan differs from what's stored |
| `dry-run` | What a proposed operation would do, without committing it |

If `validate` reports corruption, stop. PolyMc Reborn won't silently replace a corrupt file. Preserve it along with your logs.

?> Carriers and block states are finite. If you get capacity warnings, you need to remove the unsupported change, add an explicit representation, or split your use case — not enable a broad override.

## Make a backup

Stop player activity, then:

```
/pmcr mapping backup
```

Save the identifier it returns. The backup goes to `config/polymc-reborn/backups/mappings/`. Also back up your world, `mods/`, and config at the same time — a mapping backup alone can't restore registry entries from a mod you've since removed.

## Roll back

```
/pmcr mapping rollback <backup-id>
```

Use only an ID your own server returned. Follow the restart instruction the command gives you, then run `mapping validate`, `mapping diff`, and test with a real client. Don't attempt rollback while players are actively changing inventories.

## When your mod set changes

- **Adding mods:** Rehearse on a copy. New content may consume carriers. Check `/pmcr why` on important IDs.
- **Removing mods:** Real world objects become unavailable. Rehearse removal on a copy first. Never just delete a content mod from the only live world.
- **Updating mods:** IDs can be renamed or removed. Compare reports, inspect key IDs, test with a clean client.

!> Never "repair" an unknown mapping error by deleting the store. If both the store and all backups are unusable, stop the server and ask for help — keep the original files.

For deeper troubleshooting, see [configuration and mapping problems](../troubleshooting/configuration-and-mappings.md).
