# Update, backup, and rollback

Mod updates can rename or remove content. PolyMc Reborn records the client form used for each entry in `mappings-v1.json`, known as the **Mapping Store**. It belongs with the saved world state and is not a cache to clear during an update.

## Before you update anything

Stop the server and keep these together in one backup:

- The world
- `mods/`
- `config/polymc-reborn/config.json`
- `compat.d/` (compatibility profiles)
- `mappings-v1.json`
- The exact old JAR files
- Your launch command

Store the backup outside the server directory, then rehearse the update in a copy:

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

If this shows low capacity, corruption, or an unexpected removal, resolve the cause before continuing.

## Update and verify

1. Stop the test copy.
2. Replace only the intended JARs.
3. Start and wait for the final plan to lock.
4. Run `pmcr config validate`, `pmcr mapping validate`, `pmcr mapping diff`, and `pmcr report`.
5. Join from the client and test existing inventories, placed blocks, recipes, and important interactions.
6. Disconnect, reconnect, and check the same objects again.

Registrations, compatibility profiles, and mappings take effect after a restart. Inspection commands do not rewrite the current presentation while the server is running.

## How to roll back

Stop the server and restore the world, configuration, JARs, and Mapping Store from the same backup set. Mixing a newer world with older mod files can leave some registry IDs undefined and lose content.

For mapping-only recovery:

```
pmcr mapping rollback <backup-id>
```

Use the ID that your own `pmcr mapping backup` command returned. Follow the restart path, then validate and retest.

The vanilla form shown by the client does not turn world data into vanilla content. Rehearse a mod removal in a copy and keep `mappings-v1.json`; removing a content mod directly from the only live world can remove its registry IDs and the items that depend on them.

If validation or rollback fails, see [configuration and mapping problems](../troubleshooting/configuration-and-mappings.md).
