# 状态与术语

> **适合：** 服务器管理员、模组开发者

状态解释一个客户端形式如何被选中，不是给整个模组打分。

| 状态 | 人话含义 | 例子 |
|---|---|---|
| `NATIVE` | 内容模组已经提供 Polymer 行为。 | 支持 Polymer 的物品保留自己的形式。 |
| `EXPLICIT` | 专用 Provider 选择了实测结果。 | Adapter 把一个材料物品映射到载体。 |
| `LEGACY` | 移植旧 PolyMc 注册提供候选。 | 重新编译的 `registerItemPoly` 通过 Bridge 参与。 |
| `PROFILE` | 纯数据 Profile 命中。 | 一个精确 ID 被归类为食物。 |
| `HEURISTIC` | 受限制自动规则识别安全模式。 | 简单已知物品得到语义分类。 |
| `FALLBACK` | 选择保守的最后形式。 | 外观普通，但服务端身份和行为保留。 |
| `UNSUPPORTED` | 没有安全形式被接受。 | 自定义界面需要普通客户端没有的代码。 |
| `ERROR` | 该条目规划失败。 | 无效决定数据无法应用。 |

Provider 优先级是 `NATIVE`、`ADMIN_FORCE`、`EXPLICIT`、`LEGACY`、`PROFILE`、`HEURISTIC`、`FALLBACK`、`UNSUPPORTED`。替换原生仍需危险全局门控和狭窄规则。

- **Registry ID：** 带 Namespace 的唯一名称，如 `farmersdelight:tomato`。
- **Carrier：** 发给客户端显示的原版物品或方块状态，服务端身份不变。
- **Projection：** 物品、方块、GUI 或实体的客户端形式。
- **Mapping Store：** 跨启动保留分配的 `mappings-v1.json`。
- **Fail Closed：** 无法确认安全时拒绝、隔离或标记不支持。
- **Client Profile：** 一次连接已确认的能力；未知默认为 `VANILLA`。
- **`FULL_FOR_TESTED_SCOPE`：** 明确列出的场景全部通过，不作更广保证。

用 `/pmcr why <registry-id>` 查看真实结果。
