# PolyMc Reborn 文档

> Language: [English](/en/README.md)

PolyMc Reborn 是面向 Minecraft `26.1.2` Fabric 服务端的保守兼容层。真实的模组物品、方块、实体、菜单与游戏逻辑始终由服务端权威对象处理；Polymer 只为原版式客户端提供经过边界检查的载体、投影和序列化视图。

## 适用场景

它适合希望让未安装服务端内容模组的客户端加入，同时愿意逐项核对兼容报告、接受降级表现并测试固定模组集合的管理员。客户端不需要安装 PolyMc Reborn、Polymer、Fabric Loader 或服务端内容模组；部分视觉效果需要接受服务端资源包。

它不保证所有模组可用，也不会猜测任意 GUI、实体、复杂方块或客户端渲染器。Quilt、NeoForge、Geyser/Bedrock、强制伴生客户端、通用数据包改写均不在当前范围。`packet_fallback_enabled` 不会启用通用转换，`creative_reverse_mapping_enabled` 设为 `true` 会安全关闭并阻止启动。

## 当前平台

当前候选版本是 `0.4.0-rc.2+26.1.2`，精确目标为 Minecraft `26.1.2`、Java `25`、Fabric Loader `0.19.3`、Fabric API `0.155.2+26.1.2`、Polymer `0.16.5+26.1.2`。它是预发布软件；GitHub 尚无已发布稳定 Release，下载前必须检查 [Releases](https://github.com/fadeway37/PolyMc-Reborn/releases) 的实际状态。

## 入口

- [环境要求与安装](/zh-cn/getting-started/requirements-and-installation.md)
- [首次启动](/zh-cn/getting-started/first-start.md)
- [客户端与资源包](/zh-cn/getting-started/client-and-resource-pack.md)
- [疑难解答决策树](/zh-cn/troubleshooting/start-here.md)
- [扩展开发环境与架构](/zh-cn/development/setup-and-architecture.md)
- [版本与支持矩阵](/zh-cn/reference/version-and-support-matrix.md)

> **重要安全边界：** 原生 Polymer 行为默认优先；映射损坏不会触发空白重建；未知客户端永远按 `VANILLA` 处理；兼容档案不能执行脚本或下载代码；不安全内容会降级、隔离或标记为 `UNSUPPORTED`/`ERROR`，而不是伪装成成功。

产品源码位于 [fadeway37/PolyMc-Reborn](https://github.com/fadeway37/PolyMc-Reborn)。PolyMc Reborn 最初源自 TheEpicBlock/PolyMc，现独立维护，不代表原作者认可或参与。项目和本文档使用 `LGPL-3.0-or-later`；详见[历史、安全与许可证](/zh-cn/project/history-security-and-license.md)。
