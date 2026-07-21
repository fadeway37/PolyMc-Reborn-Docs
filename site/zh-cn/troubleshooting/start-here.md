# 从这里开始

> Language: [English](/en/troubleshooting/start-here.md)

先复制日志和报告到私密工作区，不要立即删除配置、Mapping Store 或模组。按以下决策树缩小范围：

1. **服务器能启动吗？** 不能：查 Java/Minecraft/Loader/Fabric API/Polymer 版本、冲突实现和配置 JSON。
2. **玩家能连接吗？** 不能：区分 Registry Sync Disconnect、Decoder Error、资源包拒绝与普通网络错误。
3. **资源包已应用吗？** 检查策略、客户端下载结果、pack hash 与 `resource-pack-latest` 报告。
4. **影响全部 Mod 还是单个 Mod？** 记录精确版本与最小复现模组集。
5. **是视觉、交互还是服务端逻辑？** 载体外观降级与服务端行为错误不是同一问题。
6. **`/pmcr why <registry-id>` 结果是什么？** 保存完整选中/拒绝候选链。
7. **Compatibility Report 状态是什么？** 区分 `FALLBACK`、`UNSUPPORTED`、`ERROR` 和明确 Adapter。
8. **是否安装冲突实现？** 检查真实 mod ID 为 `polymc` 的旧实现和 `polymc-extra`。
9. **Mapping Store 是否被修改或删除？** 若是，停止写入并从校验备份恢复，不要继续生成。
10. **能生成 Support Bundle 吗？** 运行 `/pmcr support bundle`，分享前检查 Manifest 与脱敏报告。

## 安全收集

运行 `/pmcr config validate`、`/pmcr mappings validate`、`/pmcr mappings status`、`/pmcr report`。对一个具体对象运行 `/pmcr why <registry-id>`。记录服务端启动阶段、首次/重连、资源包选择和问题是否只影响一名玩家。

> **禁止操作：** 不要删除 `mappings-v1.json`，不要开启 `creative_reverse_mapping_enabled` 或 `packet_fallback_enabled`“碰碰运气”，不要广泛取消数据包，不要公开完整世界、Token、原始日志或绝对路径。

提交 Issue 时至少包含：精确 Reborn/Minecraft/Java/Loader/Fabric API/Polymer/内容模组版本、症状时间线、最小复现、相关注册 ID、命令输出、Compatibility/Mapping/pack 报告、已审查支持包和最近做过的模组/配置变更。
