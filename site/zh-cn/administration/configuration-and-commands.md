# 常用配置与命令

> **适合：** 服务器管理员

主文件是 `config/polymc-reborn/config.json`。PolyMc Reborn 会严格验证：字段拼错或出现未知字段时会报错，不会悄悄忽略。停服后编辑，验证，再重启。

## 安全起点

以下默认值会让高风险能力保持关闭：

```json
{
  "enabled": true,
  "generate_resource_pack": true,
  "resource_pack_policy": "REQUIRED",
  "persistent_mappings": true,
  "safe_mode": true,
  "log_decision_chains": true,
  "packet_fallback_enabled": false,
  "creative_reverse_mapping_enabled": false,
  "override_native_polymer": false
}
```

`safe_mode` 遇到不安全情况时倾向拒绝或隔离，`persistent_mappings` 保持分配稳定，`log_decision_chains` 保留决策说明。

不要开启 `creative_reverse_mapping_enabled`，当前启动验证会拒绝它。`packet_fallback_enabled` 目前只是会产生警告的空操作，不是通用数据包转换器。`override_native_polymer` 是危险全局门控，单独打开也不能安全替换；还必须有狭窄规则明确授权，原生行为默认受保护。

## 日常命令

`/pmcr about` 不要求管理员权限，其余管理命令需要 Game Master/OP 权限。

- `/pmcr config validate`：验证当前配置，不改状态。
- `/pmcr scan`：扫描注册内容并概述计划。
- `/pmcr report [json|markdown]`：写出兼容性报告。
- `/pmcr why <registry-id>`：解释一个映射。
- `/pmcr pack build`：请求构建资源包。
- `/pmcr mapping status`、`validate`、`diff`、`dry-run`：检查映射状态。
- `/pmcr mapping backup`、`rollback <backup-id>`：恢复操作。
- `/pmcr support bundle`：在本地生成脱敏压缩包。
- `/pmcr stats`、`/pmcr client-profile <player>`：查看运行状态。

根命令通常是 `/polymcreborn` 或 `/pmcr`。`/polymc` 只有在名称未被占用时才会注册，因此脚本应使用 `/pmcr`。

改变启动规划、资源、Profile、映射或安全策略的设置都需要重启。命令不会修改已冻结计划。所有字段和子命令见[配置参考](../reference/configuration.md)与[命令参考](../reference/commands.md)。
