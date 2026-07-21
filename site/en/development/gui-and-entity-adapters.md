# GUI and entity adapters

> **For:** adapter authors

A custom GUI or entity carries behavior that cannot be inferred from its registry type. An adapter must state both the client form and the interactions that remain valid. Visual similarity alone is insufficient.

## GUI projection

`GuiProjectionAdapter` targets one registered server `MenuType`. Its `project` method receives the real `AbstractContainerMenu` and player, then returns a bounded vanilla projection. The supplied `Container` must be the actual authoritative container, never a copied inventory.

```java
registry.register(new GuiProjectionAdapter() {
    public Identifier id() {
        return Identifier.fromNamespaceAndPath("examplemod", "storage_gui");
    }

    public MenuType<?> serverMenuType() {
        return EXAMPLE_MENU_TYPE;
    }

    public GuiProjection project(AbstractContainerMenu menu, ServerPlayer player) {
        ExampleMenu source = (ExampleMenu) menu;
        return new GuiProjection(source.container(), 1,
                GuiSlotMapping.identity(9),
                GuiInteractionPolicy.safeStandard());
    }
});
```

Use `readOnly()` when observation is all you can prove. `safeStandard()` permits ordinary chest-like actions but deliberately excludes creative clone. Test pickup, shift-click, drag, hotbar/offhand swap, throw, pickup-all, close, disconnect, permission rejection, and simultaneous viewers. Never accept a client result without revalidating the real menu transaction.

## Entity projection

An `EntityProjectionAdapter` connects a real registered entity type to a vanilla surrogate. Interactions deny all by default:

```java
registry.register(EntityProjectionAdapter.of(
        "examplemod:example_entity",
        EXAMPLE_ENTITY_TYPE,
        EntityType.ARMOR_STAND,
        EntityProjectionInteraction.denyAll()));
```

Register through `registerEntityProjections`. The backend still checks session, tracking, dimension, liveness, and distance. If you allow use or attack, implement the explicit interaction and invoke behavior on the real target only after those guards. Keep `maxInteractionDistance` conservative.

Test spawn, tracking range, movement, metadata changes, dimension/reconnect, removal, damage, use, attack, passengers, and equipment you actually declare. A surrogate that remains after the real entity is removed is a failure.

Both projection APIs are explicit and currently experimental. Do not automatically classify unknown menus or entities. Unsupported is safer than an exploitable inventory or interaction.
