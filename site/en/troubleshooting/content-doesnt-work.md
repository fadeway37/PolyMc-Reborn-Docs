# Modded content doesn't work

The server-side object and what the client sees are two different things. A plain-looking item can still work correctly — the real modded object is on the server. And a pretty model doesn't prove the behavior is safe.

Start with:

```
/pmcr why <registry-id>
```

Then test on a copied world.

## Items

For any item, run through this checklist:

1. Give it to yourself: `/give @s <registry-id> 1`
2. Move it between inventory slots
3. Use it (eat, right-click, etc.)
4. Drop it and pick it back up
5. If relevant: store it in a chest, die with it, check after reconnect

A `FALLBACK` carrier with a correct name and working behavior is fine. `UNSUPPORTED` must not be forced onto players.

## Blocks

Place it, break it, check the drops. Verify collision, state changes (rotation, waterlogging), and reconnect persistence. A visually full cube doesn't mean collision or behavior matches. Complex shapes, block entities, and interactive states can't be reliably inferred.

## GUIs

A GUI is an interactive screen — this is the dangerous territory. The server must stay authoritative for every slot, click, and transaction. If no explicit GUI projection adapter exists for a screen:

- Use a supported vanilla menu form instead
- Mark the screen as unsupported

Duplicating items, accepting invalid clicks, or showing a slot the server doesn't own is a safety failure, not a cosmetic bug.

## Entities

Entity projections give a real server entity a vanilla-visible form. Test:
- Spawning and tracking range
- Movement, metadata changes, dimension changes
- Damage, use, and attack interactions
- Passengers and equipment
- Reconnect persistence

If the entity duplicates, becomes untrackable, or accepts an invalid interaction, stop testing. The projection is not safe.

## What next?

| Status | Action |
|---|---|
| `NATIVE` | Leave it alone — the mod's Polymer support handles it |
| `PROFILE` | Data-only rules are fine for simple classification |
| `UNSUPPORTED` (GUI/Entity) | Needs code in an adapter, not a config tweak |
| `UNSUPPORTED` (Item/Block) | Save the report, the minimal reproduction, and the exact ID |

For writing an adapter, see the [adapter guide](../development/write-an-adapter.md). For GUI/entity specifics, see [GUI and entity adapters](../development/gui-and-entity-adapters.md). If you're stuck, [ask for help](ask-for-help.md).
