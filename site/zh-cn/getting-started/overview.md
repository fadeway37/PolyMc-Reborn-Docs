# 概览

> Language: [English](/en/getting-started/overview.md)

本页面向首次评估 PolyMc Reborn 的服务端管理员。开始前请确认你能在世界副本上测试，并愿意把支持结论限定到实际模组版本和功能。

服务端按稳定注册表 ID 发现内容，`CompatibilityProvider` 提出带原因的候选，规划器按固定优先级形成不可变 `MappingPlan`，然后 Polymer 后端把选定结果应用为客户端表示。命令只能检查冻结计划，不能在线重映射。服务端真实注册对象、库存、AI、伤害和模组逻辑从不被客户端投影替代。

当前自动范围包括保守的语义物品载体，以及拥有完整、稳定碰撞/轮廓和明确 `variants` 模型的完整立方体方块。GUI 与实体必须由明确的 Java Adapter 注册。复杂形状、任意客户端渲染器、自动 GUI/实体猜测和不受约束的数据包改写会安全关闭。

建议评估顺序：

1. 核对[精确版本与依赖](/zh-cn/getting-started/requirements-and-installation.md)。
2. 在世界副本上完成[首次启动](/zh-cn/getting-started/first-start.md)。
3. 检查兼容性、Mapping Diff 和资源包报告。
4. 分别测试加入、物品、方块、GUI、实体、重连和资源包拒绝路径。
5. 仅对已验证功能作范围有限的支持声明。

> **不要做：** 不要同时安装原 PolyMc 或 PolyMc-Extra，不要删除 Mapping Store“重试”，不要把 `FALLBACK` 当成完整兼容，也不要让玩家先进入未经测试的生产世界。
