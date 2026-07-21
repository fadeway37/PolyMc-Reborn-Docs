# 服务器无法启动

从**第一条**错误开始排查，不是最后那条。始终先在备份副本上操作。

## Java 和版本错误

支持的运行时是 Java 25。从启动 Minecraft 的同一个终端或服务账户运行：

```
java -version
```

第一行必须是 25。如果交互式跑着没错但服务启动失败，那你的面板或系统服务可能用了另一个 Java。

你的确切版本组合：

| 组件 | 版本 |
|---|---|
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` |

替换不匹配的 JAR。别编辑模组元数据来绕过 Fabric 的版本检查。

## 依赖与冲突错误

检查 `mods/` 文件夹：

- 每个需要的 JAR 一份——别重复
- Polymer bundled JAR 必须存在（它提供所有必需的模块）
- 没有原 PolyMc、没有 PolyMc-Extra（它们被声明为不兼容）

要隔离冲突，复制服务器，把副本精简到只剩 Fabric API、Polymer 和 PolyMc Reborn。如果能启动，再一小批一小批加回内容模组。千万不要在唯一的生产世界做这个。

## 配置错误

PolyMc Reborn 拒绝 `config.json` 中的未知字段、错误类型和不安全值。如果改配置后服务器启动不了：

1. 保留坏文件——先别覆盖。
2. 对照[配置参考](../reference/configuration.md)。
3. 等服务器能稳定运行时再跑 `pmcr config validate`。

常见错误：
- `creative_reverse_mapping_enabled: true` — 启动时被拒绝
- `packet_fallback_enabled: true` — 警告但实际无效
- `compat.d/` 下的配置文件不符合 schema 或包含非 JSON 内容

测试配置文件问题时，在测试副本上只移出新增的配置文件。别扔掉全部配置。

## Mapping Store 错误

如果 `mappings-v1.json` 损坏或不一致，PolyMc Reborn 会 fail-closed，而不是默默替换它。保留文件、`backups/mappings/` 文件夹和第一条错误。从**同一个配套备份**中恢复世界、模组组、配置和映射。

!> 别删掉存储然后继续。这就像因为一张表报错就删掉整个数据库。

收集到第一条错误后，如果服务器能安全启动就生成 support bundle。否则，带着你脱敏后的验证证据去[求助](ask-for-help.md)。
