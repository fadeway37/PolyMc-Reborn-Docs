# 迁移旧 API

> **适合：** Adapter 作者

PolyMc Reborn 保留了 TheEpicBlock/PolyMc 的部分源码概念，让移植更可控。它不会让旧扩展 JAR 与 Minecraft `26.1.2` 二进制兼容。

## 源码兼容不等于二进制兼容

源码兼容表示 `PolyMcEntrypoint`、`PolyRegistry` 等熟悉名称有适配形式，修改代码后可以重新编译。二进制兼容则表示旧 JAR 不改就能加载。旧 Minecraft 类、方法描述符、Mapping、Loader API 和字节码都已变化，因此不可能直接实现。

建立迁移分支，改到 Java 25 和 Minecraft `26.1.2` 官方名称，移除 Yarn，再针对当前 Reborn API 编译。不要把旧 PolyMc JAR 与 Reborn 同时安装。

## Bridge 保留了什么

旧 `polymc` Entrypoint 和 `registerPolys` 注册阶段仍会加载。适配后的 `registerItemPoly`、`registerGlobalItemPoly`、`registerBlockPoly`、`registerEntityPoly`、`registerGuiPoly` 和模组资源贡献可以向新的冻结计划提供候选。

这不保留旧 Mixin 实现。旧物品和方块转换会成为 Polymer Overlay。实体和 GUI 注册仍是旧映射/分类候选，不会自动变成新的受保护实体 Adapter 或权威容器 Adapter；这些交互必须明确移植。

## 建议路线

1. 先用 `polymc` Entrypoint 和适配的 `io.github.theepicblock.polymc.api` 包完成最小源码移植并重新编译。
2. 替换旧 Minecraft 导入和实现类型转换，所有内容都在初始化阶段注册。
3. 启动测试服，确认 `/pmcr why` 和报告中旧决定显示为 `LEGACY`。
4. 测试扩展涉及的资源、物品组件、方块状态、GUI 事务、实体、持久化和恶意输入。
5. 新代码逐步迁移到 `PolyMcRebornEntrypoint`、`CompatibilityProvider`、`ResourceContributor` 和明确 Projection API。

旧包只是迁移表面，不是新功能首选 API。通用旧 Helper、任意 GUI/实体自动猜测、可信模组客户端计划和客户端专用渲染器都没有恢复。适配文件必须保留上游版权与许可证声明。
