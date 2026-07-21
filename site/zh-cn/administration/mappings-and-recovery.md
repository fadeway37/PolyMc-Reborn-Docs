# 映射与恢复

> **适合：** 服务器管理员

映射把真实服务端 Registry 对象连接到普通客户端能显示的形式。`config/polymc-reborn/mappings-v1.json` 中的 Mapping Store 会跨重启保留这些分配。删除它可能让外观改变、让有限载体以不同顺序耗尽，或使世界与描述它的状态分离。

## 日常检查

模组集合变化前后执行：

```text
/pmcr mapping status
/pmcr mapping validate
/pmcr mapping diff
/pmcr mapping dry-run
```

`status` 概述存储，`validate` 检查结构和一致性，`diff` 显示当前计划差异，`dry-run` 在不提交的情况下评估操作。报告损坏时，PolyMc Reborn 不会悄悄拿空状态覆盖文件。保留原文件和日志。

有些映射依赖数量有限的原版载体或方块状态。容量警告出现后，应撤回不支持的计划变化、增加明确的兼容形式，或拆分使用场景，而不是打开宽泛覆盖。

## 建立可恢复备份

停止玩家活动后执行：

```text
/pmcr mapping backup
```

记录返回的标识。文件保存在 `config/polymc-reborn/backups/mappings/`。同时备份世界、精确 `mods/` 和配置；只备份映射不能恢复随模组删除的 Registry 对象。

准备回滚：

```text
/pmcr mapping rollback <backup-id>
```

只能使用自己服务器返回的标识。按命令要求重启，再执行 `mapping validate`、`mapping diff` 和真实客户端测试。玩家仍在改动背包和世界时不要回滚。

## 模组集合变化时

添加模组可能消耗新显示形式，删除模组可能让世界中的真实对象失去定义，更新可能重命名或删除 ID。应在世界副本中演练准确变化，对比报告，用 `/pmcr why` 检查重要 ID，并让干净客户端重连。

绝不能靠删除 Mapping Store 来“修复”未知映射错误。如果原存储和备份都不可用，保持停服并携带原文件求助。参见[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。
