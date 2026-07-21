# 配置与命令参考

> Language: [English](/en/reference/configuration-and-command-reference.md)

## 主配置字段

`config/polymc-reborn/config.json` 使用严格 Schema 1。字段/默认值：`schema_version=1`、`enabled=true`、`generate_resource_pack=true`、`resource_pack_policy=REQUIRED`、`persistent_mappings=true`、`safe_mode=true`、`log_decision_chains=true`、`packet_fallback_enabled=false`、`creative_reverse_mapping_enabled=false`、`override_native_polymer=false`、`report_formats=[json,markdown]`。

`cache_limits`：`max_entries=4096`、`max_bytes=67108864`；范围分别 1..1,000,000 和 1..4,294,967,296。`resource_extraction_limits`：`max_files=10000`、`max_single_file_bytes=8388608`、`max_total_bytes=268435456`；Schema 最大分别 1,000,000、268,435,456、8,589,934,592，且单文件不超过总量。

`resource_pack_policy` 只允许 `REQUIRED`/`OPTIONAL`/`DISABLED`。`report_formats` 只允许 `json`/`markdown` 且非空。未知字段错误；mapping-affecting 更改需重启。

## 命令快速表

```text
/pmcr about
/pmcr scan
/pmcr report [json|markdown]
/pmcr why <registry-id>
/pmcr pack build
/pmcr config validate
/pmcr stats
/pmcr client-profile <player>
/pmcr mappings <status|validate|diff|dry-run|backup|rollback>
/pmcr mappings rollback <backup-id>
/pmcr diagnostics <status|validate|why|list>
/pmcr diagnostics why <code>
/pmcr diagnostics list <mod-id>
/pmcr support bundle
/pmcr support bundle status
```

主 root `/polymcreborn`，短 root `/pmcr`，条件别名 `/polymc`。除 `about` 外管理表面要求 `GAMEMASTERS` permission。`mapping`/`mappings` 均可；所有 inspection 命令不修改冻结计划，rollback 仅暂存并要求重启。

详细语义见[配置](/zh-cn/administration/configuration.md)和[命令](/zh-cn/administration/commands.md)。
