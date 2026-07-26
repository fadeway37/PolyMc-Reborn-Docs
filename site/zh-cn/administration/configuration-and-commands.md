# 常用配置与命令

主配置文件是 `config/polymc-reborn/config.json`。PolyMc Reborn 严格验证它——拼写错误或未知字段会报错，而不是默默忽略。停服时编辑，验证，然后重启。

## 安全默认值

开箱即用的配置：

```json
{
  "enabled": true,
  "generate_resource_pack": true,
  "build_resource_pack_on_startup": false,
  "resource_pack_policy": "REQUIRED",
  "persistent_mappings": true,
  "safe_mode": true,
  "log_decision_chains": true,
  "packet_fallback_enabled": false,
  "creative_reverse_mapping_enabled": false,
  "override_native_polymer": false
}
```

各项含义：

- **`safe_mode=true`** — 拒绝或隔离，而不是猜测。保持开启。
- **`persistent_mappings=true`** — 重启后记住映射方案。保持开启。
- **`log_decision_chains=true`** — 为报告和日志保留解释信息。调试时有用。
- **`build_resource_pack_on_startup=false`** — 默认由管理员决定何时生成最终资源包。只有需要在启动计划冻结后自动构建一次时才设为 `true`；同时必须保持 `generate_resource_pack=true`。

!> **三个不要碰的选项：**
- `creative_reverse_mapping_enabled=true` — 启动验证会拒绝。功能未完成。
- `packet_fallback_enabled=true` — 警告但实际什么都不做。不是真正的功能。
- `override_native_polymer=true` — 一个危险的全局开关。即使开了，也要有窄规则才能真正覆盖任何东西。

## 常用命令

根命令是 `/pmcr`（别名：`/polymcreborn`，以及该名字空闲时的 `/polymc`——但脚本应该用 `/pmcr`）。

### 检查类（安全，只读）

| 命令 | 做什么 |
|---|---|
| `/pmcr about` | 显示版本和后端摘要。任何人都能执行。 |
| `/pmcr scan` | 检查注册内容并总结计划。 |
| `/pmcr config validate` | 验证配置。不修改任何东西。 |
| `/pmcr diagnostics status` | 诊断策略和记录摘要。 |
| `/pmcr report` | 写入兼容性报告。 |
| `/pmcr why <registry-id>` | 解释单个内容的映射方式。 |
| `/pmcr stats` | 映射、缓存、GUI、实体计数。 |
| `/pmcr client-profile <player>` | 显示已建立的客户端能力。 |

### 映射管理

| 命令 | 做什么 |
|---|---|
| `/pmcr mapping status` | 存储有效性、哈希、备份数。 |
| `/pmcr mapping validate` | 严格验证 `mappings-v1.json`。 |
| `/pmcr mapping diff` | 计划跟上次比变了什么。 |
| `/pmcr mapping dry-run` | 评估提议的变更，不真的写入。 |
| `/pmcr mapping backup` | 写入已验证备份，返回 ID。 |
| `/pmcr mapping rollback <backup-id>` | 存档回滚到下次重启执行。 |

### 其他操作

| 命令 | 做什么 |
|---|---|
| `/pmcr pack build` | 重建资源包。 |
| `/pmcr support bundle` | 创建脱敏支持包。 |

?> 影响启动计划、配置文件、映射或安全策略的任何设置都需要重启。命令改不了已冻结的计划。

每个字段、子命令和边界情况的详细信息，看[配置参考](../reference/configuration.md)和[命令参考](../reference/commands.md)。
