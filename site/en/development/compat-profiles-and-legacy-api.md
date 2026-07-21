# Compatibility Profiles and Legacy API

> Language: [简体中文](/zh-cn/development/compat-profiles-and-legacy-api.md)

Profiles live at `config/polymc-reborn/compat.d/*.json`, Schema `1`. Required top-level fields are `schema_version`, `id`, `target_mod`, `target_version`, `optional_dependencies`, `priority` (-10000..10000), `description`, and non-empty `rules`. Unknown fields are always errors.

Each rule contains only `match` and `action`. Match has at least one of `exact_id`, `namespace`, safe `glob`, `registry_type`, `block_properties`, or `owner_mod`; every present predicate must match. Action requires `type`, `value`, and `override_native_polymer`. Types are only `disable_auto_mapping`, `item_carrier_category`, `block_strategy`, `vanilla_fallback_state`, `entity_replacement`, and `gui_classification`. The last two only record classification; they do not create a Java Adapter with interaction callbacks.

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

Profiles load no classes, scripts, shell, or remote code and cannot bypass state/resource/shape validation. Run `/pmcr config validate` and restart after changes.

The legacy `polymc` entrypoint and selected `io.github.theepicblock.polymc.api` types support source migration and recompilation for 26.1.2 only. `registerItemPoly`/`registerBlockPoly` can form legacy candidates; old GUI/entity classification does not create a new authoritative Adapter. JARs built for Minecraft 1.20/1.21, Yarn descriptors, and old implementation classes are not binary compatible. New code should use `PolyMcRebornEntrypoint`, `CompatibilityProvider`, and `ResourceContributor`.
