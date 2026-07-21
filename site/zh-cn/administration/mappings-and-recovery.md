# 映射与恢复

一个**映射（mapping）**就是把一个真实的服务器端注册对象连接到玩家看到的原版替身。**映射存储（Mapping Store）**——`config/polymc-reborn/mappings-v1.json`——保存这些分配关系，让每次重启后东西看起来一样。

!> 删除 `mappings-v1.json` 可能改变物品外观、以不同方式耗尽载体池、或断开世界和已保存状态之间的关联。这个文件不是缓存。把它当世界存档对待。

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

如果 `validate` 报损坏，停下来。PolyMc Reborn 不会默默替换损坏的文件。保留好它和日志。

?> 载体和方块状态是有限资源。如果看到容量警告，你需要移除不支持的变更、添加显式表示、或拆分用例——不是打开一个宽泛的覆盖开关。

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

只使用你自己的服务器返回的 ID。按命令给的指示重启，然后运行 `mapping validate`、`mapping diff`、并用真客户端测试。玩家还在更改背包和世界时不要尝试回滚。

## 模组变更时

- **添加模组：** 在副本上预演。新内容可能消耗载体。在重要 ID 上检查 `/pmcr why`。
- **移除模组：** 真实世界中的物品会不可用。先在副本上预演删除。永远不要从唯一的生产世界中直接删内容模组。
- **更新模组：** ID 可能被重命名或移除。对比报告、检查关键 ID、用干净客户端测试。

!> 永远不要通过删除存储来"修复"未知映射错误。如果存储和所有备份都不可用，停服请教——保留好原始文件。

更深入的排查看[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。
