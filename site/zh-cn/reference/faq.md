# 常见问题

## PolyMc Reborn 能让所有 Fabric 模组对原版客户端可用吗？

不能。它可以自动投影许多物品、可解析方块模型、合格槽位菜单、语义实体替身、配方、声音、粒子和效果，也会保护模组自带的 Polymer 支持。但任意渲染程序、动画图、自定义控件、未知数据包语义和没有安全原版形式的内容仍需要客户端代码或显式 Adapter。先看 `/pmcr report`，再测试具体玩法路径。

## 我现在就能下载安装吗？

可以。只从[官方 0.9.0 发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2)下载 `polymc-reborn-0.9.0+26.1.2.jar`，先备份服务器，并在用于生产服前测试你的确切模组组合和玩法路径。正式版不等于对所有模组的通用兼容承诺；别去镜像转载站找同名文件。

## 我的玩家需要安装什么吗？

不需要。玩家用普通、没装模组的 Minecraft `26.1.2` 加入就好。服务器端负责翻译。他们需要接受生成的资源包（默认 `REQUIRED` 策略下）。

## PolyMc Reborn 和 Polymer 有什么区别？

**Polymer** 是后端——它创建原版友好的客户端覆盖层和资源包。**PolyMc Reborn** 坐在上面，增加了规划层：决定每项内容用哪个 Polymer 策略、处理兼容规则、持久化映射、提供报告和诊断。

可以这样理解：Polymer 做实际的翻译工作。PolyMc Reborn 决定*翻译什么*和*怎么翻译*。

## 我能从原 PolyMc 迁移过来吗？

PolyMc Reborn Fork 自 TheEpicBlock/PolyMc，为更新的 Minecraft 世代重新构建。有一个旧版 API 桥接可以接受移植的旧注册代码（报告中显示为 `LEGACY`）。但你不能直接把旧 PolyMc JAR 丢进去——需要用 Java 25、官方映射和当前 API 重新编译。详见[旧版迁移指南](../development/legacy-api.md)。

## PolyMc-Extra 呢？

那是独立的项目，明确不兼容。别和 PolyMc Reborn 一起装——会冲突。

## 怎么知道某个具体物品能不能用？

在你的服务器上跑 `/pmcr why <registry-id>`。输出会告诉你确切的状态和哪个 provider 的决策胜出。然后端到端测试：给予、使用、丢/捡、断线、重连。`FALLBACK` 状态配上正常行为是可以的。`UNSUPPORTED` 就是不行——别硬来。

## 资源包能解决所有问题吗？

不能。资源包处理的是名字、贴图和模型。它修不了缺失的行为、坏的交互或 `UNSUPPORTED` 的内容。如果物品状态是 `UNSUPPORTED`，怎么调资源包都没用。

## 如果玩家拒绝资源包会怎样？

默认 `REQUIRED` 下，他们连不上。`OPTIONAL` 下可以进，但物品会显示光秃秃的原版载体，名字和模型缺失。`DISABLED` 下根本不提供资源包。

## 服务器启动正常但内容不工作——为什么？

服务器干净启动只证明兼容计划生成了——不证明每个物品在实际使用中都正常。你需要测试具体内容：给予物品、放置方块、检查 GUI、测试实体、断线重连。运行 `/pmcr report` 检查 `UNSUPPORTED` 或 `ERROR` 条目。

## 去哪里报告 Bug？

- 文档问题 → [文档仓库](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- 产品 Bug → [产品仓库](https://github.com/fadeway37/PolyMc-Reborn/issues)
- 安全漏洞 → [私有公告](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)——不要公开
