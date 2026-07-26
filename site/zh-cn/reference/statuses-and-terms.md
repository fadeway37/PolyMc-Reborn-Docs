# 状态和术语

运行 `/pmcr why` 或打开报告时，会看到 `NATIVE`、`FALLBACK` 等状态。它们只说明**这一项内容**采用了哪种展示方式，不是对整个模组打分。

## 状态

| 状态 | 含义 | 示例 |
|---|---|---|
| `NATIVE` | 内容模组自己提供了 Polymer 展示。 | 一个已经适配 Polymer 的物品保留自己的形式。 |
| `EXPLICIT` | 注册的适配器为这项内容给出了明确选择。 | CompatibilityProvider 映射一个素材物品。 |
| `LEGACY` | 移植的旧 PolyMc 注册提供了候选项。 | 重编译的 `registerItemPoly` 通过桥接参与。 |
| `PROFILE` | 数据型 JSON 配置文件匹配到了。 | 一个确切 ID 被分类为 food。 |
| `HEURISTIC` | 自动分析识别到一个已知模式。 | 简单物品被识别为食物或工具。 |
| `FALLBACK` | 使用较简单的原版外形。 | 外表朴素，但服务器身份和逻辑仍然保留。 |
| `UNSUPPORTED` | 目前没有可靠的客户端形式。 | 一个自定义屏幕需要客户端代码。 |
| `ERROR` | 处理这一项时发生错误。 | 无效的决策数据无法应用。 |

## 多条规则同时命中时

多个 provider 提议决策时，按以下顺序决出胜者：

`NATIVE` > `ADMIN_FORCE` > `EXPLICIT` > `LEGACY` > `PROFILE` > `HEURISTIC` > `FALLBACK` > `UNSUPPORTED`

顺序越靠左，越优先。模组自己提供的 Polymer 展示默认保留；只有同时开启 `override_native_polymer` 并提供明确的窄规则时，才会替换它。

## 关键术语

| 术语 | 定义 |
|---|---|
| **Registry ID** | 唯一命名空间名，如 `farmersdelight:tomato` |
| **载体（Carrier）** | 发送给客户端的原版物品/方块，作为可见形式。服务端身份不变。 |
| **投影（Projection）** | 物品、方块、GUI、实体的客户端朝向形态 |
| **映射存储（Mapping Store）** | `mappings-v1.json`——跨重启保持映射关系 |
| **Fail closed** | 安全未知时拒绝、隔离或标记 unsupported |
| **客户端配置（Client profile）** | 为一次连接建立的能力特征；未知默认 `VANILLA` |
| **`FULL_FOR_TESTED_SCOPE`** | 每个明确列出的场景均通过。不做更宽泛的声明。 |

使用 `/pmcr why <registry-id>` 检查你服务器上的真实结果。
