# 要求与版本

这是版本要求的唯一权威来源。每个值都是精确的——"以上版本"不适用。

| 组件 | 要求版本 | 获取渠道 |
|---|---|---|
| Minecraft | `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 25（项目 toolchain） | [Adoptium](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric 安装器](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2`（bundled） | [Modrinth](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` | [RC2 发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.4.0-rc.2%2B26.1.2) |

PolyMc Reborn 需要以下 Polymer 模块的精确定版本 `0.16.5`：`polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity`、`polymer-registry-sync-manipulator`。bundled Polymer JAR 全部包含。

## 发布状态

RC2 是**已公开的候选版本，不是稳定版**。发布页面只有一个可安装附件：`polymc-reborn-0.4.0-rc.2+26.1.2.jar`。它的 SHA-256 摘要为 `958a072f3851921c4a7dc9a77389c553d5e3786ec4ace6db7ef37f30716a7bef`。请从上面的发布页面下载，别用镜像站替代。

?> **已知文字 Bug：** 运行时的 `about` 命令和启动日志打印 `0.4.0-rc.1`，而构建元数据是 `0.4.0-rc.2`。这是产品的显示问题——从可信来源验证产物，而不是依赖日志输出。

## 不能一起安装的

- **原 PolyMc** —— 与 Reborn 冲突。删掉。
- **PolyMc-Extra** —— 明确不兼容。删掉。
- **服务端内容模组装在客户端** —— 原版客户端用匹配的 Minecraft `26.1.2`，不装任何服务端内容模组。

测试教程中使用的精确版本组合，见 [Farmer's Delight 教程](../getting-started/farmers-delight-tutorial.md)。
