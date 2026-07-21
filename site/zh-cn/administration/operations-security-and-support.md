# 运维、安全与支持

> Language: [English](/en/administration/operations-security-and-support.md)

## 日常清单

- 检查启动日志、Compatibility Report、Mapping Diff、资源包报告和 `ERROR`/`UNSUPPORTED` 数量。
- 备份世界、配置、`compat.d/`、Mapping Store 与 checksummed mapping backups。
- 记录精确 Minecraft、Loader、Fabric API、Polymer、Reborn 和内容模组版本。
- 模组新增、移除或重新加入时先在副本运行 Dry Run；不要回收 dormant 分配。
- 监控 pack 生成时间、缓存命中、Mapping 容量、GUI session 与 entity projection 计数。

`/pmcr support bundle` 在本地写入 `config/polymc-reborn/support/polymc-reborn-support.zip`；不会上传。它只纳入脱敏 `config.json`、诊断策略、兼容/资源包报告、运行摘要、Manifest 和 redaction report。它排除 world、玩家标识、地址、凭据、密钥、Mod JAR、环境变量、原始日志和 cache，并限制条目与总大小。`/pmcr support bundle status` 只报告最近本地包。

分享前仍应打开 `manifest.json` 与 `redaction-report.json`，确认没有隐私数据。报告用逻辑 ID 代替绝对路径，但管理员必须检查自定义日志和附加文件。报告 Issue 时提供 Reborn/Minecraft/依赖和内容模组精确版本、问题注册 ID、`/pmcr why <registry-id>` 结果、Compatibility Report、复现步骤、pack hash 与已审查支持包。

> **安全边界：** 模组以服务端进程权限运行，Reborn 不能沙箱化恶意模组。未知客户端按 `VANILLA`，creative reverse mapping 与 packet fallback 保持禁用。Profile 不执行脚本/远程代码，资源路径必须受限，Mapping 腐败必须阻止静默替换。

性能优先保持精确依赖、限制资源提取、避免频繁无变化的显式 pack build，并在离线维护窗口更改模组集合。不要删除 cache 以外的生产状态来“提速”。
