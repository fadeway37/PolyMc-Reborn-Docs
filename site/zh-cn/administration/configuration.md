# 配置

> Language: [English](/en/administration/configuration.md)

主配置位于 `config/polymc-reborn/config.json`。Schema 版本为 1，未知字段、错误类型、越界数值和不支持的枚举都会报错。影响映射的更改只在重启时生效；运行 `/pmcr config validate` 只验证文件，不修改冻结计划。

| 字段 | 默认值 | 说明 |
|---|---:|---|
| `schema_version` | `1` | 必须等于 1 |
| `enabled` | `true` | 关闭 Reborn 覆盖，但原生 Polymer 仍可报告为 `NATIVE` |
| `generate_resource_pack` | `true` | 关闭后不生成自定义模型，自动方块纹理不可用 |
| `resource_pack_policy` | `REQUIRED` | `REQUIRED`、`OPTIONAL` 或 `DISABLED` |
| `persistent_mappings` | `true` | 关闭后不读写 Mapping Store，重启稳定性不再承诺 |
| `safe_mode` | `true` | 提供给 Provider；设为 false 也不会解除硬安全边界 |
| `log_decision_chains` | `true` | 在 debug 日志输出冻结决策链 |
| `packet_fallback_enabled` | `false` | 设为 true 只产生警告；后端仍是禁用 no-op |
| `creative_reverse_mapping_enabled` | `false` | 设为 true 会阻止启动 |
| `override_native_polymer` | `false` | 仅与明确规则的第二道开关共同授权覆盖原生实现 |
| `report_formats` | `["json","markdown"]` | 至少一种，仅允许 `json`/`markdown` |

`cache_limits` 默认 `max_entries=4096`、`max_bytes=67108864`。`resource_extraction_limits` 默认 `max_files=10000`、`max_single_file_bytes=8388608`、`max_total_bytes=268435456`，且单文件上限不能超过总量。

`compat.d/*.json` 是严格的兼容档案；`reports/` 是可重建报告；`cache/` 可重建；`mappings-v1.json` 和 `backups/mappings/` 是必须随世界备份的生产状态。手工编辑前停服并备份，编辑后先验证再重启。

> **安全边界：** 不要加入未知字段试图“启用”功能，不要把 `safe_mode=false` 当成无限制模式，不要启用 creative reverse mapping，也不要允许 Profile 运行脚本、类或下载内容。
