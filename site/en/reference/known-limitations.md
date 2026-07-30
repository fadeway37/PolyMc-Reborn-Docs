# Current limitations

PolyMc Reborn is meant to let clients join without installing the server's content mods. It can translate many items, blocks, and familiar interactions into forms the client understands, but a resource pack and server-side translation cannot replace every piece of client code.

This page is not a failure list. It is a guide to what usually works directly and what is worth trying before inviting players.

## Content that usually translates well

- ordinary items and common food, tool, and equipment properties;
- blocks and state changes that can be expressed with vanilla models;
- small live item views from block entities that expose a normal container,
  Fabric item storage, or ordinary saved item stacks;
- generated sign surfaces and live plain text when a Mod follows Minecraft's
  normal sign contracts;
- menus shaped like familiar vanilla containers;
- entities that can use a vanilla appearance, including item-bearing
  projectiles that expose Minecraft's standard item contract;
- names, textures, models, sounds, standard particle sprite lists, semantic
  effect presentations, and displayable recipes.

The real items and game logic remain on the server. A vanilla item or block shown by the client is only a visible form; it does not convert the modded content stored in the world.

## Where the experience can differ from a modded client

**Visuals may be simpler.** A resource pack can provide names, textures, and
models. Reborn can also reuse an unambiguous local sign sheet, show a small
view of conventionally stored items, and animate the standard sprite list of
a simple particle. It cannot run a mod's own renderer, animation, shader, or
arbitrary block-entity and particle code. A particle may therefore keep its
own artwork while its motion, lighting, fading, or lifetime still differs.
Complex blocks may need a close vanilla collision shape rather than an exact
one. Sign text keeps its plain content and line layout, but click actions,
hover events, and complex formatting are not forwarded.

**Special screens may keep only their core function.** Menus that resemble vanilla containers can be translated, and progress can be shown in a small read-only area. Custom buttons, drawing code, and unusual interactions may not carry over.

**Entities usually use a vanilla appearance.** Their AI, movement, damage, and
saved state still run on the server, while the model and animation seen by the
client can differ. A projectile that exposes a normal item can use that item's
generated model, but custom animation and tracked renderer data still need
individual checks.

**Unusual packets have no universal translator.** When a mod expects its own client code to handle network data, a resource pack cannot supply that code.

## Farmer's Delight today

Many practical routes work for common Farmer's Delight Refabricated items,
crops, cutting boards, cabinets, cooking pots, feasts, Canvas Sign surfaces
and text, conventionally stored items, standard particle sprites, and its
item-bearing projectile. It still cannot be promised as nearly identical to
installing Farmer's Delight on the client. Several non-standard block shapes
have no exact client collision carrier, and effect icons, custom particle
motion, automation, game modes, and less common interactions still need more
work or individual testing.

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
