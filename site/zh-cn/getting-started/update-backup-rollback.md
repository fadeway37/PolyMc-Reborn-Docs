# 更新、备份与回滚

模组更新可能改变 Minecraft 识别内容的方式。PolyMc Reborn 把模组物品的客户端展示方案保存在**映射存储（Mapping Store）**，也就是 `mappings-v1.json` 里，这样更新后物品不会莫名其妙改变外观。这个文件是运行状态——把它当世界存档对待，不是缓存。

## 更新之前

停止服务器。做一次包含以下**全部内容**的备份：

- 世界
- `mods/`
- `config/polymc-reborn/config.json`
- `compat.d/`（兼容性配置文件）
- `mappings-v1.json`
- 旧的 JAR 文件
- 启动命令

把备份放在运行目录之外。然后在一个可丢弃的副本上预演：

```
pmcr mapping validate
pmcr mapping diff
pmcr mapping dry-run
pmcr mapping backup
```

| 命令 | 做什么 |
|---|---|
| `validate` | 检查 Mapping Store 有没有问题 |
| `diff` | 显示哪些映射发生了变化 |
| `dry-run` | 评估而不提交任何内容 |
| `backup` | 写入备份到 `config/polymc-reborn/backups/mappings/`，返回一个 ID |

如果遇到容量压力、损坏、不支持的内容或意外的移除，先停下来。

## 更新并验证

1. 停止测试副本。
2. 只替换计划更换的 JAR。
3. 启动，等最终计划锁定。
4. 运行 `pmcr config validate`、`pmcr mapping validate`、`pmcr mapping diff` 和 `pmcr report`。
5. 用干净客户端连接。测试已有背包内容、放置的方块、配方、重要交互。
6. 断开、重连，再检查同一批物品。

?> 注册表、配置文件、映射变更都需要重启生效。命令改不了运行中的已冻结计划。

## 如何回滚

停止服务器。从**同一个备份集**恢复世界、配置、JAR **和** Mapping Store。千万别把新世界和旧注册表混着用——内容会丢。

仅恢复映射：

```
pmcr mapping rollback <backup-id>
```

用你自己 `pmcr mapping backup` 返回的 ID。按命令给的指示重启，然后验证和重测。

!> **永远不要直接从唯一的生产世界上删除内容模组。** 真实的模组物品还存留在世界里——删除它们的定义模组会抹掉注册表条目，不管原版载体显示什么。在副本上预演删除，保留好 `mappings-v1.json`，除非有文档化恢复流程明确说不用。

如果验证或回滚失败，看[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。
