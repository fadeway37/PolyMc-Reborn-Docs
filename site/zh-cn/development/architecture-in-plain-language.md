# 用直白语言理解架构

> **适合：** 模组开发者

假设服务器中有 `farmersdelight:tomato`。它必须一直是真实 Tomato，因为食物行为、配方、堆叠和存档身份都由 Farmer’s Delight 决定。普通客户端不认识这个 Registry ID，所以会收到一个能解码的原版物品形式，以及帮助识别它的资源包。这种可见形式叫 Projection（投影），不是把服务端对象替换掉。

## 四个真正有用的名称

`ContentDescriptor` 是一个服务端注册对象的事实卡片，包含 Registry ID、所属模组、内容类型和已分析属性，不包含客户端实现。

`CompatibilityProvider` 查看这张卡片，可以提出一个 `MappingDecision`。决定会说明策略、客户端载体、资源、置信度、降级程度、警告和理由链。Provider 只提案，不修改 Registry，也不发数据包。

规划器以稳定顺序评估 Provider，把胜出的决定冻结成 `MappingPlan`。原生 Polymer 默认最先，其后依次是经过狭窄授权的管理员规则、明确 Adapter、旧 API、Profile、启发式、回退和不支持层级。

Backend（后端）负责应用冻结决定。Polymer 后端建立客户端 Overlay 和资源，真实服务端注册仍是权威。公开合同保持后端中立，能避免每个 Adapter 都依赖 Polymer 实现类型。

## 生命周期

1. Fabric 和内容模组注册真实对象。
2. `PolyMcRebornEntrypoint` 回调注册 Provider、资源和明确 Projection。
3. PolyMc Reborn 分析内容，并向 Provider 收集候选。
4. 规划器以确定顺序选择、持久化相应分配并冻结计划。
5. 后端应用客户端显示行为，并构建确定的资源。
6. 命令和报告解释结果，不会修改冻结计划。

这就是禁止晚注册的原因。玩家背包里已有物品时再通过在线命令更换载体，会让不同客户端看到矛盾状态。

## 安全边界

未知客户端按原版处理；原生 Polymer 受到保护；不安全内容会成为 `UNSUPPORTED` 或保守 `FALLBACK`，不会凭空猜测。GUI 事务仍绑定真实容器，实体交互仍指向真实服务端实体。Creative Reverse Mapping、通用数据包转换和可信模组客户端直通都不是可用的逃生开关。

有限数据规则用 Profile，具有程序逻辑的物品或方块知识用 Provider，涉及事务或交互时用明确 GUI/实体 Adapter。
