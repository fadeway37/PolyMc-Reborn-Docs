# 配置参考

配置文件是 `config/polymc-reborn/config.json`。Schema 版本 1 要求填写所有字段。未知键、注释、错误类型、超出取值范围的值都会报错——不是默默忽略。

停服，编辑，运行 `/pmcr config validate`，重启。

## 全部字段

| 键 | 类型 | 默认值 | 控制什么 |
|---|---|---|---|
| `schema_version` | int（必须为 `1`） | `1` | Schema 版本 |
| `enabled` | bool | `true` | 总开关：计划和服务 |
| `generate_resource_pack` | bool | `true` | 构建资源包 |
| `resource_pack_policy` | `REQUIRED`/`OPTIONAL`/`DISABLED` | `REQUIRED` | 客户端是否必须接受资源包 |
| `persistent_mappings` | bool | `true` | 重启后复用映射 |
| `safe_mode` | bool | `true` | 拒绝/隔离而非猜测 |
| `log_decision_chains` | bool | `true` | 为报告和日志保留理由 |
| `packet_fallback_enabled` | bool | `false` | 保留；`true` 仅警告不做事 |
| `creative_reverse_mapping_enabled` | bool | `false` | 不安全；`true` 启动时被拒绝 |
| `override_native_polymer` | bool | `false` | 全局开关——还需要窄规则 |
| `report_formats` | `json` 和/或 `markdown` 数组 | 两者 | 生成哪些格式的报告 |
| `cache_limits.max_entries` | int（1–1000000） | `4096` | 最大缓存条目数 |
| `cache_limits.max_bytes` | int（1–4294967296） | `67108864` | 最大缓存大小（64 MiB） |
| `resource_extraction_limits.max_files` | int（1–1000000） | `10000` | 最大提取文件数 |
| `resource_extraction_limits.max_single_file_bytes` | int（1–268435456） | `8388608` | 单文件上限（8 MiB） |
| `resource_extraction_limits.max_total_bytes` | int（1–8589934592） | `268435456` | 总上限（256 MiB） |

单文件上限不能超过总上限。

## 默认配置（完整）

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

所有设置都为启动时配置。影响计划的变更需要重启，配置永不替代依赖版本。
