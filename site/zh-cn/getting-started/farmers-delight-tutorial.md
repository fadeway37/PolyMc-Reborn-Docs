# Farmer's Delight Refabricated 实战

这篇教程选择 Farmer's Delight Refabricated 作为一个完整例子，带你走一遍安装、生成资源包和实际试玩的过程。这套检查方法并不只适用于这一个模组：想尝试其他内容模组时，也可以在测试服务器上安装对应模组，用没有安装该内容模组的客户端加入，再逐项验证服务器真正会用到的玩法。只需要把下面的文件名、Registry ID 和测试项目换成相应内容即可。

接下来会把 Farmer's Delight Refabricated 装到服务器上，再用一个没有安装这些服务端模组的 Minecraft 客户端加入。走完以后，你会知道资源包有没有正常发送、番茄能不能使用，以及该从哪里继续检查其他内容。

先说清楚目前的边界：常见物品、作物、切菜板、橱柜、烹饪锅、宴席、
画布告示牌和一部分视觉反馈已经有可用的服务端展示，但整体体验还不能看作与
客户端直接安装 Farmer's Delight 几乎完全相同。部分方块碰撞、效果图标、
特殊界面、粒子运动和较少见的交互仍可能被简化，或者还没有覆盖。最可靠的判断
方法仍然是在自己的模组组合中试玩实际会用到的内容。

## 准备一个测试服务器

先复制一份服务器，不要直接拿正在运营的世界做第一次尝试。下面这组版本可以复现本教程：

