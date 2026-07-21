# 兼容性报告

> **适合：** 服务器管理员

兼容性报告回答两个实际问题：“玩家能收到哪些内容？”以及“这个对象为什么显示成这样？”它记录已冻结计划；生成报告不会改动计划。

## 生成报告

管理员执行：

```text
/pmcr report
```

默认配置会在 `config/polymc-reborn/reports/` 下写出 JSON 和 Markdown。JSON 适合工具读取，Markdown 更适合人读。只需要一种时可用 `/pmcr report json` 或 `/pmcr report markdown`。报告采用稳定顺序，前后 Diff 才容易检查。

先看不支持和错误项，再看玩家实际会用到的回退项。原生项目数量很多，也不能证明每种交互都能工作。

## 解释一个 Registry ID

Registry ID 是对象在注册目录中的唯一名称，例如：

```text
/pmcr why farmersdelight:tomato
```

查看结果里的 ID、状态、胜出的 Provider 层级、客户端形式和决策说明。具体文字会随构建变化，应以自己服务器的值为准，不要照截图逐字比对。

- `NATIVE`：模组已经提供 Polymer 行为，默认受到保护。
- `PROFILE`：JSON 兼容性 Profile 提供了已知规则。
- `FALLBACK`：选择了保守原版载体。真实身份和玩法正确时，这不一定是故障。
- `UNSUPPORTED`：没有安全客户端形式。不要强行给普通客户端使用。
- `ERROR`：规划失败，使用前要保存报告并排查。

完整状态还包括 `EXPLICIT`、`LEGACY` 和 `HEURISTIC`，人话示例见[状态与术语](../reference/statuses-and-terms.md)。

## 根据结果行动

食物是 `FALLBACK` 时，要实测名称、堆叠、使用、丢弃捡回和重连。GUI 或实体是 `UNSUPPORTED` 时，通常需要明确 Adapter，而不是再换一个资源包。原生映射被意外替换时检查 `override_native_polymer`；除非狭窄规则与危险全局开关都经过明确批准，它应保持 `false`。

`/pmcr diagnostics why <code>` 用于解释诊断代码，`/pmcr diagnostics list <mod-id>` 用于筛选某个模组的诊断；它们和解释 Registry 对象映射不是一回事。

报告仍可能包含 Mod ID、配置选择和运维细节，公开前要人工检查。需要更安全的材料集合时看[支持与安全](support-and-security.md)。
