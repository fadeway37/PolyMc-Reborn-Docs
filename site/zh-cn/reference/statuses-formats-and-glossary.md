# 状态、格式与术语

> Language: [English](/en/reference/statuses-formats-and-glossary.md)

## 决策状态

| 状态 | 含义 |
|---|---|
| `NATIVE` | 注册对象已有 Polymer 行为 |
| `EXPLICIT` | 经审查的 Reborn Java Adapter |
| `LEGACY` | 重新编译的旧 API Adapter 提供候选 |
| `PROFILE` | 严格声明式规则给出决策 |
| `HEURISTIC` | 保守自动分析选择安全表示 |
| `FALLBACK` | 使用安全但明显降级的表示 |
| `UNSUPPORTED` | 找不到安全表示；可仅做协议隔离 |
| `ERROR` | 输入、持久化、容量或 backend 失败 |

外部验证分类：`FULL_FOR_TESTED_SCOPE` 表示精确版本和命名断言全部通过，不代表整个 Mod；`PARTIAL` 表示只完成部分命名范围；`FALLBACK` 是降级表示；`UNSUPPORTED` 无安全支持；`CRASH` 为产品/游戏进程崩溃；`INFRASTRUCTURE_FAILURE` 为测试基础设施未能产生有效产品结论。

## 关键对象

- `ClientProfile`：客户端能力档案；当前只有 `VANILLA` 生效。
- `pack_status` / PackStatus：诊断上下文中的规范字符串过滤维度，不是当前公开 API enum；实际策略是 `ResourcePackPolicy`，运行状态由内部 pack session 管理。
- `MappingPlan`：玩家加入前冻结的确定性兼容决策集合。
- Mapping Store：`mappings-v1.json` 的稳定 carrier 分配，Schema 1 / `reborn-2`。
- Carrier：客户端认识的原版物品或方块状态；不是服务端真实对象。
- Projection：由真实服务端 GUI/实体驱动的原版客户端视图。
- `ResourceContributor`：通过 path-validating sink 提交确定性资源字节。
- Support Bundle：本地白名单、脱敏、有限大小的诊断 ZIP，不上传。
- Fail Closed：遇到不安全/不明输入时拒绝、降级、隔离或停止，而不是猜测成功。

报告为 JSON/Markdown，稳定排序且默认不公开绝对路径。资源和 bundle 用 SHA-256；Mapping Diff 使用 `ADDED`/`REMOVED`/`PRESERVED`/`REASSIGNED`/`INVALIDATED`/`RESOURCE_CHANGED`/`CAPACITY_RISK`。
