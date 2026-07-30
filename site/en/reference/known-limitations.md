# Current limitations

PolyMc Reborn is meant to let clients join without installing the server's content mods. It can translate many items, blocks, and familiar interactions into forms the client understands, but a resource pack and server-side translation cannot replace every piece of client code.

This page is not a failure list. It is a guide to what usually works directly and what is worth trying before inviting players.

## Content that usually translates well

- ordinary items and common food, tool, and equipment properties;
- blocks and state changes that can be expressed with vanilla models;
- live plain text on Mod block entities that follow the vanilla sign contract;
- menus shaped like familiar vanilla containers;
- entities that can use a vanilla appearance;
- names, textures, models, sounds, particles, effects, and displayable recipes.

The real items and game logic remain on the server. A vanilla item or block shown by the client is only a visible form; it does not convert the modded content stored in the world.

## Where the experience can differ from a modded client

**Visuals may be simpler.** A resource pack can provide names, textures, and models; conventional inventories and text inherited from vanilla signs also have generic presentations. It cannot run a mod's own renderer, animation, shader, or arbitrary block-entity rendering code. Complex blocks may also need a close vanilla collision shape rather than an exact one. Sign text keeps its plain content and line layout, but click actions, hover events, and complex formatting are not forwarded.

**Special screens may keep only their core function.** Menus that resemble vanilla containers can be translated, and progress can be shown in a small read-only area. Custom buttons, drawing code, and unusual interactions may not carry over.

**Entities usually use a vanilla appearance.** Their AI, movement, damage, and saved state still run on the server, while the model and animation seen by the client can differ. Equipment, passengers, and special rendering also need individual checks.

**Unusual packets have no universal translator.** When a mod expects its own client code to handle network data, a resource pack cannot supply that code.

## Farmer's Delight today

Many practical routes work for common Farmer's Delight Refabricated items, crops, cutting boards, cabinets, cooking pots, feasts, and Canvas Sign text. It still cannot be promised as nearly identical to installing Farmer's Delight on the client. Some block shapes and collision, special visuals, automation routes, entities, and less common interactions need more work or individual testing.

If you plan to use the mod regularly, start with the [Farmer's Delight walkthrough](../getting-started/farmers-delight-tutorial.md), then try the recipes, machines, and blocks your players will actually use.

## A few options that are not ready

- `creative_reverse_mapping_enabled` does not yet have a safe implementation, so enabling it stops startup.
- `packet_fallback_enabled` is currently a reserved setting; enabling it does not create universal packet translation.
- A mod's own Polymer presentation takes priority by default. `override_native_polymer` only replaces it when paired with a specific narrow rule.

These boundaries keep the client and server from disagreeing about the same item. When something looks or behaves incorrectly, start with:

```
/pmcr why <registry-id>
```

It explains whether the content has a direct rule, an automatically recognised form, a simpler appearance, or no reliable path yet. You can then test that one piece of content without beginning with the full internal report.

## When a server is ready for players

A successful startup and login are only the beginning. Before opening the server, try the items, blocks, menus, entities, automation, and reconnect paths players will use most. A simpler appearance can be acceptable. Content disappearing, an incorrect interaction result, a disconnected client, or state that cannot be saved is a reason to stop and investigate.
