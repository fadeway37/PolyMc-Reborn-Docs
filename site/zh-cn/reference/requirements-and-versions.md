# 版本要求

PolyMc Reborn 对 Minecraft、Fabric 和 Polymer 的版本要求比较精确。安装时请按整行组合匹配，不要只看主版本号。

| 组件 | 当前支持的版本 | 获取渠道 |
|---|---|---|
| Minecraft | `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 25 | [Adoptium](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric 安装器](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2`（bundled） | [Modrinth](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.9.1+26.1.2` | [GitHub 最新发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/latest) |

Polymer 建议使用 bundled JAR。它已经包含 Reborn 所需的 `polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity` 和 `polymer-registry-sync-manipulator`，不需要自己逐个拼模块。

## 下载哪个文件

服务器管理员需要的是：

```
polymc-reborn-0.9.1+26.1.2.jar
```

发布页面另外提供 `polymc-reborn-api-0.9.1+26.1.2.jar`，它只给编写适配器的开发者使用，不要把它当成第二个服务端模组安装。`SHA256SUMS` 可以核对这两个下载是否完整。

版本号出现在这里，是因为安装确实依赖它们；新版本发布后，这张表会直接更新。某个版本新增了什么、跑过哪些专项测试，则留在对应的 Release Notes 中，不在长期文档里重复。

## 不能一起安装的模组

- 原 PolyMc 与 Reborn 使用相同领域的入口和注册逻辑，不能同时加载。
- PolyMc-Extra 也与 Reborn 不兼容。
- 客户端一般只需要匹配的 Minecraft 版本和服务器资源包，不需要安装服务器上的内容模组。

如果你正在搭建第一台服务器，可以从[十分钟快速开始](../getting-started/quick-start.md)继续。
