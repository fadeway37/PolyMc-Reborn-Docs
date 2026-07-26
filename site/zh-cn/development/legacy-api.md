# 迁移旧版 API

PolyMc Reborn 保留了原 TheEpicBlock/PolyMc API 中的一部分名字和注册思路，方便已有适配器逐步迁移。迁移需要重新编译源码；旧 JAR 本身不能直接放进新服务器。

## 源码兼容 vs 二进制兼容

**源码兼容**表示 `PolyMcEntrypoint`、`PolyRegistry` 等熟悉概念仍有迁移入口，可以修改后重新编译。**二进制兼容**则表示旧 JAR 完全不改就能加载；由于 Minecraft 类、映射和字节码已经变化，这条路径没有提供。

## 预期什么

- 为适配器保留一个迁移分支，方便和旧实现比较。
- 改用 Java 25 和 Minecraft `26.1.2` 官方映射，并替换 Yarn 导入。
- 对照当前 Reborn API 编译；测试服务器中只保留 Reborn，不再加载旧 PolyMc JAR。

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

旧版包适合让现有代码先跑起来。新功能可以逐步转到当前 API；如果从零开始，直接看[开发环境](setup.md)和[编写适配器](write-an-adapter.md)会更简单。

移植已有源码时，请保留文件原有的版权和许可声明，让上游作者的贡献继续得到正确署名。
