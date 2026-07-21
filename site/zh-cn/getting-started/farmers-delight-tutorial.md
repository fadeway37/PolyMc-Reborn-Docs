# Farmer’s Delight Refabricated 实战

> **适合：** 新手服主、服务器管理员

这篇教程会把一个真实内容模组加入测试服，并从安装到重连完整检查一个物品。Farmer’s Delight Refabricated 增加农业和烹饪内容，很适合用来理解“服务器真实物品”和“普通客户端看到的兼容外观”有什么区别。

产品锁定的测试基线把四个场景标记为 `FULL_FOR_TESTED_SCOPE`：服务器启动、普通客户端加入、食用 Tomato、断线重连。这个标签只表示这里明确列出的场景全部通过，**不表示** Farmer’s Delight 的所有方块、GUI、实体、配方、动画和客户端效果都兼容。本教程只验证 `farmersdelight:tomato`；当前基线没有一个可在这里声称端到端安全通过的 Farmer’s Delight 方块。

## 1. 准备可丢弃的测试服

不要从唯一的正式世界开始。先复制整服，并把第二份备份放在本次不会修改的位置。

使用以下精确组合：

| 组件 | 版本或要求 |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2`，可信项目产物 |
| Polymer | `0.16.5+26.1.2` bundled JAR |
| Farmer’s Delight Refabricated | `26.1-3.6.7+refabricated` |
| Farmer’s Delight Mod ID | `farmersdelight` |
| 被测物品 | `farmersdelight:tomato` |

这个 Farmer’s Delight 版本除 Minecraft 和 Loader 外，必需的模组依赖是 Fabric API。Recipe Viewer 和 JEI 集成属于可选项，不在本教程范围内。PolyMc Reborn 还需要 Polymer bundled JAR 提供的模块。

另外准备一个 Minecraft `26.1.2` 测试客户端，**不要**安装 Farmer’s Delight、PolyMc Reborn 或 Polymer。这样的干净客户端才能检查仅服务端安装时的显示路径；客户端也安装同款内容模组属于另一种场景。

## 2. 从项目来源下载并校验

PolyMc Reborn 只能从 [GitHub Releases 页面](https://github.com/fadeway37/PolyMc-Reborn/releases)或维护者明确提供的可信产物获取。核实本页时，`v0.4.0-rc.2+26.1.2` 仍是草稿，因此普通用户还看不到公开下载。如果你没有可信的产物访问方式，应停在这里，不要用转载站上的同名文件代替。

Farmer’s Delight Refabricated 从[官方 Modrinth 项目](https://modrinth.com/mod/farmers-delight-refabricated)下载。在版本列表选择支持 Minecraft `26.1.2` 的 Fabric 文件，版本必须是 `26.1-3.6.7+refabricated`。已核实的文件名为：

```text
FarmersDelight-26.1-3.6.7+refabricated.jar
```

产品锁定文件记录的 SHA-256 是：

```text
25adee6361b37f1e559373bf6aedc90fa62b2da8ab084e3dee53f037ffcac636
```

PowerShell 校验命令：

```powershell
(Get-FileHash .\FarmersDelight-26.1-3.6.7+refabricated.jar -Algorithm SHA256).Hash.ToLower()
```

Linux：

```bash
sha256sum FarmersDelight-26.1-3.6.7+refabricated.jar
```

十六进制结果必须完全一致。其他 JAR 应与各自可信发布来源给出的校验值比对；本页不会为草稿产物编造 Hash。转载站的文件名即使相同，也无法证明作者、Loader、游戏版本或文件完整性。

## 3. 只安装必要的服务端文件

停止服务器后，`mods/` 中与本教程有关的文件应是：

```text
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
├── polymc-reborn-0.4.0-rc.2+26.1.2.jar
└── FarmersDelight-26.1-3.6.7+refabricated.jar
```

前三个文件的发布前缀可能不同，但模组身份和版本不能变。Polymer 是服务端依赖。干净测试客户端的 `mods/` 不要放这四个 JAR。也不要把原 PolyMc 或 PolyMc-Extra 与 PolyMc Reborn 同时安装。

## 4. 启动并检查计划

启动服务器并等到 “Done”。进入世界前确认：

- Fabric 没有报告缺失或不兼容依赖；
- PolyMc Reborn 完成初始化并出现 `final plan locked`；
- 已加载模组列表中有 Farmer’s Delight；
- 相应服务写入后，`config/polymc-reborn/config.json` 和 `mappings-v1.json` 存在；
- 没有兼容计划、映射存储或资源包失败错误。

在控制台执行：

```text
pmcr about
pmcr config validate
pmcr mapping validate
pmcr report
pmcr why farmersdelight:tomato
```

命令应正常回应，报告应出现在 `config/polymc-reborn/reports/`。启动或验证失败时不要连接玩家，转到[服务器无法启动](../troubleshooting/server-wont-start.md)或[配置与映射问题](../troubleshooting/configuration-and-mappings.md)。

## 5. 连接干净客户端

用未安装 Farmer’s Delight 的 Minecraft `26.1.2` 客户端连接。这里检查的是普通客户端能否理解服务器发送的内容，不是项目内部的自动测试驱动器。

默认 `resource_pack_policy` 是 `REQUIRED`。资源包弹窗出现后选择接受并等待完成。如果管理员主动改成 `OPTIONAL`，拒绝后可能仍能进入，但名称、纹理和模型可能缺失。`DISABLED` 表示不发送生成的资源包，不能当作等价的视觉测试。`REQUIRED` 下拒绝或下载失败时，应终止预期连接路径，而不是让玩家留在不安全的半成品状态。

正常结果是玩家进入世界，没有 Registry Sync 或 Decoder 断线。失败时保留服务端和客户端两边日志，并看[客户端无法加入](../troubleshooting/client-cant-join.md)。

## 6. 获取并使用四个 Tomato

服务器控制台中把 `<player>` 替换为准确玩家名：

```text
give <player> farmersdelight:tomato 4
```

游戏内 OP 可以执行：

```text
/give @s farmersdelight:tomato 4
```

背包应该增加正好四个物品。普通客户端可能看到一个用作安全载体的原版物品，而不是自定义番茄外形。载体只负责客户端显示；服务器仍保存真实的 `farmersdelight:tomato`，并执行 Farmer’s Delight 的食物逻辑。资源包加载后，显示名称和相应展示文本应能帮助识别物品；不要只凭原版轮廓判断。外观朴素属于显示降级，拿不到真实物品或无法食用才是逻辑故障。

按顺序完成这个小范围基线：

1. 把 Tomato 放到快捷栏并选中。
2. 先让饥饿值下降到普通食物可以食用；满饥饿时本来就不能吃。
3. 使用一个 Tomato，确认数量减少一个，并观察服务器控制的饥饿行为。
4. 丢出一个 Tomato，再捡回来，确认身份和数量保留。
5. 正常断开，用同一个干净客户端重连；再次提示资源包时仍要接受。
6. 确认剩余 Tomato 还在，并能再次选中。

这组操作没有通过前，不要继续加入更多 Farmer’s Delight 内容。

## 7. 查看为什么选择这个外观

执行：

```text
/pmcr why farmersdelight:tomato
```

具体文字和数量取决于当前计划，不要拿虚构输出逐字比对。应查看构建实际报告的 Registry ID、最终状态、Provider 层级、客户端形式和决策说明。

- `NATIVE`：内容已经有受保护的 Polymer 支持。
- `EXPLICIT`：注册的 Adapter 或管理员规则明确选择了它。
- `PROFILE`：声明式兼容性 Profile 命中。
- `HEURISTIC`：受限制的自动规则识别出安全情况。
- `FALLBACK`：使用保守载体。只要身份和服务端逻辑正确，它不一定是故障。
- `UNSUPPORTED`：没有安全形式被接受。停止给普通客户端使用该对象，保存报告，寻找 Adapter 或 Profile，不要强开全局覆盖。
- `ERROR`：规划出错，需要排查。

Provider 层级说明哪一项来源胜出。原生 Polymer 默认优先受保护；只有狭窄规则与危险全局开关同时允许时，才可能替换。完整读法见[兼容性报告](../administration/compatibility-reports.md)和[状态与术语](../reference/statuses-and-terms.md)。

## 本教程不验证方块

当前锁定的 Farmer’s Delight 范围证明了 Tomato 交互，没有证明任何方块。因此本页不提供方块 ID，也不承诺方块兼容。想检查其他对象时，执行 `/pmcr why <registry-id>`、阅读报告，再按照[内容排障](../troubleshooting/content-doesnt-work.md)在可丢弃世界中实测。

## 常见失败

| 现象 | 最可能先怀疑什么 | 第一项检查 |
|---|---|---|
| 服务器启动时退出 | Java 错误或 JAR 不兼容 | 按表逐项核对，再看[启动排障](../troubleshooting/server-wont-start.md)。 |
| 提示缺少依赖 | Fabric API 或必需 Polymer 模块缺失 | 检查服务端 `mods/` 和错误点名的依赖。 |
| 干净客户端不能加入 | 版本、Registry 数据包或资源包强制策略 | 保留两边日志，看[连接排障](../troubleshooting/client-cant-join.md)。 |
| 资源包下载失败 | 地址不可达、旧缓存或 Hash 不一致 | 看[资源包排障](../troubleshooting/resource-pack-or-models.md)。 |
| Tomato 看起来像普通原版物品 | 正在使用保守载体 | 先查 `/pmcr why` 和资源包状态。 |
| Tomato 名称错误 | 资源包被拒绝、过期或加载失败 | 只清理客户端的服务器资源包缓存后重连。 |
| Tomato 无法食用 | 饥饿值已满或服务端行为故障 | 先降低饥饿值，重试一个，并查看服务端日志。 |
| 重连后物品变化或消失 | 持久化、映射或模组集合问题 | 停止测试并验证 `mappings-v1.json`。 |
| `/pmcr why` 显示 `UNSUPPORTED` | 不存在安全决定 | 不要强制覆盖；保存报告并寻求明确支持。 |
| 其他 Farmer’s Delight 内容失败 | 超出本教程测试范围 | 单独检查准确 ID，参见[内容排障](../troubleshooting/content-doesnt-work.md)。 |

## 安全移除或回滚

Farmer’s Delight 对象可能存在于世界或背包中时，不要从正式服直接删除它。停止测试，把世界、配置、`mods/` 和 `mappings-v1.json` 一起备份，并检查哪里用到了模组内容。删除模组可能删除 Registry 对象；原版载体从来没有把它们变成原版服务端物品。

先在副本演练移除。需要恢复时，世界、精确模组集合、配置和 Mapping Store 必须来自同一套备份。`pmcr mapping rollback <backup-id>` 只用于对应标识的映射备份；按流程重启后还要重新验证。不要把删除 Mapping Store 当作通用修复。

Tomato 检查通过后，记录精确版本和实际完成的四个场景。`FULL_FOR_TESTED_SCOPE` 只能描述这组场景，不能描述整个 Farmer’s Delight。
