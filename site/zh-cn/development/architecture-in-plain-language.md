# 架构解说

这一页用一个番茄说明 PolyMc Reborn 启动时做了什么。先看完整过程，再认识代码里的类名，会比直接背术语容易得多。

## 问题

你的服务器上有 `farmersdelight:tomato`。Farmer's Delight 决定了它的食物行为、配方使用、堆叠大小和保存身份。一个原版客户端根本不认识 `farmersdelight:tomato`——它解码不了这个 Registry ID。所以我们需要向客户端展示一个它*能够*理解的东西，同时让服务器的真实 Tomato 保持不变。

那个"东西"叫**投影（projection）**——一个原版安全的外形，替身给真实物品。它不是替代品。服务器仍然拥有真实的 Tomato。

## 全景图

```
模组内容 (farmersdelight:tomato)
          │
          ▼
   ContentDescriptor        ←─ "关于这个物品的事实信息"
          │
          ▼
  CompatibilityProvider(s)  ←─ "我能处理这个！用纸作为载体"
          │
          ▼
       规划器 (Planner)      ←─ 选出胜者，冻结计划
          │
          ▼
    Polymer 后端            ←─ 创建原版覆盖层 + 资源包
          │
          ▼
   原版客户端               ←─ 看到 minecraft:paper + Tomato 名字/贴图
```

## 四个关键角色

**ContentDescriptor**——一个注册对象的信息卡片。记录 Registry ID、所属模组、内容类型（物品、方块等）以及分析出的属性。不包含客户端代码——只是元数据。

**CompatibilityProvider**——阅读 ContentDescriptor 并提出一个 **MappingDecision**，也就是“这个物品可以用哪种客户端外形、需要哪些资源”。Provider 只提供建议，不直接修改注册表或发送数据。

**规划器（Planner）**——收集所有 Provider 的提议，按固定顺序评估，把胜出的锁定为 **MappingPlan**。原生 Polymer 行为优先，然后是显式适配器、配置文件、启发式规则、fallback，最后 unsupported。

**后端（Backend）**——接受冻结的计划并应用。对我们来说就是 Polymer，创建客户端的覆盖层和资源包。API 保持后端细节抽象，这样你的适配器代码不依赖 Polymer 内部实现。

## 生命周期（按顺序）

1. Fabric 和内容模组注册它们的真实物品。
2. `PolyMcRebornEntrypoint` 回调触发——适配器注册 provider、资源和显式投影。
3. PolyMc Reborn 分析所有内容，向 provider 请求提议。
4. 规划器确定性选出优胜者，持久化映射，**冻结**计划。
5. 后端应用计划——构建客户端形式和资源包。
6. 命令和报告让你检查结果。新的注册需要等到下次启动。

这就是为什么 Provider 要在启动回调里注册：服务器开始接待玩家以后，展示方式应当保持稳定。

## 为什么有这些边界

- 客户端没有声明额外能力时，按普通 Minecraft 客户端处理。
- 模组自己提供的 Polymer 形式通常最了解自身内容，因此默认优先。
- 无法可靠表示的内容会使用较简单的形式，或暂时标记为不可用。
- GUI 的物品变化仍交给真实服务器菜单，实体交互也落在真实服务器实体上。
- 创造物品反向识别和通用数据包转换尚未开放，因为这两类错误很容易造成客户端与服务器状态不一致。

## 选择正确的工具

| 当你需要... | 用... |
|---|---|
| 纯数据分类（如"这个物品是食物"） | [兼容配置文件](compatibility-profiles.md) |
| 编程式的物品/方块决策 | [CompatibilityProvider](write-an-adapter.md) |
| 交互界面或实体行为 | [GUI/实体适配器](gui-and-entity-adapters.md) |
