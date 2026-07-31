# 服务器无法启动

先看日志里的**第一条**错误。最后一条通常只是启动失败后的连锁消息。涉及配置和模组变更时，用服务器副本排查会更容易恢复。

## Java 和版本错误

支持的运行时是 Java 25。从启动 Minecraft 的同一个终端或服务账户运行：

```
java -version
```

第一行应该显示 25。如果手动运行正确、面板启动却失败，面板或系统服务可能选了另一个 Java。

你的确切版本组合：

| 组件 | 版本 |
|---|---|
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` |
| PolyMc Reborn | `0.9.1+26.1.2` |

替换版本不匹配的 JAR。Fabric 的版本检查是在提醒真实依赖差异，修改模组元数据并不能补上缺失的 API。

## 依赖与冲突错误

检查 `mods/` 文件夹：

- 每个需要的 JAR 一份——别重复
- Polymer bundled JAR 已放入其中（它提供 Reborn 使用的模块）
- 没有原 PolyMc、没有 PolyMc-Extra（它们被声明为不兼容）

要隔离冲突，可以复制服务器，把副本精简到只剩 Fabric API、Polymer 和 PolyMc Reborn。如果能够启动，再把内容模组分成小组加回。这样不会影响正在使用的世界。

## 配置错误

PolyMc Reborn 拒绝 `config.json` 中的未知字段、错误类型和不安全值。如果改配置后服务器启动不了：

1. 先保留出错的文件，方便之后对比。
2. 对照[配置参考](../reference/configuration.md)。
3. 等服务器能稳定运行时再跑 `pmcr config validate`。

常见错误：
- `creative_reverse_mapping_enabled: true` — 启动时被拒绝
- `packet_fallback_enabled: true` — 警告但实际无效
- `compat.d/` 下的配置文件不符合 schema 或包含非 JSON 内容

测试配置文件问题时，在测试副本上只移出新增的配置文件。别扔掉全部配置。

## Mapping Store 错误

如果 `mappings-v1.json` 损坏或不一致，PolyMc Reborn 会 fail-closed，而不是默默替换它。保留文件、`backups/mappings/` 文件夹和第一条错误。从**同一个配套备份**中恢复世界、模组组、配置和映射。

不要通过删除映射文件来绕过错误。原文件和备份里可能仍有恢复世界所需的信息。

收集到第一条错误后，如果服务器能安全启动就生成 support bundle。否则，带着你脱敏后的验证证据去[求助](ask-for-help.md)。
