# 命令参考

游戏内命令以 `/pmcr` 开头，服务器控制台不写开头的斜杠。`/polymcreborn` 是完整名称，`/polymc` 只在没有其他模组占用时可用；写脚本时用 `/pmcr` 最稳定。

`/pmcr about` 可以让任何玩家查看版本，其余命令需要管理员权限。内容展示方案在启动时确定，所以这里的命令主要用于查看、生成文件、备份和安排下次启动的回滚。

## 命令一览

| 命令 | 做什么 | 写文件？ |
|---|---|---|
| `/pmcr about` | 版本和后端摘要 | 否 |
| `/pmcr scan` | 统计冻结计划 | 否 |
| `/pmcr report [json\|markdown]` | 写入兼容性报告 | 是 |
| `/pmcr why <registry-id>` | 解释单个物品的映射决策 | 否 |
| `/pmcr pack build` | 构建资源包 | 是 |
| `/pmcr config validate` | 验证 `config.json` 和 `compat.d/` | 否 |
| `/pmcr diagnostics status` | 诊断策略摘要 | 否 |
| `/pmcr diagnostics validate` | 验证 diagnostics-policy.json | 否 |
| `/pmcr diagnostics why <code>` | 解释诊断码 | 否 |
| `/pmcr diagnostics list [mod-id]` | 列出至多 100 条诊断记录 | 否 |
| `/pmcr support bundle [status]` | 创建脱敏档案或检查最后一次 | 创建时是 |
| `/pmcr mapping status` | 存储有效性、哈希、schema、备份 | 否 |
| `/pmcr mapping validate` | 严格验证 mappings-v1.json | 否 |
| `/pmcr mapping diff` | 显示启动时的映射差异 | 否 |
| `/pmcr mapping dry-run` | 评估提议变更但不写入 | 否 |
| `/pmcr mapping backup` | 写入已验证备份，返回 ID | 是 |
| `/pmcr mapping rollback <backup-id>` | 为下次重启存档回滚 | 是 |
| `/pmcr mappings …` | 以上映射命令的别名 | 同上 |
| `/pmcr stats` | 映射、缓存、GUI、实体计数 | 否 |
| `/pmcr client-profile <player>` | 展示客户端能力（未知 = VANILLA） | 否 |

## 示例

```
/pmcr why farmersdelight:tomato
/pmcr diagnostics list farmersdelight
/pmcr mapping rollback abc123
/pmcr client-profile Steve
```

回滚命令中的 ID 使用本服务器实际返回的值。配置、兼容规则、注册和映射在重启后生效。报告与扫描只解释当前状态，不会自行改变内容的处理方式。
