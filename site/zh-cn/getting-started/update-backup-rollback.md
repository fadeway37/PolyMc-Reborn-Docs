# 更新、备份与回滚

> **适合：** 服务器管理员

更新可能改变 Minecraft 的注册内容目录。PolyMc Reborn 会在 Mapping Store（映射存储）中保留客户端显示分配，避免真实内容无故换外观。这个文件是运行状态，不是可以随手清理的缓存。

## 备份并预览变化

停止服务器。把世界、`mods/`、`config/polymc-reborn/config.json`、`compat.d/`、`mappings-v1.json`、原来的精确 JAR 和启动命令作为同一套备份，放到工作目录之外。

模组集合改变时，先在可丢弃副本中演练：

```text
pmcr mapping validate
pmcr mapping diff
pmcr mapping dry-run
pmcr mapping backup
```

`validate` 检查当前存储，`diff` 说明分配变化，`dry-run` 在不提交新状态的情况下评估。`backup` 会在 `config/polymc-reborn/backups/mappings/` 下写入备份并返回标识。遇到容量紧张、不支持内容、损坏或意外删除时先停下。

## 更新并验证

1. 停止测试副本，只替换计划中的 JAR。
2. 启动并等待最终计划锁定。
3. 执行 `pmcr config validate`、`pmcr mapping validate`、`pmcr mapping diff` 和 `pmcr report`。
4. 用普通客户端检查已有背包、已放置方块、配方和重要交互。
5. 断开、重连，再查同一批对象，最后才更新正式服。

命令不会修改已冻结计划，因此注册、Profile 和映射变化都需要受控重启。

## 安全回滚

停止服务器。世界、配置、JAR 和 Mapping Store 必须恢复到同一套备份；把新世界与旧 Registry 对象混用可能丢失内容。只恢复映射时使用记录的标识：

```text
pmcr mapping rollback <backup-id>
```

按文档完成重启，再重新验证和实测。

不要在唯一正式世界中直接删除内容模组。真实对象仍由服务器保存，定义它们的模组一旦移除，不论客户端之前看到什么，Registry 条目都可能丢失。先在副本演练，并保留 `mappings-v1.json`，除非恢复步骤另有要求。验证或回滚失败时看[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。
