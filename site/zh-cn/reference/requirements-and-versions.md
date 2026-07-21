# 版本要求

> **适合：** 服务器管理员、模组开发者

这是当前产品源码唯一集中版本矩阵。除非表中说明，所有值都是精确版本。

| 组件 | 要求 | 官方来源 |
|---|---|---|
| Minecraft | 必须为 `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 元数据接受 25 或更高；项目工具链是 Java 25 | [Java 下载](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric 服务器安装](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth 精确版本](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2` | [bundled 精确版本](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` | [GitHub Releases](https://github.com/fadeway37/PolyMc-Reborn/releases) |

PolyMc Reborn 要求 `polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity` 和 `polymer-registry-sync-manipulator` 都为 `0.16.5`；官方 bundled Polymer JAR 会提供。虽然部分元数据写的是依赖下限，文档没有把更高版本声明为已测试，应保持精确锁定值。

## 发布通道

RC2 是发布候选版，不是稳定版。核实本页时，对应 GitHub Release 仍是草稿，因此一般用户没有公开的受支持 JAR 链接。不要用镜像文件代替。

运行时 `about` 和初始化文字目前硬编码为 `0.4.0-rc.1+26.1.2`，即使构建元数据是 RC2。这是已知文字不一致，不能据此判断产物；应核对可信来源和元数据。

原 PolyMc 不能与 Reborn 同时安装，PolyMc-Extra 被明确声明为不兼容。普通客户端使用匹配的 Minecraft `26.1.2`，不安装服务端内容模组。Farmer’s Delight 的精确组合见[实战教程](../getting-started/farmers-delight-tutorial.md)。
