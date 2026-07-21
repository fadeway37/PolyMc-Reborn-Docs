# GUI 与实体 Adapter

> **适合：** Adapter 作者

自定义 GUI 或实体带有无法从 Registry 类型猜出的行为。Adapter 必须同时说明客户端形式和仍然有效的交互，只看外观相似远远不够。

## GUI Projection

`GuiProjectionAdapter` 以一个已注册的服务端 `MenuType` 为目标。`project` 接收真实 `AbstractContainerMenu` 和玩家，返回受限制的原版 Projection。传入的 `Container` 必须是真实权威容器，不能是复制背包。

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

只能证明可查看时用 `readOnly()`。`safeStandard()` 允许普通箱子式操作，但有意禁用 Creative Clone。要测试拾取、Shift 点击、拖动、快捷栏/副手交换、丢弃、全部拾取、关闭、断线、权限拒绝和多人同时查看。客户端给出的结果必须在真实菜单事务上重新验证。

## Entity Projection

`EntityProjectionAdapter` 把真实注册实体类型连接到原版替身，交互默认全部拒绝：

```java
registry.register(EntityProjectionAdapter.of(
        "examplemod:example_entity",
        EXAMPLE_ENTITY_TYPE,
        EntityType.ARMOR_STAND,
        EntityProjectionInteraction.denyAll()));
```

通过 `registerEntityProjections` 注册。后端仍会检查会话、追踪、维度、存活和距离。需要允许使用或攻击时，要实现明确交互，并在守卫通过后只调用真实目标行为。`maxInteractionDistance` 应保持保守。

测试实际声明的生成、追踪距离、移动、元数据变化、跨维度/重连、移除、伤害、使用、攻击、乘客和装备。真实实体删除后替身仍存在就是失败。

两类 Projection API 都要求显式注册，目前仍是 Experimental。不要自动分类未知菜单或实体；不支持比可利用的背包或交互更安全。
