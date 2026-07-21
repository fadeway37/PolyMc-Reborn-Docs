# 命令

> Language: [English](/en/administration/commands.md)

主命令为 `/polymcreborn`，短别名为 `/pmcr`；仅在文字未被占用时注册 `/polymc`。`about` 可公开执行，其余管理命令要求 Minecraft `GAMEMASTERS` 命令级权限。所有检查命令读取冻结状态，不在线重映射。

| 命令 | 用途 |
|---|---|
| `/pmcr about` | 显示版本、Minecraft 与计划摘要 |
| `/pmcr scan` | 重新生成扫描/报告视图，不替换计划 |
| `/pmcr report` | 写入 JSON 与 Markdown 兼容报告 |
| `/pmcr report json` | 只写 JSON |
| `/pmcr report markdown` | 只写 Markdown |
| `/pmcr why <registry-id>` | 显示某注册项的候选、选中原因与拒绝链 |
| `/pmcr pack build` | 从冻结计划原子构建资源包 |
| `/pmcr config validate` | 严格验证主配置和 Profile |
| `/pmcr stats` | 显示状态与运行计数 |
| `/pmcr client-profile <player>` | 显示玩家安全客户端档案 |
| `/pmcr mappings status` | 存储、算法、SHA-256、pending 与备份状态 |
| `/pmcr mappings validate` | 严格解析当前 Mapping Store |
| `/pmcr mappings diff` | 显示启动提案差异 |
| `/pmcr mappings dry-run` | 内存中序列化/哈希提案，不写文件 |
| `/pmcr mappings backup` | 创建校验保护的数据/元数据备份对 |
| `/pmcr mappings rollback <backup-id>` | 验证并暂存重启生效回滚 |
| `/pmcr diagnostics status` | 显示诊断策略状态 |
| `/pmcr diagnostics validate` | 验证诊断策略 |
| `/pmcr diagnostics why <code>` | 解释一个诊断代码的有效等级 |
| `/pmcr diagnostics list` | 列出诊断 |
| `/pmcr diagnostics list <mod-id>` | 按模组过滤诊断 |
| `/pmcr support bundle` | 本地生成脱敏支持包 |
| `/pmcr support bundle status` | 显示最近支持包大小、哈希和条目数 |

`mapping` 与 `mappings` 两种拼写均接受。回滚只写 pending 对并要求重启；命令成功不代表回滚已经激活。执行前记录原命令、输出、当前版本和报告时间。
