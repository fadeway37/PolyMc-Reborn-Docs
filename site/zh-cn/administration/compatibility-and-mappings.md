# 兼容性与映射

> Language: [English](/en/administration/compatibility-and-mappings.md)

每个规范注册项和客户端档案单独决策；一个模组可以同时包含 `NATIVE`、`EXPLICIT`、`HEURISTIC` 与 `UNSUPPORTED` 内容。Provider 顺序从高到低为：原生 Polymer、管理员强制规则、明确 Java Adapter、Legacy Adapter、内置 Profile、保守启发式、安全回退、Unsupported。只有明确规则与全局危险开关同时授权时，管理员候选才可替换原生 Polymer。

`compat.d/*.json` Profile 按 priority 降序、ID 排序，再按规则数组顺序评估。Profile 是严格数据，不能执行代码。使用 `/pmcr why <registry-id>` 查看选中/拒绝候选，使用 `/pmcr report` 保留稳定报告。状态不是质量分数；同时检查载体、信心、降级、资源、警告和失败原因。

Mapping Store 位于 `config/polymc-reborn/mappings-v1.json`，Schema 为 `1`、算法为 `reborn-2`、最大 32 MiB。记录按内容类型、注册 ID 与规范方块 state 排序；已分配项优先重放，新增内容追加而不重排有效旧项。暂时移除的模组分配保留为 dormant，以防重新加入时复用错误载体。

Mapping Diff 标志包括 `ADDED`、`REMOVED`、`PRESERVED`、`REASSIGNED`、`INVALIDATED`、`RESOURCE_CHANGED`、`CAPACITY_RISK`。其中重新分配、失效与容量风险不兼容，必须在允许玩家加入前解决。

安全流程是 `/pmcr mappings status` → `/pmcr mappings validate` → `/pmcr mappings diff` → `/pmcr mappings dry-run` → `/pmcr mappings backup`。需要回滚时使用 `/pmcr mappings rollback <backup-id>` 并重启验证。

> **容量与腐败：** 重放不匹配、无安全载体、资源不明确、容量耗尽或损坏都是显式错误；绝不允许复用、静默重映射或用空存储替代。不要直接编辑 Mapping Store。
