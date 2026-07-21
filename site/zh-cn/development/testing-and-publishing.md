# 验证与发布 Adapter

> **适合：** Adapter 作者

测试 Adapter 真正声称的行为，而不是目标模组有多大。边界狭窄且可复现的范围，比不带条件的“兼容”更有价值。

## 最小验证

使用世界副本，以及未安装目标内容模组的普通 Minecraft `26.1.2` 客户端。记录 Java、Loader、Fabric API、Polymer、PolyMc Reborn、Adapter 和目标模组精确版本。

每个映射物品或方块都要检查 `/pmcr why` 与报告、第一次连接和资源包加载、获取/放置/使用、背包或世界持久化、丢弃/破坏结果、断线和重连。GUI Adapter 还要覆盖每种允许和拒绝的点击；实体 Adapter 要覆盖追踪、移动、生命周期、距离和明确交互。连续做两次等价资源构建，确认相同输入得到相同 Hash。

还要有反例：精确匹配外的内容必须安全落到下一层，畸形输入必须被拒绝，原生 Polymer 内容必须保持原生。

## 如实描述结果

只有书面范围里的每个场景都通过，才能使用 `FULL_FOR_TESTED_SCOPE`。要列出 ID、版本、客户端设置和交互，并说明没测什么。不能把它缩写成整个模组“完全支持”。

一条有用的 Release Note 可以写：“在 Minecraft 26.1.2 和目标模组 X 版本 Y 下，ID A、B 通过普通客户端获取、使用和重连。状态：`FULL_FOR_TESTED_SCOPE`。GUI、实体、其他 ID 和未来版本不在范围内。”

## 发布

把 Adapter 作为独立的服务端 Fabric 模组发布。使用稳定 Mod ID 和 Provider ID，声明 `polymc-reborn` Entrypoint，锁定最低兼容 API/产品版本，不要捆绑 PolyMc Reborn、Polymer 或第二份 API。通过可信项目页面发布源码、许可证、变更记录、校验值、精确支持版本、范围和回滚说明。

目标模组、Minecraft、API 或 Polymer 更新后都要重跑该范围。不确定时缩小或删除规则，让系统安全关闭。
