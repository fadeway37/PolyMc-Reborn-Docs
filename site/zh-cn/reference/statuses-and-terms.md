# 状态和术语

**状态（status）**说明一项内容是如何被映射到客户端形式的。它是单个注册条目的标签——不是对整个模组的评分。

## 状态

| 状态 | 含义 | 示例 |
|---|---|---|
| `NATIVE` | 内容模组自己提供了 Polymer 行为。默认受保护。 | 一个 Polymer-aware 物品保留自己的形式。 |
| `EXPLICIT` | 专用适配器做了经过测试的选择。 | 你的 CompatibilityProvider 映射一个素材物品。 |
| `LEGACY` | 移植的旧 PolyMc 注册提供了候选项。 | 重编译的 `registerItemPoly` 通过桥接参与。 |
| `PROFILE` | 数据型 JSON 配置文件匹配到了。 | 一个确切 ID 被分类为 food。 |
| `HEURISTIC` | 自动规则识别到安全模式。 | 简单已知物品获得语义分类。 |
| `FALLBACK` | 保守的最后一招原版替身。 | 物品外表朴素但保持服务端身份和逻辑。 |
| `UNSUPPORTED` | 无安全形式——拒绝猜测。 | 一个自定义屏幕需要不可用的客户端代码。 |
| `ERROR` | 该条目的计划失败。 | 无效决策数据无法应用。 |

## Provider 优先级

多个 provider 提议决策时，按以下顺序决出胜者：

`NATIVE` > `ADMIN_FORCE` > `EXPLICIT` > `LEGACY` > `PROFILE` > `HEURISTIC` > `FALLBACK` > `UNSUPPORTED`

原生 Polymer 胜出，除非你同时开启了全局开关（`override_native_polymer: true`）和窄范围授权规则。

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
