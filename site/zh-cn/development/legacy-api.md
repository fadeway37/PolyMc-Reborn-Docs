# 迁移旧版 API

PolyMc Reborn 保留了原 TheEpicBlock/PolyMc API 中的部分熟悉概念，让移植变得可行。但这只是源码级别的兼容——你不能直接丢旧 JAR 进去就指望它工作。

## 源码兼容 vs 二进制兼容

**源码兼容**意味着熟悉的名字如 `PolyMcEntrypoint` 或 `PolyRegistry` 有等效的替代品可以重新编译。**二进制兼容**意味着旧 JAR 原封不动地加载——而跨旧的 Minecraft 类、映射和字节码来说，这是不可能的。

## 预期什么

- 在你的适配器中创建迁移分支。
- 迁移到 Java 25 和官方 Minecraft `26.1.2` 映射。去掉 Yarn。
- 对照当前 Reborn API 编译。别把旧 PolyMc JAR 和 Reborn 放一起。

## 旧版桥接支持什么

旧版 `polymc` entrypoint 和 `registerPolys` 阶段被加载。适配后的 `registerItemPoly`、`registerGlobalItemPoly`、`registerBlockPoly`、`registerEntityPoly`、`registerGuiPoly` 可向新冻结计划提供候选项。

**不保留的内容：**
- 旧 Mixin 实现
- 物品和方块的转换变成 Polymer overlay——不是旧字节码补丁
- 实体和 GUI 注册变为分类候选项——不是自动的受保护适配器
- 通用旧 helper、自动任意 GUI/实体推断、trusted-modded 计划、纯客户端渲染

## 推荐移植路径

1. 用 `polymc` entrypoint 和适配后的 `io.github.theepicblock.polymc.api` 包，重新编译最小的源码移植版。
2. 替换旧 Minecraft 导入和实现转换。初始化期间注册所有内容。
3. 启动测试服。旧版决策应在 `/pmcr why` 和报告中显示为 `LEGACY`。
4. 测试资源、物品组件、方块状态、GUI 交易、实体、持久化和恶意输入。
5. 新工作迁移到 `PolyMcRebornEntrypoint`、`CompatibilityProvider`、`ResourceContributor` 和显式投影 API。

旧版包是迁移桥——不是新功能的首选 API。从头写适配器的话，建议从[开发环境](setup.md)和[编写适配器](write-an-adapter.md)开始。

?> 在适配文件中保留上游版权和许可声明。原作者代码应当有适当的署名。
