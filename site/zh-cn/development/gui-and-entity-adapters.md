# GUI 与实体适配器

自定义 GUI 和实体不仅有外形，还有点击、伤害、权限等行为，仅凭 Registry 类型很难推断。适配器需要同时说明客户端看见什么，以及交互应该如何回到真实服务器对象。

## GUI 投影

`GuiProjectionAdapter` 面向一个服务器 `MenuType`。`project` 方法拿到正在使用的真实菜单和玩家，再返回客户端能显示的原版形式。示例中的 container 应直接来自真实菜单；复制一份背包会让客户端操作与服务器状态脱节。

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

### 交互策略

| 策略 | 何时使用 |
|---|---|
| `readOnly()` | 玩家只能查看。还没有实现可靠写入时可以先用它。 |
| `safeStandard()` | 允许类似箱子的操作。排除创造模式复制。 |

### GUI 要测试什么

测试时覆盖普通拾取、Shift 点击、拖拽、快捷栏/副手交换、丢出、关闭、断线、权限拒绝，以及**多个玩家同时查看**。观察每次物品变化是否都出现在真实菜单中，而不是只改了客户端画面。

## 实体投影

`EntityProjectionAdapter` 将注册的实体类型连接到一个原版替身。交互默认全部拒绝：

```java
registry.register(EntityProjectionAdapter.of(
        "examplemod:example_entity",
        EXAMPLE_ENTITY_TYPE,
        EntityType.ARMOR_STAND,
        EntityProjectionInteraction.denyAll()));
```

通过 `registerEntityProjections` 注册。后端仍会检查会话、追踪、维度、存活状态和距离。允许 use 或 attack 时，在这些检查通过后把行为交给真实目标实体；`maxInteractionDistance` 应与实际玩法需要相符。

### 实体要测试什么

生成、追踪范围、移动、元数据变化、维度变化、重连、移除、伤害、使用、攻击、坐骑和装备。替身比真实实体活得更久就是失败。

这两个投影 API 仍标记为实验性。对未知菜单或实体，与其根据类名猜测，不如先不开放交互，等行为和测试范围都清楚后再添加。

写第一个基础 provider 看[编写适配器](write-an-adapter.md)。测试清单看[测试与发布](testing-and-publishing.md)。
