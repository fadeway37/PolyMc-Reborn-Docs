# 要求与版本

这是版本要求的唯一权威来源。每个值都是精确的——"以上版本"不适用。

| 组件 | 要求版本 | 获取渠道 |
|---|---|---|
| Minecraft | `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 25（项目 toolchain） | [Adoptium](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric 安装器](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2`（bundled） | [Modrinth](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.9.0+26.1.2` | [官方 0.9.0 发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2) |

PolyMc Reborn 需要以下 Polymer 模块的精确定版本 `0.16.5`：`polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity`、`polymer-registry-sync-manipulator`。bundled Polymer JAR 全部包含。

## 发布状态

0.9.0 是当前的**正式公开版本**。可安装的服务端 Mod 是 `polymc-reborn-0.9.0+26.1.2.jar`，SHA-256 摘要为 `b2e90c814c226ece028f52301a461dc4c49d00525d684f16f69ae9f70a122109`。请从上面的发布页面下载，并用 `SHA256SUMS` 或 GitHub 构建来源证明核验；别用镜像站替代。

正式版表示公开产物通过了完整发布门禁，不表示所有 Fabric Mod 都兼容。请先备份，并验证你的确切模组组合和玩法路径。

## 不能一起安装的

- **原 PolyMc** —— 与 Reborn 冲突。删掉。
- **PolyMc-Extra** —— 明确不兼容。删掉。
- **服务端内容模组装在客户端** —— 原版客户端用匹配的 Minecraft `26.1.2`，不装任何服务端内容模组。

测试教程中使用的精确版本组合，见 [Farmer's Delight 教程](../getting-started/farmers-delight-tutorial.md)。
