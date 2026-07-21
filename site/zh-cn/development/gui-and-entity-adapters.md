# GUI 与实体适配

> Language: [English](/en/development/gui-and-entity-adapters.md)

GUI 与实体 API 为 `@Experimental`、明确注册且安全范围有限；不要从注册类型自动推断。

## GUI

`GuiProjectionAdapter` 必须实现 `Identifier id()`、`MenuType<?> serverMenuType()`、`GuiProjection project(AbstractContainerMenu sourceMenu, ServerPlayer player)`。在 entrypoint 中：

```java
@Override
public void registerGuiProjections(GuiProjectionRegistry registry) {
    registry.register(new ExampleGuiAdapter());
}
```

`GuiProjection` 必须持有真实权威 `Container`。标准容器为 1–6 行、完整双射 `GuiSlotMapping` 与明确 `GuiInteractionPolicy`；`GuiProjection.furnace` 要求 3 个真实槽和至少 4 个 `ContainerData` 属性。客户端预测永不复制为权威库存；非法 slot/button 触发 resync。分页、自定义按钮、动态布局、任意 Slot 与 creative clone 不支持。

## 实体

`EntityProjectionAdapter<T>` 提供 namespaced `id()`、真实 `targetType()`、注册的原版 `surrogateType()`，以及有界距离/有限 offset/明确 interaction；注册：

```java
@Override
public void registerEntityProjections(EntityProjectionRegistry registry) {
    registry.register(new ExampleEntityAdapter());
}
```

surrogate 只是表现；真实实体仍控制位置、生命周期、生命、AI、伤害和持久化。使用/攻击需 current generation、同 level、active tracking、有限 hit data 和 0–16 内的 Adapter 距离。可明确添加一个原版 passenger 和有界原版 equipment；自动选择、leash、任意 metadata/动画、dimension 特化不支持。

验证 GUI 的 pickup/quick move/drag/hotbar/offhand/throw/pickup-all、拒绝 clone/畸形/重放、close/disconnect 清理与库存守恒。验证实体 spawn/move/name/glow、允许/拒绝交互、距离、异常 Adapter、unload/replacement/stop/reconnect 清理、capacity。Late/duplicate/unregistered/non-vanilla 注册必须失败。
