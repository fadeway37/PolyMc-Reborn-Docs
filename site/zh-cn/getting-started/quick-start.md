# 十分钟快速开始

> **适合：** 已经在运行 Fabric 服务端的服务器管理员

这条路线用于完成 PolyMc Reborn 的第一次可验证启动，前提是你的 Fabric 服务器原本就能正常启动。如果还不熟悉 Fabric Loader 或 `mods/` 目录，请改看[从零安装](install-from-scratch.md)。

## 动手前准备

需要 Java 25、Minecraft `26.1.2`、Fabric Loader `0.19.3`、Fabric API `0.155.2+26.1.2`、Polymer `0.16.5+26.1.2` 和 PolyMc Reborn `0.4.0-rc.2+26.1.2`。这些是产品锁定的精确版本，不表示“这个版本或更高版本”。当前 PolyMc Reborn Release 仍是草稿，所以要确认 JAR 来自可信的项目构建产物，不要使用转载站的同名文件。

先停止服务器，再复制整个服务器目录；至少也要备份世界、`mods/` 和 `config/`。备份应放在这次不会修改的位置。

## 安装和启动

1. 如果装有原 PolyMc 或 PolyMc-Extra，先移除。它们不能与 PolyMc Reborn 同时运行。
2. 把 Fabric API、Polymer 和 PolyMc Reborn 的 JAR 放进服务端 `mods/`。普通测试客户端的 `mods/` 不要放这些服务端 JAR。
3. 按平时方式启动服务器，等待常见的 “Done” 日志。向前查看 PolyMc Reborn 的初始化信息，以及包含 `pre-start plan registered` 和 `final plan locked` 的消息。
4. 确认已经生成 `config/polymc-reborn/config.json`。默认资源包策略是 `REQUIRED`。
5. 在服务器控制台执行 `pmcr about`；游戏里的管理员可以执行 `/pmcr about`。正常结果会说明 PolyMc Reborn 及其当前运行状态。
6. 执行 `pmcr report`。当前兼容性报告应写入 `config/polymc-reborn/reports/`；这条命令不会更改映射或玩法。
7. 用 Minecraft `26.1.2` 客户端连接，不要给它安装服务端内容模组。接受资源包。默认 `REQUIRED` 策略下，拒绝或下载失败会使这条兼容显示路径无法完成。

## 这次成功说明了什么

它说明服务器已加载、兼容计划已锁定、配置已生成、普通客户端能连接并取得资源包。它不表示所有模组的每一种内容都兼容。正式开放前，应挑选实际要用的 Registry ID，逐个执行 `/pmcr why <registry-id>`。Registry ID 是 Minecraft 给内容使用的唯一名称，例如 `farmersdelight:tomato`。

服务器没启动时看[服务器无法启动](../troubleshooting/server-wont-start.md)，玩家被断开时看[客户端无法加入](../troubleshooting/client-cant-join.md)。下一步可继续阅读[第一次启动](first-start.md)做完整检查，或使用[Farmer’s Delight 实战](farmers-delight-tutorial.md)验证真实物品。
