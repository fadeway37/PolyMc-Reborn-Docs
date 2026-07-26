# 兼容性报告

遇到很多内容同时显示异常时，兼容性报告能给你一个总览：服务器为每项内容选择了什么形式，以及选择的原因。只想检查一个物品时，直接使用 `/pmcr why <registry-id>` 会更快。

## 生成报告

```
/pmcr report
```

报告写入 `config/polymc-reborn/reports/`，同时生成 JSON（给工具用）和 Markdown（给人看）。只要一种格式：

```
/pmcr report json
/pmcr report markdown
```

阅读时先看 `UNSUPPORTED` 和 `ERROR`，因为它们最可能需要处理。接着只关注玩家会用到的 `FALLBACK` 项，实际试一下行为是否正常。报告中的数量是排查线索，不是整个模组的兼容分数。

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
| `UNSUPPORTED` | 暂时没有可靠的客户端形式。 |
| `ERROR` | 这一项的规划过程出错。 |

## 把结果变成行动

| 如果状态是... | 那么... |
|---|---|
| `FALLBACK` | 正常测试——名字、堆叠、使用、丢弃/捡起、重连。可能完全没问题。 |
| `UNSUPPORTED` | 通常需要新的通用能力或显式适配器，换资源包往往解决不了。 |
| `NATIVE` 但外观有问题 | 先确认问题来自模组自带的 Polymer 展示；通常不需要开启 `override_native_polymer`。 |

诊断码相关：`/pmcr diagnostics why <code>` 和 `/pmcr diagnostics list <mod-id>` 帮助定位到特定模组。

报告可能包含模组 ID、配置细节和运行数据。分享前先浏览一遍；如果要发给别人排查，使用已经脱敏的支持包会更省心，见[支持与安全](support-and-security.md)。
