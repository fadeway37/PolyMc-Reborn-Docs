# GUI and entity adapters

Custom GUIs and entities have clicks, damage, permissions, and other behaviour that a registry type cannot describe. An adapter defines both what the client sees and how an interaction returns to the real server object.

## GUI projections

A `GuiProjectionAdapter` targets one server `MenuType`. Its `project` method receives the menu currently in use and the player, then returns a vanilla form the client can show. The container in the example should come directly from the real menu; a copied inventory would let the client view state separate from the server transaction.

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

### Interaction policies

| Policy | When to use |
|---|---|
| `readOnly()` | The player can look but not change anything. Use it while reliable writes are not implemented. |
| `safeStandard()` | Chest-like actions allowed. Excludes creative clone. |

### What to test for GUIs

Cover pickup, Shift-click, drag, hotbar/offhand swap, throw, close, disconnect, permission rejection, and **simultaneous viewers**. Watch whether every item change appears in the real menu rather than only changing the client display.

## Entity projections

An `EntityProjectionAdapter` links a real registered entity type to a vanilla surrogate. Interactions are denied by default:

```java
registry.register(EntityProjectionAdapter.of(
        "examplemod:example_entity",
        EXAMPLE_ENTITY_TYPE,
        EntityType.ARMOR_STAND,
        EntityProjectionInteraction.denyAll()));
```

Register through `registerEntityProjections`. The backend still checks the session, tracking, dimension, liveness, and distance. When allowing use or attack, hand the action to the real target only after those checks pass. Choose `maxInteractionDistance` to match the actual gameplay.

### What to test for entities

Spawn, tracking range, movement, metadata changes, dimension changes, reconnect, removal, damage, use, attack, passengers, and equipment. A surrogate that outlives the real entity is a failure.

Both projection APIs are still marked experimental. For an unknown menu or entity, leave interaction unavailable until the behaviour and test scope are understood instead of guessing from a class name.

For writing your first basic provider, see [write an adapter](write-an-adapter.md). For the testing checklist, see [testing and publishing](testing-and-publishing.md).
