# 兼容配置文件

兼容配置文件是一个声明窄范围、纯数据规则的 JSON 文件。当你不需要任何 Java 代码时用它——比如"把这个测试过的物品分类为食物"或"这个确切方块使用 textured full cube"。配置文件不能执行代码、检查文件或创建 GUI 交互。

## 文件放哪儿

放在 `config/polymc-reborn/compat.d/` 下。每个文件就是一个配置。

## 最小配置文件

```json
{
  "schema_version": 1,
  "id": "example-food",
  "target_mod": "examplemod",
  "target_version": "1.2.3",
  "optional_dependencies": [],
  "priority": 0,
  "description": "将已测试的示例食物物品分类",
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

### 字段概览

| 字段 | 做什么 |
|---|---|
| `id` | 唯一名称。用你模组的命名空间。 |
| `target_mod` | 适用于哪个模组。 |
| `target_version` | 你测试过的确切模组版本。模组更新时同步更新。 |
| `priority` | 数字越高越优先。默认 0 多数情况够用。 |
| `rules[].match` | 目标内容。优先用 `exact_id`——安全且可预测。 |
| `rules[].action` | 对匹配到的内容做什么。 |

### 可用操作

- `item_carrier_category` — 分类物品为 food、tool 等
- `disabled` — 显式禁用某 ID 的自动映射
- `textured-full-cube` — 方块策略（仅限测试过的安全立方！）
- `exact_fallback_state` — 特定原版方块状态 fallback
- `entity_replacement` — 实体替身
- `gui_classification` — GUI 类型提示

Schema 中有这些操作不代表特定目标一定安全。测试它。

## 使用配置文件

1. 在 `compat.d/` 下创建文件
2. 运行 `/pmcr config validate`
3. 重启服务器
4. 运行 `/pmcr why examplemod:food`
5. 状态预期为 `PROFILE`（除非更高级别如 `NATIVE` 合法胜出）

?> 加载到运行中的服务器的配置文件无法影响已冻结的计划。始终要重启。

!> 配置文件的规则中保持 `override_native_polymer: false`。设为 `true` 仍然需要主配置中的危险全局开关。别用宽泛的 glob 模式去覆盖未来的内容。配置文件和你测试过的模组版本一起维护版本号。