| 组件 | 版本 |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2`（bundled JAR） |
| PolyMc Reborn | `0.9.1+26.1.2` |
| Farmer's Delight Refabricated | `26.1-3.6.7+refabricated` |

从 [PolyMc Reborn 最新发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/latest)下载 `polymc-reborn-0.9.1+26.1.2.jar`。Farmer's Delight Refabricated 从它的 [Modrinth 页面](https://modrinth.com/mod/farmers-delight-refabricated)下载，选择 Fabric 文件 `FarmersDelight-26.1-3.6.7+refabricated.jar`。

如果你想确认下载的 Farmer's Delight 文件与本教程使用的是同一份，它的 SHA-256 是：

```
25adee6361b37f1e559373bf6aedc90fa62b2da8ab084e3dee53f037ffcac636
```

PowerShell 可以这样检查：

```powershell
(Get-FileHash .\FarmersDelight-26.1-3.6.7+refabricated.jar -Algorithm SHA256).Hash.ToLower()
```

Linux 使用：

```bash
sha256sum FarmersDelight-26.1-3.6.7+refabricated.jar
```

## 安装服务端模组

停止服务器，把文件放进 `mods/`：

```
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
├── polymc-reborn-0.9.1+26.1.2.jar
└── FarmersDelight-26.1-3.6.7+refabricated.jar
```

用来加入服务器的客户端只需要匹配的 Minecraft `26.1.2`，不需要 Farmer's Delight、Polymer 或 PolyMc Reborn。原 PolyMc 和 PolyMc-Extra 与 Reborn 冲突，也不要放进服务器。

## 启动服务器并生成资源包

启动服务器，等到控制台出现 `Done`。然后依次运行：

```
pmcr about
pmcr config validate
pmcr mapping validate
pmcr report
pmcr pack build
pmcr why farmersdelight:tomato
```

正常情况下，配置与映射检查会通过，资源包命令会返回文件摘要和条目数，最后一条命令会解释番茄将以什么形式显示给客户端。

如果命令报错，先不要让玩家加入。启动问题可以看[服务器无法启动](../troubleshooting/server-wont-start.md)，配置或映射问题可以看[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。

## 用客户端加入

使用前面准备的 Minecraft 客户端连接服务器，并接受服务器资源包。默认配置把资源包设为必需；拒绝或下载失败时，服务器会中止连接，因为没有资源包时很多物品只会显示成难以区分的原版替身。

能进入世界后，先别急着把所有 Farmer's Delight 内容都发给玩家。我们从一个番茄开始。

## 检查番茄

在控制台把 `<player>` 换成玩家名：

```
give <player> farmersdelight:tomato 4
```

也可以在游戏里运行：

```
/give @s farmersdelight:tomato 4
```

番茄可能使用某个原版物品作为外形，不过服务器里保存的仍是真正的 `farmersdelight:tomato`。依次试一下：

1. 把番茄在背包和快捷栏之间移动。
2. 饥饿时吃掉一个，确认数量和饱食度正常变化。
3. 丢出一个再捡回来。
4. 退出服务器并重新加入，确认剩余番茄仍在并且还能使用。

这四步都正常，说明番茄这条路径可以继续使用。外形不够还原时，先确认资源包已经加载，再查看 `/pmcr why farmersdelight:tomato` 的说明。

## 再试几个常用玩法

番茄只是最小检查。准备正式使用 Farmer's Delight 时，建议按服务器实际玩法再试：

- 种植、催熟和收获作物；
- 放置切菜板，使用刀具加工并检查耐久；
- 打开橱柜并移动物品；
- 给烹饪锅放入材料和容器，观察进度并取出结果；
- 把物品放入篮子或煎锅，确认看到的物品会跟随服务器里真正保存的内容变化；
- 放置宴席，逐份取餐，再检查空容器；
- 在画布告示牌的正反面写字，确认重连后文字仍会更新；文字内容应保留，
  复杂格式和点击动作可能会简化；
- 触发蒸汽、闪光等反馈，确认粒子能显示自己的图案而不是缺失贴图方块；
  自定义运动方式仍可能与安装客户端模组时不同；
- 如果会使用可投掷食物，请分别检查它的物品外观、飞行、命中和最终结果；
- 断开并重新加入，确认方块状态、背包内容和资源包都保持正常。

这些是常见路线，不是完整兼容清单。如果自动化机器、特殊配方、实体或某个方块状态对你的服务器很重要，请把它单独加入测试。

## 看懂 `/pmcr why`

命令输出里的状态是给单个内容看的，不是对整个模组打分：

| 看到的状态 | 可以怎么理解 |
|---|---|
| `NATIVE` | 模组已经提供自己的 Polymer 展示方式。 |
| `EXPLICIT` / `PROFILE` / `HEURISTIC` | Reborn 找到了明确规则、配置规则或自动识别方案。 |
| `FALLBACK` | 使用较简单的原版外形；只要实际行为正常，就不一定是问题。 |
| `UNSUPPORTED` | 暂时没有可靠的客户端形式，先不要把这项内容交给玩家使用。 |
| `ERROR` | 规划过程出错，需要先查看日志和报告。 |

## 常见问题

| 现象 | 先检查什么 |
|---|---|
| 服务器启动失败 | Java、Minecraft 和四个 JAR 的版本是否与上表一致 |
| 客户端进不去 | 客户端 Minecraft 版本、资源包提示、服务器和客户端的第一条错误 |
| 番茄显示成普通物品 | 资源包是否加载，以及 `/pmcr why` 是否说明使用了简化外形 |
| 番茄不能吃 | 玩家是否已经满饱食度；服务器日志是否记录了使用错误 |
| 重连后内容消失 | 立即停止测试，检查世界保存和 `mappings-v1.json` |
| 其他 Farmer's Delight 内容异常 | 对具体 Registry ID 运行 `/pmcr why`，再看[内容排查](../troubleshooting/content-doesnt-work.md) |

## 移除或回滚

客户端看到的原版外形只是展示层，世界里保存的仍是 Farmer's Delight 内容。因此，不要直接从正在使用这些物品的生产世界里移除模组。

比较稳妥的做法是停止服务器，同时备份世界、`mods/`、配置和 `mappings-v1.json`，然后在副本中预演移除。如果需要恢复映射，可以使用：

```
pmcr mapping rollback <backup-id>
```

世界、模组和配置也要来自同一份备份。只恢复映射并不能找回已经被移除的模组内容。

## 接下来

如果这次测试顺利，可以把服务器真正会用到的 Farmer's Delight 玩法列出来，逐项记录“正常”“外观简化”或“暂不可用”。这比用一个数字或一句“完整支持”更能反映玩家实际会遇到什么。
