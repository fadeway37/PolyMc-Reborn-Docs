# 兼容配置文件

兼容配置文件是一份普通 JSON，用来补充范围很小的规则。例如，可以说明“这个物品按食物展示”或“这个方块使用完整立方体模型”。不需要写 Java，但它也不能执行代码、读取任意文件或实现 GUI 交互。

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
| `target_version` | 这条规则对应的模组版本。升级模组后重新确认。 |
| `priority` | 数字越高越优先。默认 0 多数情况够用。 |
| `rules[].match` | 目标内容。`exact_id` 最容易理解，也不容易误匹配新内容。 |
| `rules[].action` | 对匹配到的内容做什么。 |

### 可用操作

- `item_carrier_category` — 分类物品为 food、tool 等
- `disabled` — 显式禁用某 ID 的自动映射
- `textured-full-cube` — 方块策略（仅限测试过的安全立方！）
- `exact_fallback_state` — 特定原版方块状态 fallback
- `entity_replacement` — 实体替身
- `gui_classification` — GUI 类型提示

Schema 只说明写法有效，不代表某个目标一定适合这种展示。保存前仍要按实际行为测试。

## 使用配置文件

1. 在 `compat.d/` 下创建文件
2. 运行 `/pmcr config validate`
3. 重启服务器
4. 运行 `/pmcr why examplemod:food`
5. 状态预期为 `PROFILE`（除非更高级别如 `NATIVE` 合法胜出）

配置文件在启动时读取，修改后重启服务器即可看到结果。

大多数配置应保持 `override_native_polymer: false`。覆盖模组自带的 Polymer 展示需要主配置开关和一条明确的窄规则。匹配范围尽量写到具体 ID，这样模组未来新增内容时不会被意外套用旧规则。
