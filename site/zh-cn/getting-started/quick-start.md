# 十分钟快速开始

如果你已经有一个能正常启动的 Fabric 服务器，跟着这页十分钟就能让 PolyMc Reborn 跑起来。如果还没搭过服务器，先看[从零安装](install-from-scratch.md)。

## 需要什么

你需要这些精确版本——别用"以上版本"代替：

| 组件 | 版本 |
|---|---|
| Java | 25 |
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2`（bundled JAR） |
| PolyMc Reborn | `0.9.0+26.1.2` |

!> 从[官方 0.9.0 发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2)获取 `polymc-reborn-0.9.0+26.1.2.jar`，不要使用转载站文件。

**动手前先备份：** 停止服务器，复制整个服务器目录。至少备份世界、`mods/` 和 `config/`。备份放在这次不会改动的位置。

## 安装和启动

1. 如果有原 PolyMc 或 PolyMc-Extra，先删掉。它们和 Reborn 不兼容。
2. 把 Fabric API、Polymer、PolyMc Reborn 的 JAR 放进服务器的 `mods/` 文件夹。
3. 启动服务器，等 "Done" 出现。
4. 在启动日志里找 PolyMc Reborn 的消息——关注 `pre-start plan registered` 和 `final plan locked`。
5. 检查 `config/polymc-reborn/config.json` 是否生成。默认资源包策略是 `REQUIRED`。
6. 在服务器控制台运行 `pmcr about`。应该能看到 PolyMc Reborn 的版本和运行状态。
7. 运行 `pmcr report`——兼容性报告会写入 `config/polymc-reborn/reports/`。
8. 运行 `pmcr pack build`。安全默认值是由管理员手动生成最终资源包；等待命令返回 SHA-256 和条目数。
9. 用一个干净的 Minecraft `26.1.2` 客户端（没装服务端模组）连接。接受资源包。

?> **提示：** 默认 `REQUIRED` 策略下，玩家*必须*接受资源包。如果拒绝或下载失败，就进不了服务器。

## 这次成功说明了什么

服务器加载了、兼容计划锁定了、原版客户端连上了、资源包发送了。这是个好的开始——但不意味着每个模组的每种内容都兼容。

挑一个具体物品做测试：

```
/pmcr why farmersdelight:tomato
```

这条命令会告诉你 PolyMc Reborn 选择如何展示这个物品。`farmersdelight:tomato` 是 Minecraft 的 Registry ID——内容的唯一名称。用这个来逐项验证，别一次性全开放给玩家。

## 下一步

| 如果... | 那么... |
|---|---|
| 服务器没启动 | [服务器无法启动](../troubleshooting/server-wont-start.md) |
| 客户端被断开 | [客户端无法加入](../troubleshooting/client-cant-join.md) |
| 一切正常 | [第一次启动详细检查](first-start.md) 或 [Farmer's Delight 实战](farmers-delight-tutorial.md) |
