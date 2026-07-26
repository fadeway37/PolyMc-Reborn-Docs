# 更新、备份与回滚

模组更新可能重命名或移除内容。PolyMc Reborn 会把每项内容使用的客户端外形记录在 `mappings-v1.json` 中，这份记录叫**映射存储（Mapping Store）**。它和世界存档是一套状态，不是更新时可以顺手清掉的缓存。

## 更新之前

先停止服务器，并把下面这些放进同一份备份：

- 世界
- `mods/`
- `config/polymc-reborn/config.json`
- `compat.d/`（兼容性配置文件）
- `mappings-v1.json`
- 旧的 JAR 文件
- 启动命令

把备份放在服务器目录之外，再用一份副本预演更新：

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

如果这里出现容量不足、文件损坏或意外移除，先解决原因再继续更新。

## 更新并验证

1. 停止测试副本。
2. 只替换计划更换的 JAR。
3. 启动，等最终计划锁定。
4. 运行 `pmcr config validate`、`pmcr mapping validate`、`pmcr mapping diff` 和 `pmcr report`。
5. 从客户端连接，测试已有背包内容、放置的方块、配方和重要交互。
6. 断开、重连，再检查同一批物品。

注册内容、兼容配置和映射在重启后生效。查看命令不会在线改写当前展示。

## 如何回滚

停止服务器，从同一份备份恢复世界、配置、JAR 和 Mapping Store。新世界与旧模组文件混用时，一些 Registry ID 可能已经不存在，因此容易丢失内容。

仅恢复映射：

```
pmcr mapping rollback <backup-id>
```

用你自己 `pmcr mapping backup` 返回的 ID。按命令给的指示重启，然后验证和重测。

客户端看到的原版外形不会把世界里的内容变成原版物品。移除内容模组前，请在副本里预演，并保留 `mappings-v1.json`；直接从唯一的生产世界移除模组可能让相应 Registry ID 和物品一起消失。

如果验证或回滚失败，看[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。
