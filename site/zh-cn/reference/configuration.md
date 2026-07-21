# 配置参考

> **适合：** 服务器管理员

严格 JSON 文件是 `config/polymc-reborn/config.json`。Schema 版本 1 要求所有字段；未知字段、注释、错误类型和越界值都会报错。停服编辑，执行 `/pmcr config validate`，再重启。

| 键 | 类型 | 默认值 | 含义 |
|---|---|---|---|
| `schema_version` | 整数 `1` | `1` | 配置 Schema。 |
| `enabled` | 布尔 | `true` | 启用规划和服务。 |
| `generate_resource_pack` | 布尔 | `true` | 构建客户端显示资源。 |
| `resource_pack_policy` | `REQUIRED`、`OPTIONAL`、`DISABLED` | `REQUIRED` | 客户端是否必须接受资源包。 |
| `persistent_mappings` | 布尔 | `true` | 跨重启复用分配。 |
| `safe_mode` | 布尔 | `true` | 拒绝或隔离，不猜测。 |
| `log_decision_chains` | 布尔 | `true` | 为报告和日志保留理由。 |
| `packet_fallback_enabled` | 布尔 | `false` | 预留；true 目前只警告且为空操作。 |
| `creative_reverse_mapping_enabled` | 布尔 | `false` | 未完成危险路径；true 会被拒绝。 |
| `override_native_polymer` | 布尔 | `false` | 危险全局门控，还需狭窄规则。 |
| `report_formats` | `json` 和/或 `markdown` 的不重复数组 | 两者 | 报告格式。 |
| `cache_limits.max_entries` | 整数 1–1,000,000 | `4096` | 缓存条目限制。 |
| `cache_limits.max_bytes` | 整数 1–4,294,967,296 | `67108864` | 缓存字节，默认 64 MiB。 |
| `resource_extraction_limits.max_files` | 整数 1–1,000,000 | `10000` | 提取文件数。 |
| `resource_extraction_limits.max_single_file_bytes` | 整数 1–268,435,456 | `8388608` | 单文件限制，默认 8 MiB。 |
| `resource_extraction_limits.max_total_bytes` | 整数 1–8,589,934,592 | `268435456` | 总限制，默认 256 MiB。 |

单文件限制不能超过总限制。完整默认文件：

```json
{
  "schema_version": 1,
  "enabled": true,
  "generate_resource_pack": true,
  "resource_pack_policy": "REQUIRED",
  "persistent_mappings": true,
  "safe_mode": true,
  "log_decision_chains": true,
  "packet_fallback_enabled": false,
  "creative_reverse_mapping_enabled": false,
  "override_native_polymer": false,
  "report_formats": ["json", "markdown"],
  "cache_limits": {"max_entries": 4096, "max_bytes": 67108864},
  "resource_extraction_limits": {
    "max_files": 10000,
    "max_single_file_bytes": 8388608,
    "max_total_bytes": 268435456
  }
}
```

所有字段都是启动配置，影响计划或服务的变化需要重启。配置不能覆盖依赖版本。
