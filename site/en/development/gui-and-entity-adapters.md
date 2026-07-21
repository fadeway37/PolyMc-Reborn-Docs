# GUI and entity adapters

Custom GUIs and entities carry behavior that can't be inferred from a registry type alone. An adapter needs to specify both the client form *and* which interactions are safe. Looking right visually isn't enough — the server must stay in control.

## GUI projections

A `GuiProjectionAdapter` targets one registered server `MenuType`. Its `project` method receives the real container menu and the player, then returns a bounded vanilla projection. The container you pass in must be the **actual authoritative container** — never a copied inventory.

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
| `readOnly()` | Player can look but not touch. Safest option when you're unsure. |
| `safeStandard()` | Chest-like actions allowed. Excludes creative clone. |

### What to test for GUIs

Pickup, shift-click, drag, hotbar/offhand swap, throw, pickup-all, close, disconnect, permission rejection, and **simultaneous viewers**. Every click path the client claims must be revalidated against the real menu transaction. The server is authoritative — never trust the client's word.

## Entity projections

An `EntityProjectionAdapter` links a real registered entity type to a vanilla surrogate. Interactions are denied by default:

```java
registry.register(EntityProjectionAdapter.of(
        "examplemod:example_entity",
        EXAMPLE_ENTITY_TYPE,
        EntityType.ARMOR_STAND,
        EntityProjectionInteraction.denyAll()));
```

Register through `registerEntityProjections`. The backend still enforces session, tracking, dimension, liveness, and distance checks. If you allow use or attack interactions, implement them explicitly — only invoke behavior on the real target after the guards pass. Keep `maxInteractionDistance` conservative.

### What to test for entities

Spawn, tracking range, movement, metadata changes, dimension changes, reconnect, removal, damage, use, attack, passengers, and equipment. A surrogate that outlives the real entity is a failure.

!> Both projection APIs are explicit and marked experimental. Don't try to auto-classify unknown menus or entities. Unsupported is safer than an exploitable inventory or interaction.

For writing your first basic provider, see [write an adapter](write-an-adapter.md). For the testing checklist, see [testing and publishing](testing-and-publishing.md).
