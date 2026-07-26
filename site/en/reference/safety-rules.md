# Protecting world and inventory data

PolyMc Reborn changes what the client sees; the world still stores real modded content. Once that distinction is clear, most safety guidance becomes a few ordinary server habits.

## Back up mappings with the world

`config/polymc-reborn/mappings-v1.json` records which vanilla form is used for each piece of modded content. It is part of the server's state, not a texture cache.

Keep these together in one server backup:

- the world;
- `mods/`;
- `config/polymc-reborn/`;
- launch arguments and the previous JAR versions.

Restoring them together keeps registry IDs, the mods that define them, and their visible mappings in agreement. Restoring only one part can leave an item definition or appearance without its matching state.

## Rehearse mod removal in a copy

Seeing paper or a vanilla block on the client does not mean the server converted that object into vanilla content. Removing a content mod also removes the registry IDs that its world data depends on.

Before removing or making a major update to a mod, copy the server, start the copy, and check inventories and placed blocks. This protects existing content; it is not a ceremony for a release process.

## Restart after configuration changes

Compatibility rules, mappings, and resource-pack settings are read during startup. Commands can explain current choices, create reports, and make backups, but they do not replace item appearances while players are online.

Changes therefore take effect after a normal restart. This also makes behaviour reproducible: every player sees the same set of choices during one server run.

## Understand the advanced options

| Option | Current meaning |
|---|---|
| `creative_reverse_mapping_enabled` | This is unfinished, and startup validation rejects `true`. |
| `packet_fallback_enabled` | This is currently reserved and does not enable general packet translation. |
| `override_native_polymer` | This permits a specific narrow rule to replace a mod's own Polymer form; enabling it alone replaces nothing. |

Ordinary servers can keep the defaults. These options are not shortcuts for appearance, capacity, or connection problems.

## Vanilla client forms are finite

Reborn reuses a limited pool of vanilla items and block states as visible forms. If a capacity notice appears, inspect `/pmcr mapping diff` to find which content requested new mappings, then choose better forms for important content or reduce the scope you do not need.

Deleting `mappings-v1.json` does not create capacity; it only discards existing assignments.

## Content that cannot be translated yet

When Reborn has no reliable path, it uses a simpler `FALLBACK` appearance or marks the content `UNSUPPORTED`. Try the real gameplay to decide whether a fallback is acceptable. Unsupported content should remain unavailable to the client for now.

That avoids harder-to-recover failures such as disconnects, incorrect transactions, or missing items. To improve support, keep the exact registry ID and reproduction steps, then extend the general runtime or write an adapter.
