# 十分钟快速开始

如果你已经有一个能正常启动的 Fabric 服务器，跟着这页十分钟就能让 PolyMc Reborn 跑起来。如果还没搭过服务器，先看[从零安装](install-from-scratch.md)。

## 需要什么

PolyMc Reborn 目前按下面这组精确版本构建：

| 组件 | 版本 |
|---|---|
| Java | 25 |
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2`（bundled JAR） |
| PolyMc Reborn | `0.9.1+26.1.2` |

从 [GitHub 最新发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/latest)获取 `polymc-reborn-0.9.1+26.1.2.jar`。

开始前，最好先停止服务器并复制整个目录。至少保留世界、`mods/` 和 `config/`，这样遇到版本或映射问题时可以轻松回到原状。

## 安装和启动

1. 如果服务器里有原 PolyMc 或 PolyMc-Extra，请先移出；它们和 Reborn 不兼容。
2. 把 Fabric API、Polymer、PolyMc Reborn 的 JAR 放进服务器的 `mods/` 文件夹。
3. 启动服务器，等 "Done" 出现。
4. 在启动日志里找 PolyMc Reborn 的消息——关注 `pre-start plan registered` 和 `final plan locked`。
5. 检查 `config/polymc-reborn/config.json` 是否生成。默认资源包策略是 `REQUIRED`。如果客户端不在服务器这台电脑上，先按[资源包](../administration/resource-packs.md)页面设置可访问的下载地址，然后重启。
6. 在服务器控制台运行 `pmcr about`。应该能看到 PolyMc Reborn 的版本和运行状态。
7. 运行 `pmcr report`——兼容性报告会写入 `config/polymc-reborn/reports/`。
8. 运行 `pmcr pack build`。默认由管理员手动生成最终资源包；命令完成后会显示内容 UUID、两种哈希和下载地址。
9. 用 Minecraft `26.1.2` 客户端连接，不需要安装服务器里的内容模组。按提示接受资源包。

?> 默认的 `REQUIRED` 策略会在资源包被拒绝或下载失败时中止连接，避免玩家看到一堆无法区分的原版替身。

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
