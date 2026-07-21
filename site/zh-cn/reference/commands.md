# 命令参考

> **适合：** 服务器管理员

游戏中使用 `/pmcr`，完整根命令是 `/polymcreborn`。`/polymc` 只有名称空闲时才存在，脚本不要使用。控制台省略斜杠。`about` 可公开执行，其余命令需要 Game Master/OP 权限。任何命令都不会修改冻结映射计划。

| 命令 | 用途 | 是否改状态 |
|---|---|---|
| `/pmcr about` | 显示产品、Minecraft 和后端摘要。 | 否 |
| `/pmcr scan` | 统计冻结计划。 | 否 |
| `/pmcr report [json\|markdown]` | 刷新全部报告或指定格式。 | 写报告 |
| `/pmcr why <registry-id>` | 解释准确 ID 的决定和候选。 | 否 |
| `/pmcr pack build` | 构建 `polymc-reborn-resource-pack.zip` 和报告。 | 写文件 |
| `/pmcr config validate` | 验证 `config.json` 与 `compat.d/`。 | 否 |
| `/pmcr diagnostics status` | 概述诊断策略和记录。 | 否 |
| `/pmcr diagnostics validate` | 验证 `diagnostics-policy.json`。 | 否 |
| `/pmcr diagnostics why <code>` | 解释某个诊断代码。 | 否 |
| `/pmcr diagnostics list [mod-id]` | 最多列 100 条，可按模组筛选。 | 否 |
| `/pmcr support bundle [status]` | 生成本地脱敏 ZIP，或显示最新状态。 | 生成时写文件 |
| `/pmcr mapping status` | 显示有效性、Hash、Schema、算法和备份。 | 否 |
| `/pmcr mapping validate` | 严格验证 `mappings-v1.json`。 | 否 |
| `/pmcr mapping diff` | 显示启动映射差异。 | 否 |
| `/pmcr mapping dry-run` | 计算候选字节/Hash，不写文件。 | 否 |
| `/pmcr mapping backup` | 写出验证备份并返回 ID。 | 写备份 |
| `/pmcr mapping rollback <backup-id>` | 验证并暂存下一次重启回滚。 | 写暂存状态 |
| `/pmcr mappings …` | 相同映射子命令的别名。 | 同上 |
| `/pmcr stats` | 显示映射、缓存、GUI 和实体计数。 | 否 |
| `/pmcr client-profile <player>` | 查看档案；未知客户端默认 `VANILLA`。 | 否 |

示例：

```text
/pmcr why farmersdelight:tomato
/pmcr diagnostics list farmersdelight
/pmcr mapping rollback <backup-id>
/pmcr client-profile Steve
```

回滚应使用自己服务器返回的 ID。配置、Profile、注册或映射变化需要重启；报告和扫描不能让不支持内容变成支持。
