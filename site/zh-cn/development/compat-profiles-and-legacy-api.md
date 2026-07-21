# 兼容档案与旧 API

> Language: [English](/en/development/compat-profiles-and-legacy-api.md)

兼容档案位于 `config/polymc-reborn/compat.d/*.json`，Schema `1`。顶层必需：`schema_version`、`id`、`target_mod`、`target_version`、`optional_dependencies`、`priority`（-10000..10000）、`description`、非空 `rules`。未知字段一律错误。

每条 rule 只有 `match` 与 `action`。match 至少包含 `exact_id`、`namespace`、安全 `glob`、`registry_type`、`block_properties`、`owner_mod` 之一，已有条件全部匹配。action 必含 `type`、`value`、`override_native_polymer`；type 仅为 `disable_auto_mapping`、`item_carrier_category`、`block_strategy`、`vanilla_fallback_state`、`entity_replacement`、`gui_classification`。后两者只记录分类，不会建立有交互回调的 Java Adapter。

```json
{
  "schema_version": 1,
  "id": "example:safe-item",
  "target_mod": "example",
  "target_version": "*",
  "optional_dependencies": [],
  "priority": 100,
  "description": "Narrow reviewed material carrier",
  "rules": [{
    "match": {"exact_id": "example:ingot", "registry_type": "item"},
    "action": {"type": "item_carrier_category", "value": "material", "override_native_polymer": false}
  }]
}
```

Profile 不加载类、脚本、shell 或远程代码，也不能绕过 state/resource/shape 验证。更改后运行 `/pmcr config validate` 并重启。

Legacy `polymc` entrypoint 和选定 `io.github.theepicblock.polymc.api` 类型只用于源码迁移并针对 26.1.2 重新编译。`registerItemPoly`/`registerBlockPoly` 可形成 legacy 候选；旧 GUI/entity 分类不会自动创建新权威 Adapter。Minecraft 1.20/1.21 编译的 JAR、Yarn 描述符、旧实现内部类不二进制兼容。新代码优先 `PolyMcRebornEntrypoint`、`CompatibilityProvider` 与 `ResourceContributor`。
