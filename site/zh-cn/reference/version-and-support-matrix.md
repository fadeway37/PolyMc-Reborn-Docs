# 版本与支持矩阵

> Language: [English](/en/reference/version-and-support-matrix.md)

本文档对应产品仓库 `fadeway37/PolyMc-Reborn` 的 `main` 快照 `c31ce0b83d5b8891a8fd892e8b3d242a5f40dc0a`，读取日期 2026-07-21。代码版本是预发布候选 `0.4.0-rc.2+26.1.2`；GitHub 没有已发布稳定 Release，只有未发布草稿候选元数据，因此不能把它描述成公开可下载的稳定版。

| 层 | 当前支持 |
|---|---|
| Minecraft | 精确 `26.1.2` |
| Java | 工具链和 bytecode release `25` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer Core/Blocks/Resource Pack/Virtual Entity/Registry Sync Manipulator | 精确 `0.16.5+26.1.2` |
| Fabric Loom（仅构建） | `1.17.16` |
| Gradle Wrapper（仅构建） | `9.5.1` |
| API | `io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2` |
| 客户端档案 | 仅 `VANILLA` 已启用 |
| 发布通道 | RC / pre-release；当前无已发布稳定 Release |

旧 Minecraft 1.20/1.21 扩展 JAR 不兼容；0.1/0.2/0.3/RC1 记录是历史审计，不是受支持分支。Quilt、NeoForge、Geyser/Bedrock、纯零 Mod 自动化、强制 companion、通用 packet transform 不在本发布线支持范围。

外部模组验证只能写 `FULL_FOR_TESTED_SCOPE` 等特性范围状态，不能外推到整个模组。当前产品文档记录的历史测试不替代你对实际候选、实际模组版本和世界副本的验证。

> **维护规则：** 代码/Schema/fabric metadata 优先于旧文档；每次 Release 后重新核对全部行。草稿、RC、Beta 不得写成 Stable。
