# 首次启动

> Language: [English](/en/getting-started/first-start.md)

首次启动应在世界副本和维护窗口中进行。Reborn 会在 `config/polymc-reborn/` 下创建目录：`config.json`、`compat.d/`、`reports/`、`cache/`、`support/`，并在启用持久映射后管理 `mappings-v1.json` 与 `backups/mappings/`。

## 步骤

1. 启动服务端并观察日志，确认没有版本、依赖、冲突实现、配置或 Mapping Store 错误。
2. 运行 `/pmcr about`、`/pmcr config validate`、`/pmcr mappings status` 和 `/pmcr report`。
3. 阅读 `reports/compatibility-latest.json` 与 Markdown 报告；逐项查看 `UNSUPPORTED`、`ERROR`、`FALLBACK` 和警告。
4. 检查 Mapping Diff 与资源包报告是否生成，记录 SHA-256 和容量提示。
5. 只允许测试账号加入；验证连接、资源包接受/拒绝、已映射物品和方块、明确适配的 GUI/实体以及重连。

## 成功判据

- 配置严格验证通过，计划在玩家加入前冻结。
- 报告列出预期模组和决策，不包含意外 `ERROR`。
- `VANILLA` 客户端能按你的资源包策略连接。
- 重启后既有映射保持，Mapping Diff 没有无解释的 `REASSIGNED`。

> **常见错误：** 没有报告不等于成功；资源包生成成功不代表全部交互兼容；隔离载体只保证协议安全，不代表真实视觉或行为已支持。配置或兼容档案影响映射时必须重启，命令不会修改冻结计划。

下一步阅读[客户端与资源包](/zh-cn/getting-started/client-and-resource-pack.md)和[日常运维](/zh-cn/administration/operations-security-and-support.md)。
