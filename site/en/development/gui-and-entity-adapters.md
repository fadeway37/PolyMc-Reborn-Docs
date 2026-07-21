# GUI and Entity Adapters

> Language: [简体中文](/zh-cn/development/gui-and-entity-adapters.md)

GUI and entity APIs are `@Experimental`, explicitly registered, and narrowly safe. Never infer them from a registry type.

## GUI

`GuiProjectionAdapter` implements `Identifier id()`, `MenuType<?> serverMenuType()`, and `GuiProjection project(AbstractContainerMenu sourceMenu, ServerPlayer player)`. Register in the entrypoint:

```java
@Override
public void registerGuiProjections(GuiProjectionRegistry registry) {
    registry.register(new ExampleGuiAdapter());
}
```

`GuiProjection` must retain the real authoritative `Container`. Standard containers use 1–6 rows, a complete bijective `GuiSlotMapping`, and explicit `GuiInteractionPolicy`; `GuiProjection.furnace` requires three real slots and at least four `ContainerData` properties. Client prediction is never copied into authoritative inventory; illegal slot/button values cause resync. Paging, custom buttons, dynamic layouts, arbitrary Slots, and creative clone are unsupported.

## Entity

`EntityProjectionAdapter<T>` supplies namespaced `id()`, real `targetType()`, registered vanilla `surrogateType()`, bounded distance, finite offset, and explicit interaction. Register it:

```java
@Override
public void registerEntityProjections(EntityProjectionRegistry registry) {
    registry.register(new ExampleEntityAdapter());
}
```

The surrogate is presentation only; the real entity owns position, lifetime, health, AI, damage, and persistence. Use/attack needs current generation, same level, active tracking, finite hit data, and Adapter distance within 0–16. One explicit vanilla passenger and bounded vanilla equipment are available. Automatic choice, leashes, arbitrary metadata/animations, and dimension specialization are unsupported.

Test GUI pickup/quick move/drag/hotbar/offhand/throw/pickup-all, rejection of clone/malformed/replay, close/disconnect cleanup, and inventory conservation. Test entity spawn/move/name/glow, accepted/rejected interactions, distance, Adapter exceptions, unload/replacement/stop/reconnect cleanup, and capacity. Late, duplicate, unregistered, or non-vanilla registration must fail.
