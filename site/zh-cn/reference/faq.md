# 常见问题

## 玩家需要安装模组吗？

不需要。玩家使用匹配的 Minecraft 客户端加入即可，服务器上的 Farmer's Delight、Polymer 和 PolyMc Reborn 都不用装到客户端。第一次连接时需要接受服务器资源包，资源包负责名字、贴图和模型。

## 能让所有 Fabric 模组都直接使用吗？

目前还不能。常见物品、可转换的方块模型、容器菜单、原版形象的实体、配方、声音、粒子和效果都有通用处理方式，但自定义渲染、动画、特殊界面和模组自己的客户端网络逻辑可能需要额外支持。

与其只看“支持”两个字，更实用的方法是列出服务器会用到的玩法，然后逐项试玩。参见[目前有哪些限制](known-limitations.md)。

## 从哪里下载？

从 [GitHub 最新发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/latest)下载 `polymc-reborn-0.9.1+26.1.2.jar`。适配器开发者才需要旁边的 API JAR；普通服务器不用安装它。`SHA256SUMS` 可用于核对下载。

## PolyMc Reborn 和 Polymer 有什么区别？

Polymer 负责把服务端内容呈现成客户端能认识的形式。PolyMc Reborn 在它之上决定每项内容该采用哪种方式，并保存这些选择、生成报告和提供恢复工具。

可以简单理解为：Polymer 负责实际展示，Reborn 负责分析和安排。

## 怎么知道某个物品能不能用？

在服务器上运行：

```
/pmcr why <registry-id>
```

例如 `/pmcr why farmersdelight:tomato`。命令会说明它使用了明确规则、自动识别还是较简单的外形。然后实际获取、使用、丢出并重新连接一次。只要行为和保存都正常，外观有所简化不一定是问题。

如果结果是 `UNSUPPORTED`，表示目前没有可靠的客户端形式；如果是 `ERROR`，请先查看日志和报告。

## 资源包能解决哪些问题？

资源包能补上名字、贴图、模型、告示牌牌面和标准粒子帧，Reborn 也能把这些
资源组织成几种通用展示。不过，资源包不能补上模组自己的 Java 逻辑，因此无法
单独修复错误交互、自定义界面、特殊实体行为，或完全由客户端代码控制的粒子运动。

## 拒绝资源包会怎样？

默认的 `REQUIRED` 策略会中止连接。改成 `OPTIONAL` 后可以进入服务器，但不少内容会显示成没有正确名字或模型的原版替身。`DISABLED` 则不会发送资源包。

## 服务器已经正常启动，为什么内容还是有问题？

启动成功说明服务器完成了分析，并不代表每个玩法都已经试过。对出问题的具体物品、方块、界面或实体运行 `/pmcr why`，再按实际操作复现一次。需要总览时再使用 `/pmcr report`。

## 可以从原 PolyMc 迁移吗？

可以迁移源码，但旧 JAR 不能直接加载。适配器需要针对 Java 25、Minecraft 26.1.2 的官方映射和当前 Reborn API 重新编译。详细步骤见[迁移旧版 API](../development/legacy-api.md)。

## PolyMc-Extra 可以一起装吗？

不可以。它是独立项目，并且与 Reborn 的注册方式冲突。

## 在哪里反馈问题？

- 文档问题：[文档仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- 产品问题：[产品仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn/issues)
- 安全漏洞：[私有安全公告](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)

安全漏洞请使用私有渠道；普通问题可以先看[如何求助](../troubleshooting/ask-for-help.md)，里面有一份容易复现的报告模板。
