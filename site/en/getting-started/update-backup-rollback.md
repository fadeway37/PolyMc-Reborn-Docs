# Update, backup, and rollback

> **For:** server administrators

An update can change Minecraft's catalogue of registered content. PolyMc Reborn preserves client-facing assignments in its Mapping Store so real content does not unexpectedly change appearance. This file is operational state, not disposable cache.

## Back up and inspect

Stop the server. Back up the world, `mods/`, `config/polymc-reborn/config.json`, `compat.d/`, `mappings-v1.json`, exact old JARs, and launch command as one matched set outside the working directory.

When the mod set changes, rehearse in a disposable copy and run:

```text
pmcr mapping validate
pmcr mapping diff
pmcr mapping dry-run
pmcr mapping backup
```

Validation checks the current store. Diff describes assignment changes. Dry run evaluates without committing proposed mapping state. Backup writes below `config/polymc-reborn/backups/mappings/` and returns an identifier. Stop for capacity pressure, unsupported content, corruption, or unexpected removals.

## Update and verify

1. Stop the test copy and replace only intended JARs.
2. Start and wait for the final plan to lock.
3. Run `pmcr config validate`, `pmcr mapping validate`, `pmcr mapping diff`, and `pmcr report`.
4. Join with an ordinary client. Test existing inventories, placed blocks, recipes, and important interactions.
5. Disconnect, reconnect, and check the same objects before updating live.

Registrations, profiles, and mappings require a controlled restart because commands do not mutate a frozen plan.

## Roll back safely

Stop the server. Restore world, configuration, JARs, and Mapping Store from the same backup set; mixing a newer world with older registry objects can lose content. For mapping-only recovery, use the recorded identifier:

```text
pmcr mapping rollback <backup-id>
```

Complete the documented restart path, then rerun validation and tests.

Never remove a content mod directly from the only live world. Its real objects remain server-authoritative, so removing their defining mod may erase registry entries regardless of their client appearance. Rehearse removal on a copy and keep `mappings-v1.json` unless a recovery procedure says otherwise. See [configuration and mapping problems](../troubleshooting/configuration-and-mappings.md) if validation or rollback fails.
