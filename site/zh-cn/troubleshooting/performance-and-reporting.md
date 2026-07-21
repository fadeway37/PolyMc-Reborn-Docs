# 性能与报告

> Language: [English](/en/troubleshooting/performance-and-reporting.md)

## 症状

启动明显变慢、资源包反复生成、报告过大、Mapping/pack 容量接近上限、GUI/实体 session 未清零，或 `/pmcr support bundle` 失败。

## 原因与检查

Reborn 的发现、资源遍历、持久化和文件系统工作应只在启动或显式 pack build 发生；数据包热路径使用冻结 O(1) 查询。检查是否频繁修改模组/Profile/资源、资源依赖图是否庞大或循环、同路径冲突、`cache_limits`/`resource_extraction_limits` 是否过小、Mapping Store 是否接近 32 MiB，以及报告里的 entry/byte/cache-hit/session/projection 计数。

运行 `/pmcr stats`、`/pmcr mappings status`、`/pmcr diagnostics status`、`/pmcr report`、`/pmcr support bundle status`。支持包失败时检查白名单源是否超限、symlink/路径逃逸、写入权限和磁盘；失败写入不得替换上一个有效 ZIP。

## 安全修复

在维护窗口稳定模组/资源输入，修复循环和冲突，合理提高但不越过 Schema 安全上限，确认 cache 仅含可重建内容后清理，重启并比较前后报告。GUI/实体泄漏应作为生命周期缺陷报告，不要靠扩大容量掩盖。

> **不要：** 在 packet hot path 加文件访问、把 HashMap/文件枚举顺序当稳定顺序、关闭限额、公开原始日志/绝对路径、把“服务器启动”当成完整性能通过。

Issue 信息：精确版本/模组集、启动阶段耗时、Mapping/pack/report 大小与 hash、cache hit、诊断计数、磁盘错误、最小复现和已审查支持包；不要上传世界或未脱敏 profiler 路径。
