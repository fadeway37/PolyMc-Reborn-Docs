# 从这里开始排查

出问题时，先不要同时改很多设置。按下面的顺序一次确认一件事，通常很快就能把范围缩小。日志里最早出现的错误往往最有用，后面的重复消息多半只是连锁反应。

## 决策树

**1. 服务器能否成功启动到 "Done"？**
- **不能** → [服务器无法启动](server-wont-start.md)
- **能** → 运行 `/pmcr about`、`/pmcr config validate`、`/pmcr diagnostics status`、`/pmcr mapping validate`。如果都 OK，到 2。

**2. Minecraft 26.1.2 客户端能加入世界吗？**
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

复制日志里的**第一条**错误，并记录 Java、Minecraft、Fabric Loader、Fabric API、Polymer、PolyMc Reborn 和相关内容模组的版本。连接失败时，服务器和客户端两边的同一时间段日志都很有帮助。

为了试外观而删除 `mappings-v1.json`，可能会把一个显示问题变成存档问题。普通的原版外形有时只是有意的简化；真正值得优先处理的是断连、内容丢失和错误交互。
