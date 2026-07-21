# Uninstall

> Language: [简体中文](/zh-cn/getting-started/uninstall.md)

Uninstalling changes client presentation; it does not convert real modded world objects into vanilla content. With content mods still installed, vanilla-style clients may again encounter Registry Sync, Decoder, or unknown-content failures. Removing content mods as well may remove world objects. Test a copy first.

1. Stop the server and back up the world, `config/polymc-reborn/`, mod inventory, and resource-pack settings.
2. Run `/pmcr mappings validate` and `/pmcr mappings backup`; retain validation results.
3. Remove Reborn from server `mods/`; remove Polymer modules only after confirming nothing else needs them.
4. Do not delete `mappings-v1.json` or `backups/mappings/`. Retain them for safe restoration and carrier audit.
5. When removing server pack-push configuration, confirm clients are no longer offered the old pack.
6. Start a world copy and test the intended client path before changing production.

> **Do not mix implementations:** installing original PolyMc or PolyMc-Extra after removing Reborn is a separate migration, not a drop-in replacement. Never load multiple implementations or assume another project can consume this Mapping Store.

When restoring Reborn, use the matching Minecraft/dependency and mod set, then review [Mappings, Configuration, and Conflicts](/en/troubleshooting/mappings-config-and-conflicts.md).
