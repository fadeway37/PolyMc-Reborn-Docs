# Mappings and recovery

> **For:** server administrators

A mapping connects a real server registry object to a form an ordinary client can display. The Mapping Store at `config/polymc-reborn/mappings-v1.json` preserves those assignments across restarts. Deleting it can change appearances, exhaust a limited carrier pool differently, or separate a world from the state that described it.

## Routine checks

Use these before and after a mod-set change:

```text
/pmcr mapping status
/pmcr mapping validate
/pmcr mapping diff
/pmcr mapping dry-run
```

`status` summarizes the store. `validate` checks structure and consistency. `diff` shows how the current plan differs. `dry-run` evaluates the proposed operation without committing it. If corruption is reported, PolyMc Reborn does not silently replace the file with empty state. Preserve it and the logs.

Mappings are finite where vanilla carriers or block states are finite. Capacity warnings mean you should remove the unsupported plan change, add an explicit compatible representation, or split the use case—not enable a broad override.

## Make a recoverable backup

Stop player activity, then run:

```text
/pmcr mapping backup
```

Record the returned identifier. The file is stored under `config/polymc-reborn/backups/mappings/`. Also back up the world, exact `mods/`, and configuration. A mapping backup alone cannot restore registry objects removed with a mod.

To prepare a rollback:

```text
/pmcr mapping rollback <backup-id>
```

Use only an identifier returned by your server. Follow the command's restart instruction, then run `mapping validate`, `mapping diff`, and a real client test. Do not attempt rollback while players continue changing inventories or worlds.

## When the mod set changes

Adding a mod can consume new representations. Removing one can make real world objects unavailable. Updating can rename or remove IDs. Rehearse the exact change on a copied world, compare reports, inspect important IDs with `/pmcr why`, and reconnect a clean client.

Never “repair” an unknown mapping error by deleting the store. If the store and all backups are unusable, keep the server stopped and ask for help with the original files. See [configuration and mapping problems](../troubleshooting/configuration-and-mappings.md).
