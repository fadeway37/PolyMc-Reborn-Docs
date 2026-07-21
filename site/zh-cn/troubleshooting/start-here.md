# 从这里开始排查

> **适合：** 服务器管理员

不要一次改好几个设置。先保留第一条错误、精确模组集合和 Mapping Store，再走第一条符合现象的分支。

## 判断路线

1. **服务器能到达 Minecraft 的 “Done” 日志吗？**
   - 不能：看[服务器无法启动](server-wont-start.md)。
   - 能：执行 `/pmcr about`、`/pmcr config validate`、`/pmcr diagnostics status` 和 `/pmcr mapping validate`。
2. **干净的 Minecraft `26.1.2` 客户端能进入世界吗？**
   - 不能：看[客户端无法加入](client-cant-join.md)。
   - 能：记录资源包是否完整加载。
3. **交互能用，但名称、纹理或模型不对吗？**
   - 是：看[资源包或模型异常](resource-pack-or-models.md)。
4. **某个物品、方块、GUI 或实体行为错误吗？**
   - 是：执行 `/pmcr why <registry-id>`，再看[模组内容不能正常使用](content-doesnt-work.md)。
5. **问题是否在编辑 JSON、Profile、映射或模组集合后出现？**
   - 是：看[配置与映射问题](configuration-and-mappings.md)。
6. **仍无法归类？**
   - 执行 `/pmcr report`，生成脱敏支持包，再按[如何求助](ask-for-help.md)整理。

## 先保留证据

复制服务端第一条错误及附近上下文，不要只交几千行重复异常。记录 Java、Minecraft、Fabric Loader、Fabric API、Polymer、PolyMc Reborn 和相关内容模组版本。连接失败时保留服务端与客户端两边日志。不要删除 `config/polymc-reborn/mappings-v1.json`，也不要拿危险覆盖开关试运气。

看起来像普通原版物品，可能只是安全显示降级；断线、真实物品丢失、服务端事务错误，或强行发送 `UNSUPPORTED` 对象，才是功能或安全故障。分清这两类问题，才能避免修外观时破坏服务端状态。
