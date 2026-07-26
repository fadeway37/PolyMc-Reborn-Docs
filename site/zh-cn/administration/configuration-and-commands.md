# 常用配置与命令

主配置文件是 `config/polymc-reborn/config.json`。写错字段时，PolyMc Reborn 会在启动日志里直接指出，而不是假装设置已经生效。修改前停止服务器，改完后验证并重启即可。

## 默认配置怎么理解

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

- **`safe_mode=true`** — 遇到无法可靠转换的内容时先放弃转换，避免客户端和服务器产生不同理解。一般保持开启。
- **`persistent_mappings=true`** — 重启后记住显示方案，已有物品不会随意换外形。一般保持开启。
- **`log_decision_chains=true`** — 为报告和日志保留解释信息。调试时有用。
- **`build_resource_pack_on_startup=false`** — 默认由管理员决定何时生成最终资源包。希望启动后自动构建一次时再设为 `true`，并同时使用 `generate_resource_pack=true`。

### 几个暂时不用开启的选项

- `creative_reverse_mapping_enabled=true`：功能尚未完成，启动检查会拒绝这个值。
- `packet_fallback_enabled=true`：目前只有提示信息，不会启用数据包转换。
- `override_native_polymer=true`：只为非常具体的覆盖场景准备，而且还需要另一条窄规则配合。普通服务器保持 `false` 即可。

## 常用命令

根命令是 `/pmcr`（别名：`/polymcreborn`，以及该名字空闲时的 `/polymc`——但脚本应该用 `/pmcr`）。

### 查看状态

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

影响启动分析、兼容配置和映射的设置在重启后生效。运行中的查看命令不会突然改变玩家已经看到的内容。

每个字段、子命令和边界情况的详细信息，看[配置参考](../reference/configuration.md)和[命令参考](../reference/commands.md)。
