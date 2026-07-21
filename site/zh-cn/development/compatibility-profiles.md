# 兼容性 Profile

> **适合：** Adapter 作者、服务器管理员

Profile 是针对已知狭窄兼容规则的纯数据 JSON 文件。不需要 Java 行为时很合适，例如把一个实测物品归类为食物。它不能执行代码、任意读取文件，也不能编造 GUI 事务。

文件放在 `config/polymc-reborn/compat.d/`。最小完整示例：

```json
{
  "schema_version": 1,
  "id": "example-food",
  "target_mod": "examplemod",
  "target_version": "1.2.3",
  "optional_dependencies": [],
  "priority": 0,
  "description": "Classify the tested example food item",
  "rules": [
    {
      "match": {
        "exact_id": "examplemod:food",
        "registry_type": "item",
        "owner_mod": "examplemod"
      },
      "action": {
        "type": "item_carrier_category",
        "value": "food",
        "override_native_polymer": false
      }
    }
  ]
}
```

能用精确 ID 就不要用宽匹配。Schema 还允许禁用自动映射、实测的 `textured-full-cube` 方块策略、准确原版回退状态、实体替换和 GUI 分类。Schema 中存在某种动作，不代表任意目标都安全。

验证配置并重启，再执行 `/pmcr why examplemod:food` 和 `/pmcr report`。除非 `NATIVE`、`EXPLICIT` 等更高层级合理胜出，命中结果应为 `PROFILE`。计划冻结后才放入的文件不会影响本次运行。

`override_native_polymer` 应保持 `false`。狭窄规则设为 true 后仍需要危险全局门控，两者组合必须经过明确测试和评审。不要用宽泛 Glob 覆盖未来内容。Profile 应与实测模组版本一起管理，ID 或行为变化后重新测试。
