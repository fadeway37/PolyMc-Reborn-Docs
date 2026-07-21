# 更新、备份与回滚

> Language: [English](/en/getting-started/updating-backup-and-rollback.md)

更新前停止玩家加入，并备份世界、服务端 `config/`、`config/polymc-reborn/mappings-v1.json`、`compat.d/`、完整模组及版本清单、资源包配置和现有报告。Mapping Store 是生产数据，不是可丢弃缓存。

## 安全更新

1. 阅读目标版本 Release Notes，确认 Minecraft、Java、Loader、Fabric API、Polymer、配置 Schema、Mapping Schema/算法和 API 坐标。
2. 运行 `/pmcr mappings validate`、`/pmcr mappings diff`、`/pmcr mappings dry-run` 与 `/pmcr mappings backup`，记录备份 ID 和 SHA-256。
3. 关闭服务端，复制备份，更新精确 JAR 和依赖；不要同时改变不相关的模组集合。
4. 在世界副本启动，检查配置、兼容性、Mapping Diff、资源包和支持报告。
5. 测试加入、内容交互和重连，再开放生产实例。

`dry-run` 只序列化并哈希已计算提案，不写主存储或重建注册表。回滚命令 `/pmcr mappings rollback <backup-id>` 会验证路径、元数据、大小、SHA-256、Minecraft、Schema 和算法，创建安全备份，并暂存 `mappings-v1.rollback-pending.json` 及元数据。它不会替换当前冻结计划；下次启动前再次验证并激活。

> **禁止操作：** 不要直接删除、手工拼接或用旧文件覆盖 `mappings-v1.json`；不要删除一半 pending 文件；不要在错误版本上强行回滚。损坏、部分 pending 对、校验不符或算法不兼容应阻止启动，而不是静默重建。

若需要回退整个版本，同时恢复匹配的世界、配置、模组集、Mapping Store 与资源资产。回滚映射不能恢复已移除的注册对象或模组文件。
