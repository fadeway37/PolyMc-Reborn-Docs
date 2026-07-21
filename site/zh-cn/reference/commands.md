# 命令参考

游戏内用 `/pmcr`，服务器控制台用 `pmcr`（不加斜杠）。完整根命令是 `/polymcreborn`。`/polymc` 仅在该名字空闲时可用——脚本应该坚持用 `/pmcr`。

`/pmcr about` 公开可用。其余命令需要 OP/管理员权限。任何命令都不能更改运行中的已冻结映射计划。

## 快速参考——全部命令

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

使用你自己的服务器返回的 ID，不是文档里的例子。配置、配置文件、注册和映射变更需要重启。报告和扫描不能把 unsupported 的内容变成 supported。
