# 兼容性报告

兼容性报告回答两个实际问题："玩家能看到什么？"以及"为什么这个东西长这样？"它记录的是已冻结的计划——生成报告从不改变服务器的行为。

## 生成报告

```
/pmcr report
```

报告写入 `config/polymc-reborn/reports/`，同时生成 JSON（给工具用）和 Markdown（给人看）。只要一种格式：

```
/pmcr report json
/pmcr report markdown
```

先从 **unsupported** 和 **error** 条目看起。然后检查玩家实际会用到的内容的 fallback 条目。一大堆 native 条目好看，但证明不了任何真实交互。

## 解释单个物品

```
/pmcr why farmersdelight:tomato
```

输出给你 status、胜出的 provider tier、客户端表示形式和决策说明。具体措辞因构建版本而异——读*你的服务器*说的，别拿截图对。

| 状态 | 含义 |
|---|---|
| `NATIVE` | 模组已提供 Polymer 行为。默认受保护。 |
| `EXPLICIT` | 专用适配器做了经过测试的选择。 |
| `PROFILE` | 数据型 JSON 配置文件匹配到了。 |
| `HEURISTIC` | 自动规则识别到安全模式。 |
| `LEGACY` | 移植的旧 PolyMc 注册提供了候选项。 |
| `FALLBACK` | 保守的原版载体。只要身份和机制正确就没问题。 |
| `UNSUPPORTED` | 没有安全的客户端形式——别强推。 |
| `ERROR` | 计划失败。停止并调查。 |

## 把结果变成行动

| 如果状态是... | 那么... |
|---|---|
| `FALLBACK` | 正常测试——名字、堆叠、使用、丢弃/捡起、重连。可能完全没问题。 |
| `UNSUPPORTED` | 通常需要显式适配器，不是换个资源包能解决的。 |
| `NATIVE` 但外观有问题 | 检查 `override_native_polymer`——它应该保持 `false`，除非你有非常具体的理由。 |

诊断码相关：`/pmcr diagnostics why <code>` 和 `/pmcr diagnostics list <mod-id>` 帮助定位到特定模组。

!> 报告可能包含模组 ID、配置细节和运行数据。公开发布前先检查。如需安全分享，用脱敏后的 support bundle——看[支持与安全](support-and-security.md)。
