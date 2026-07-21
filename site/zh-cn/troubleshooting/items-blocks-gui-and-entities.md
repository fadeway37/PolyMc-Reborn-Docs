# 物品、方块、GUI 与实体

> Language: [English](/en/troubleshooting/items-blocks-gui-and-entities.md)

## 症状与边界

- **物品：** 显示为材料/工具等安全载体，客户端专用组件缺失。原因通常是启发式只能确认服务端语义，不能推断客户端 renderer。
- **方块：** 碰撞不支持、非完整方块 `UNSUPPORTED`、multipart/动态模型缺失。自动映射只接受稳定完整立方体、无不安全 block entity 表现且 `variants` 明确的 state。
- **GUI：** 无法打开、降级、事务不同步。只有明确 Adapter 提供真实 `Container`、1–6 行或 furnace 3 槽/4 属性、完整双射 slot map 和交互策略；不猜分页、自定义按钮或任意 Slot。
- **实体：** 不可见、投影重复、重连残留。仅明确 Adapter 选择注册的原版 surrogate；真实实体仍拥有 AI/生命/伤害。自动 surrogate、任意 metadata、leash/动画不支持。

## 检查

对问题注册 ID 运行 `/pmcr why <registry-id>`、`/pmcr diagnostics list <mod-id>` 与 `/pmcr report`。区分 `NATIVE`、`EXPLICIT`、`HEURISTIC`、`FALLBACK`、`UNSUPPORTED`、`ERROR`；检查 backend、strategy、degradation 和 warnings。GUI 记录操作类型/slot；实体记录 target/surrogate、距离、首次/重连和卸载。

## 安全修复

保留原生 Polymer 实现；为单个已理解内容添加明确 Provider/Adapter 或严格 Profile；修复资源并重启；无法忠实支持时禁用该内容或接受报告中的安全降级。Adapter 必须正/负测试权威库存、生命周期、距离和清理。

> **不要：** 强制覆盖原生 Polymer、把 barrier/invisible-marker 隔离称为兼容、按 Slot 数猜 GUI、按外观猜实体、复制客户端预测到服务端库存、自动接受复杂碰撞。

Issue 信息：精确模组/注册 ID、decision chain、状态、资源报告、操作步骤、服务端结果与客户端表现、GUI slot/实体生命周期上下文、重连结果和已审查支持包。
