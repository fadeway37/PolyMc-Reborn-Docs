# GUI 与实体适配器

自定义 GUI 和实体带有仅凭注册表类型推断不出的行为。适配器需要同时指定客户端形式和哪些交互是安全的。光看起来对是不够的——服务器必须保持控制权。

## GUI 投影

`GuiProjectionAdapter` 针对一个注册的服务器 `MenuType`。它的 `project` 方法接收真实的容器菜单和玩家，然后返回一个有界原版投影。你传入的 container 必须是**实际权威容器**——绝不能是复制的背包。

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
| `readOnly()` | 玩家只能看不能碰。不确定时这是最安全的选择。 |
| `safeStandard()` | 允许类似箱子的操作。排除创造模式复制。 |

### GUI 要测试什么

拾取、Shift 点击、拖拽、快捷栏/副手交换、丢出、一键拾取、关闭、断线、权限拒绝、以及**多个玩家同时看着同一个界面**。客户端声称的每个点击路径必须重新验证到真实菜单交易。服务器是权威——永远不要相信客户端的说法。

## 实体投影

`EntityProjectionAdapter` 将注册的实体类型连接到一个原版替身。交互默认全部拒绝：

```java
registry.register(EntityProjectionAdapter.of(
        "examplemod:example_entity",
        EXAMPLE_ENTITY_TYPE,
        EntityType.ARMOR_STAND,
        EntityProjectionInteraction.denyAll()));
```

通过 `registerEntityProjections` 注册。后端仍然执行会话、追踪、维度、存活、距离检查。如果你允许 use 或 attack 交互，要显式实现——只在守卫检查通过之后，在真正的目标实体上调用行为。`maxInteractionDistance` 保持保守。

### 实体要测试什么

生成、追踪范围、移动、元数据变化、维度变化、重连、移除、伤害、使用、攻击、坐骑和装备。替身比真实实体活得更久就是失败。

!> 两个投影 API 都是显式的并标记为实验性。不要尝试自动分类未知菜单或实体。unsupported 比可被利用的背包或交互更安全。

写第一个基础 provider 看[编写适配器](write-an-adapter.md)。测试清单看[测试与发布](testing-and-publishing.md)。
