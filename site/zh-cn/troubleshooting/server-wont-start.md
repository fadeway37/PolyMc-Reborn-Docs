# 服务器无法启动

> **适合：** 服务器管理员

从第一条失败开始查，不要盯着后面连锁产生的最后一条。先使用备份副本，并在真正启动 Minecraft 的同一个终端或服务账户中执行 `java -version`。

## Java 和版本错误

支持的运行时是 Java 25。精确组合为 Minecraft `26.1.2`、Fabric Loader `0.19.3`、Fabric API `0.155.2+26.1.2`、Polymer `0.16.5+26.1.2` 和 PolyMc Reborn `0.4.0-rc.2+26.1.2`。替换不匹配 JAR，不要修改依赖元数据绕过 Fabric 检查。

如果交互终端的 `java -version` 正确，服务启动却失败，要查看服务实际调用的可执行文件。主机面板和系统服务可能选择了另一套 Java。

## 依赖和冲突

检查 `mods/`，每个必需 JAR 只能有一份。Polymer bundled JAR 要提供所需模块。移除原 PolyMc 和 PolyMc-Extra；产品元数据明确声明与 PolyMc-Extra 冲突。不要为了缺失依赖加入来路不明的镜像或整包库。

排查冲突时复制服务器，把副本缩减到 Fabric API、Polymer 和 PolyMc Reborn。能启动后，再按有记录的小组逐步加回内容模组。不要在唯一正式世界中做缩减。

## 配置错误

`config/polymc-reborn/config.json` 会拒绝未知字段和错误类型。保留损坏文件，按[配置参考](../reference/configuration.md)比对；服务器能安全保持运行后再执行 `pmcr config validate`。`creative_reverse_mapping_enabled=true` 会被拒绝。`packet_fallback_enabled=true` 会警告，但不会变成可用的通用转换器。

`compat.d/` 下的 Profile 必须符合 Schema，且不能含脚本。可在测试副本中只移走新加的 Profile 来确认问题，不要把所有配置一起丢弃。

## Mapping Store 错误

`mappings-v1.json` 损坏或不一致时，PolyMc Reborn 会安全关闭，而不是悄悄替换成空文件。保留原文件、`backups/mappings/` 和第一条错误。世界、模组集合、配置和映射必须从同一套备份恢复。不要删除存储后继续运行。

收集第一条错误后，如果服务器能安全启动，可以生成支持包；否则按[如何求助](ask-for-help.md)提交脱敏验证材料。
