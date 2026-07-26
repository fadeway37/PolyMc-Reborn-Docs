# Farmer's Delight Refabricated 实战教程

这是一个操作型教程。我们把 Farmer's Delight Refabricated（农业与烹饪模组）装到测试服上，手动检查 Tomato，并说明 0.9 正式版更广的验证证据。服务器保留真实模组对象和机制，普通客户端接收安全的原版形式与生成的资源包。

**你会手动测试：** 服务器启动、普通客户端加入、接受资源包、使用 Tomato 和重连。0.9 正式版门禁还另外覆盖切菜、作物、橱柜、实时烹饪锅、加热炉灶、四份宴席、Nourishment、碗返还和已加载配方展示审计。

?> **范围很重要：** 锁定的 `26.1-3.6.7+refabricated` 基准把 671 个条目中的 551 个归为 `SUPPORTED`、120 个归为 `DEGRADED`；这不等于 Farmer's Delight 完全等价。17 个玩法组中有 11 个仍是部分覆盖，3 个仍未测试。

## 开始之前

在**副本**上操作，别用生产服。备份文件放在这次不会改动的位置。

### 你需要的确切版本

| 组件 | 版本 |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2`（bundled JAR） |
| PolyMc Reborn | `0.9.0+26.1.2` |
| Farmer's Delight Refabricated | `26.1-3.6.7+refabricated` |

还需要一个干净的 Minecraft `26.1.2` 测试客户端——**不装** Farmer's Delight、PolyMc Reborn、Polymer。我们测的就是纯服务端的路径。

## 第一步：下载模组

从[官方 0.9.0 发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2)下载 `polymc-reborn-0.9.0+26.1.2.jar`。不要用镜像站上的同名文件替代。

Farmer's Delight Refabricated 从 [Modrinth 页面](https://modrinth.com/mod/farmers-delight-refabricated)下载。选 Fabric 文件，Minecraft `26.1.2`，版本 `26.1-3.6.7+refabricated`。验证过的文件名为：

```
FarmersDelight-26.1-3.6.7+refabricated.jar
```

验证 SHA-256 哈希（我们锁定的值）：

```
25adee6361b37f1e559373bf6aedc90fa62b2da8ab084e3dee53f037ffcac636
```

**PowerShell：**
```powershell
(Get-FileHash .\FarmersDelight-26.1-3.6.7+refabricated.jar -Algorithm SHA256).Hash.ToLower()
```

**Linux：**
```bash
sha256sum FarmersDelight-26.1-3.6.7+refabricated.jar
```

哈希必须完全匹配。同名文件不保证来源、Loader、或完整性——别用转载站。

## 第二步：配置服务器

服务器停止后，你的 `mods/` 文件夹应该是这样：

```
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
├── polymc-reborn-0.9.0+26.1.2.jar
└── FarmersDelight-26.1-3.6.7+refabricated.jar
```

?> 别把这些 JAR 放到干净测试客户端的 `mods/` 里。也别装原 PolyMc 或 PolyMc-Extra。

## 第三步：启动并检查计划

启动服务器。在任何人连接之前，先确认：

- Fabric 启动无依赖缺失错误
- PolyMc Reborn 初始化并输出 `final plan locked`
- Farmer's Delight 出现在已加载模组列表中
- `config/polymc-reborn/config.json` 和 `mappings-v1.json` 都生成
- 没有计划、映射存储或资源包失败的错误

然后在控制台运行：

```
pmcr about
pmcr config validate
pmcr mapping validate
pmcr report
pmcr pack build
pmcr why farmersdelight:tomato
```

如果有任何失败，停在这里。别连客户端。去看[服务器无法启动](../troubleshooting/server-wont-start.md)或[配置问题](../troubleshooting/configuration-and-mappings.md)。

## 第四步：连接干净客户端

用你的 Minecraft `26.1.2` 客户端——那个没装 Farmer's Delight 的——加入。

!> 默认 `REQUIRED` 资源包策略意味着：**接受资源包，否则连不进。** 如果玩家拒绝或下载失败，连接就会断开。如果是 `OPTIONAL`，玩家可能进得去，但物品可能是光秃秃的替身。

连接成功就是玩家进入了世界，没有被 registry-sync 或 decoder 相关错误踢出。如果没有，看[客户端无法加入](../troubleshooting/client-cant-join.md)。

## 第五步：测试 Tomato——完整基线

控制台（把 `<player>` 换你的名字）：

```
give <player> farmersdelight:tomato 4
```

或者在游戏里：

```
/give @s farmersdelight:tomato 4
```

你应该看到背包里多了 4 个物品。它们可能看起来像普通原版物品（这就是"载体"——一个故意的替身）。但服务器上存的还是真正的 `farmersdelight:tomato`，走的是 Farmer's Delight 的食物行为。

现在跑完整测试序列：

1. 把 Tomato 放到快捷栏。
2. 让自己饥饿（满饱食度不能吃东西）。
3. 吃掉一个 Tomato。数量减 1，饥饿值变化。✔
4. 丢一个 Tomato 再捡起来。还是同一个物品，一样的数量。✔
5. 正常断开，重连同一个干净客户端，再次接受资源包。
6. 剩下的 Tomato 还在，还能用。✔

这些全通过之前，别去测试 Farmer's Delight 的其他内容。

## 0.9 正式版门禁还证明了什么

自动化的普通客户端场景还通过了这些真实、服务端权威的交互：

- 放置、装载、观察和使用切菜板，验证刀具耐久并完成清理；
- 种植 Tomato、使用骨粉生长并收获；
- 打开橱柜；在烹饪锅中观察实时进度，完成 Tomato Sauce，放入碗并用 Shift-click 取出结果；
- 点燃的炉灶为烹饪锅加热；
- Roast Chicken 宴席的四个取餐状态、空托盘清理、Nourishment 图标/计时投影和碗返还；
- 资源包哈希稳定和断线重连；
- 310 个已加载 Farmer's Delight 配方中有 308 个安全的只读浏览展示，其中 107 个切菜配方由通用路径合成。

生产代码中没有 Farmer's Delight 专用分支。这些检查仍未覆盖每一种食物、自动化路径、游戏模式、并发菜单、重启/移除转换或与模组客户端逐像素一致的视觉。特别是，98 个方块仍使用测量近似，而不是完全相同的原版碰撞/轮廓契约。

## 第六步：理解映射结果

运行：

```
/pmcr why farmersdelight:tomato
```

输出告诉你用了什么策略。各状态的含义：

| 状态 | 含义 |
|---|---|
| `NATIVE` | Farmer's Delight 自己提供了 Polymer 行为——默认受保护 |
| `EXPLICIT` | 一个注册的适配器或管理员规则选定了此形式 |
| `PROFILE` | 一个声明式兼容配置文件匹配到了 |
| `HEURISTIC` | 自动规则识别到一个安全的模式 |
| `FALLBACK` | 用了保守的原版载体。只要身份和行为正确，这完全没问题 |
| `UNSUPPORTED` | 没有安全形式——别强推这个物品给原版客户端 |
| `ERROR` | 计划失败。调查清楚再让人连接 |

provider tier 告诉你哪个来源胜出。原生 Polymer 通常胜出，除非你故意覆盖它。

## 常见失败

| 症状 | 最可能的原因 | 检查什么 |
|---|---|---|
| 服务器启动就崩 | Java 版本不对或 JAR 不兼容 | 逐一核对版本表，然后看[启动问题](../troubleshooting/server-wont-start.md) |
| 提示缺少依赖 | Fabric API 或 Polymer 模块缺失 | 对照第二步的 `mods/` 清单 |
| 干净客户端连不上 | 版本不匹配或 registry 包问题 | 保留两份日志，看[客户端连接](../troubleshooting/client-cant-join.md) |
| 资源包下载失败 | 网络问题、缓存过期、哈希不匹配 | 看[资源包问题](../troubleshooting/resource-pack-or-models.md) |
| Tomato 看起来像普通原版物品 | 用了保守载体——这是正常的 | 先查 `/pmcr why` 和资源包状态，再下结论 |
| Tomato 名字不对 | 资源包被拒绝、缓存过期或没加载 | 清掉客户端的服务器资源包缓存，重连 |
| 吃不了 Tomato | 饱食度满格或服务端行为失败 | 先饿一下，再试，看服务器日志 |
| 重连后物品消失 | 持久化或映射问题 | 停止测试，验证 `mappings-v1.json` |
| `/pmcr why` 显示 `UNSUPPORTED` | 没有安全决策 | 别强推。保存报告，找适配器 |
| 其他 Farmer's Delight 内容不行 | 那不在已测试范围内 | 单独测那个 ID。看[内容故障排查](../troubleshooting/content-doesnt-work.md) |

## 删除或回滚

!> 别在生产服上直接删 Farmer's Delight——如果世界或背包里还有它的物品的话。移除模组就移除了注册表条目。原版载体只是显示层的替身，它从不会把真正的模组物品转成原版物品。

安全删除方法：
1. 停止测试服。
2. 同时备份世界、配置、`mods/` 和 `mappings-v1.json`。
3. 检查世界里哪些地方用到了 Farmer's Delight 的内容。
4. 先在副本上预演。

回滚：从**同一个配套备份**中恢复世界、模组、配置和 Mapping Store。仅恢复映射用：

```
pmcr mapping rollback <backup-id>
```

然后重启、验证、重测。

## 总结

你的手动基线通过后，写下：
- 你用的确切版本
- 你亲自测试的场景
- 是否通过

只有在*实际测过的场景*上才能说 `FULL_FOR_TESTED_SCOPE`——不能说成“整个 Farmer's Delight”。正式版基准的 551/120 分类是更广的证据，但仍明确保留每个降级和未测试边界。
