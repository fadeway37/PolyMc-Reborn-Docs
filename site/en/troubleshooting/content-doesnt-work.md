# Modded content does not work

> **For:** server administrators and mod developers

The server object and the client's presentation are separate. A plain model can still operate correctly because the real modded item remains on the server. Conversely, a good-looking model does not prove its transaction or behavior is safe.

Start with `/pmcr why <registry-id>` and test on a copied world.

## Items and blocks

For an item, test give, stack, move between slots, use, drop/pickup, death or storage if relevant, and reconnect. Check the displayed identity after the pack loads. A `FALLBACK` carrier can be acceptable; `UNSUPPORTED` must not be forced.

For a block, verify placement, breaking, drops, collision, state changes, and reconnect. Complex shapes, block entities, client renderers, and interactive state cannot be inferred reliably. A visually full cube is not proof that collision or behavior matches.

## GUIs

A GUI is an interactive screen. The server must remain authoritative for slots, clicks, permissions, and transactions. A resource pack cannot invent client code for a custom screen. If no explicit GUI projection adapter exists, use a supported vanilla menu form or mark the screen unsupported. Duplication, accepting an invalid click, or displaying a slot the server does not own is a safety failure.

## Entities

An entity projection gives a real server entity a client-understood visible form. Movement, metadata, tracking, interaction, damage, and removal all need explicit handling. A model that appears once but desynchronizes later is not compatible. Stop testing if the entity duplicates, becomes untrackable, or accepts an invalid interaction.

## What to do next

`NATIVE` should normally be left to the mod's Polymer support. `PROFILE` can describe known data-only rules. GUI and entity behavior usually needs code in an adapter. Save the report, minimal reproduction, and exact ID, then use the [adapter guide](../development/write-an-adapter.md) or [ask for help](ask-for-help.md).
