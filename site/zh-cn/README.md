# PolyMc Reborn

> **适合：** 新手服主、服务器管理员

PolyMc Reborn 让 Fabric 服务器继续保存真实的模组物品和玩法，同时把受支持的内容显示成普通 Minecraft 客户端能理解的形式。玩家通过这条兼容路径连接时，不必安装 PolyMc Reborn，也不必安装服务器上的内容模组。服务器会为物品、方块、菜单或实体选择安全的原版外观，并可发送资源包补充名称和模型。

Fabric 是服务器加载模组的工具。Polymer 是把服务端内容转换成客户端可见形式的服务端工具包。PolyMc Reborn 在 Polymer 之上增加兼容规划、持久映射、诊断报告和恢复能力；真实对象和游戏逻辑始终由服务器决定。

## 它适合你的服务器吗？

如果你使用完全匹配的 Minecraft 和 Fabric 版本，并准备逐项验证要加入的服务端内容，可以考虑使用。它能处理不少普通物品和安全方块状态，会优先保留模组自带的 Polymer 支持，也允许开发者为特殊内容编写明确的 Adapter。

它不保证任意 Fabric 模组都能工作。客户端专用渲染器无法自动复制，复杂方块、交互界面和实体通常需要专门支持。遇到无法安全处理的内容时，系统会拒绝或采用保守外观，不会凭空猜测。准备公开开服前，请先看[已知限制](reference/known-limitations.md)。

## 从哪里开始

- 已经有 Fabric 服务端：走一遍[十分钟快速开始](getting-started/quick-start.md)。
- 第一次搭服务器：从[从零安装](getting-started/install-from-scratch.md)开始。
- 想做一次完整实测：使用[Farmer’s Delight 实战教程](getting-started/farmers-delight-tutorial.md)。
- 遇到故障：从[排障决策树](troubleshooting/start-here.md)开始。
- 准备开发扩展：先看[开发环境](development/setup.md)。

## 下载状态

正式下载入口是 [PolyMc Reborn Releases 页面](https://github.com/fadeway37/PolyMc-Reborn/releases)。当前产品版本为 `0.4.0-rc.2+26.1.2`，但对应 GitHub Release 仍是草稿。草稿不会作为普通公开下载显示，因此目前没有可供一般用户直接安装的公开稳定版或候选版 JAR。不要从随机转载站获取同名文件。[版本要求](reference/requirements-and-versions.md)记录了准确的软件组合；公开 Release 可用后也会在那里更新。

## 项目关系

PolyMc Reborn 最初 Fork 自 TheEpicBlock/PolyMc，目前由独立团队维护；这不表示原作者认可或参与本项目。Polymer 是本项目使用的独立上游后端。PolyMc-Extra 也是不同的项目，而且会与本模组冲突。

源码和问题跟踪位于[产品仓库](https://github.com/fadeway37/PolyMc-Reborn)。项目沿革、署名与许可见[项目信息](project/about-history-license.md)。
