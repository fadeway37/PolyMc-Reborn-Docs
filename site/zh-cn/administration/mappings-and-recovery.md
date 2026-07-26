# 映射与恢复

服务器里是真实的模组物品，客户端看到的是它的原版外形。两者之间的对应关系叫作**映射（mapping）**，保存在 `config/polymc-reborn/mappings-v1.json`。保存这份文件后，服务器重启也会继续使用相同外形。

`mappings-v1.json` 不是可以随手清理的缓存。删除它可能让已有物品换外形，或让世界里的内容与原来的映射失去对应关系。备份世界时请把它一起带上。

## 日常检查

在更改模组前后运行这些：

```
/pmcr mapping status
/pmcr mapping validate
/pmcr mapping diff
/pmcr mapping dry-run
```

| 命令 | 告诉你什么 |
|---|---|
| `status` | 存储概览——有效性、哈希、备份数 |
| `validate` | 结构一致性检查 |
| `diff` | 当前计划和已存储的有什么不同 |
| `dry-run` | 提议的操作会做什么，不真的做 |

如果 `validate` 报告文件损坏，先保留原文件和日志，再从同一套备份中恢复。PolyMc Reborn 不会自动覆盖它，以免把仍可恢复的信息抹掉。

客户端可用的原版物品和方块状态数量有限。出现容量提示时，可以减少不需要的映射、为关键内容指定更合适的形式，或把用例拆开；全局覆盖开关不会增加容量。

## 做备份

停止玩家活动，然后：

```
/pmcr mapping backup
```

保存它返回的 ID。备份存放在 `config/polymc-reborn/backups/mappings/`。同时备份你的世界、`mods/` 和配置——光有映射备份恢复不了后来删掉的模组里的注册表条目。

## 回滚

```
/pmcr mapping rollback <backup-id>
```

使用本服务器生成的 ID，按提示重启，然后运行 `mapping validate`、`mapping diff`，再从客户端检查一次。回滚期间先让玩家离线，避免背包和世界继续变化。

## 模组变更时

- **添加模组：** 在副本上预演。新内容可能消耗载体。在重要 ID 上检查 `/pmcr why`。
- **移除模组：** 真实世界中的物品会不可用。先在副本上预演，确认内容已经妥善处理后再动正式世界。
- **更新模组：** ID 可能被重命名或移除。对比报告、检查关键 ID，再从客户端测试。

如果存储和备份都无法使用，先停服并保留原始文件，再[求助](../troubleshooting/ask-for-help.md)。删除文件重新生成往往会让恢复变得更困难。

更深入的排查看[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。
