# 配置参考

配置文件位于 `config/polymc-reborn/config.json`。启动时会检查字段名、数据类型和取值范围，写错时日志会指出具体位置。旧配置没有 `build_resource_pack_on_startup` 时按 `false` 处理，新生成的配置会直接写出这个字段。

修改配置的常用顺序是：停止服务器、编辑文件、运行 `/pmcr config validate`，再重启。

## 字段说明

| 键 | 类型 | 默认值 | 控制什么 |
|---|---|---|---|
| `schema_version` | int（当前只支持 `1`） | `1` | Schema 版本 |
| `enabled` | bool | `true` | 总开关：计划和服务 |
| `generate_resource_pack` | bool | `true` | 构建资源包 |
| `build_resource_pack_on_startup` | bool | `false` | 启动计划冻结后构建一次最终资源包；要求 `generate_resource_pack=true` |
| `resource_pack_policy` | `REQUIRED`/`OPTIONAL`/`DISABLED` | `REQUIRED` | 资源包未加载时是否允许客户端加入 |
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
  "build_resource_pack_on_startup": false,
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

这些字段在启动时读取。配置可以改变 Reborn 的工作方式，但不能让不匹配的 Minecraft、Fabric 或 Polymer 版本变得兼容。
