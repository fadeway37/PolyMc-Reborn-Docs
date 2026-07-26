# Modded content doesn't work

The server stores the real modded content while the client sees its presentation. A plain-looking item can therefore work perfectly, and an attractive model does not by itself prove every interaction works.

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

When a `FALLBACK` item has the right name, behaviour, and reconnect state, treat it as a simplified appearance. `UNSUPPORTED` means there is no reliable client form for that content yet.

## Blocks

Place it, break it, check the drops. Verify collision, state changes (rotation, waterlogging), and reconnect persistence. A visually full cube doesn't mean collision or behavior matches. Complex shapes, block entities, and interactive states can't be reliably inferred.

## GUIs

A GUI can change inventory contents, so the important question is whether each click reaches the real server menu. If a screen has no suitable GUI projection:

- Use a supported vanilla menu form instead
- Keep that screen unavailable to the client for now

If items duplicate, invalid clicks take effect, or a slot exists only on the client, stop using that screen and keep the reproduction steps. This is more than a cosmetic problem.

## Entities

Entity projections give a real server entity a vanilla-visible form. Test:
- Spawning and tracking range
- Movement, metadata changes, dimension changes
- Damage, use, and attack interactions
- Passengers and equipment
- Reconnect persistence

If the entity duplicates, becomes untrackable, or accepts an invalid interaction, stop using that projection and keep the log.

## What next?

| Status | Action |
|---|---|
| `NATIVE` | The mod's own Polymer support handles it; start there when debugging |
| `PROFILE` | Data-only rules are fine for simple classification |
| `UNSUPPORTED` (GUI/Entity) | Usually needs a new general capability or adapter code |
| `UNSUPPORTED` (Item/Block) | Save the report, the minimal reproduction, and the exact ID |

For writing an adapter, see the [adapter guide](../development/write-an-adapter.md). For GUI/entity specifics, see [GUI and entity adapters](../development/gui-and-entity-adapters.md). If you're stuck, [ask for help](ask-for-help.md).
