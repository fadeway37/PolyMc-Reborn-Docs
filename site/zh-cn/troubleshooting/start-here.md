# 从这里开始排查

出问题了。在同时改十个设置之前，停下来，走这个决策树。一次改一个，并且保留第一条错误信息——后面的连锁反应通常会误导你。

## 决策树

**1. 服务器能否成功启动到 "Done"？**
- **不能** → [服务器无法启动](server-wont-start.md)
- **能** → 运行 `/pmcr about`、`/pmcr config validate`、`/pmcr diagnostics status`、`/pmcr mapping validate`。如果都 OK，到 2。

**2. 干净 Minecraft 26.1.2 客户端能加入世界吗？**
- **不能** → [客户端无法加入](client-cant-join.md)
- **能** → 记下资源包有没有加载。到 3。

**3. 名字、贴图、模型有问题——但交互功能正常？**
- **是** → [资源包或模型问题](resource-pack-or-models.md)
- **否** → 到 4。

**4. 某个具体物品、方块、GUI、实体行为异常？**
- **是** → 先跑 `/pmcr why <registry-id>`，再看[内容不工作](content-doesnt-work.md)
- **否** → 到 5。

**5. 问题是在修改 JSON 配置、配置文件、映射或模组集合之后开始的？**
- **是** → [配置与映射问题](configuration-and-mappings.md)
- **否** → 到 6。

**6. 还是找不到原因？**
- 跑 `/pmcr report`，做一个脱敏 bundle，然后[求助](ask-for-help.md)。

## 先保留证据

复制日志里的**第一条**错误，不是后面重复的几千行。记录每一个版本：Java、Minecraft、Fabric Loader、Fabric API、Polymer、PolyMc Reborn、涉及的内容模组。连接失败时服务器和客户端的日志都要保留。

!> 永远不要删 `mappings-v1.json` 或乱开危险覆盖开关来"试一下"。一个朴素的 vanilla carrier 可能是故意的安全降级——但断连、物品丢失、或强推 `UNSUPPORTED` 内容是真正的问题。分清这两种情况，你就不会在追视觉问题时破坏服务器数据。
