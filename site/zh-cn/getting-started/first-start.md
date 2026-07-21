# 第一次启动

> **适合：** 新手服主、服务器管理员

第一次启动时，PolyMc Reborn 会读取配置，询问已安装的兼容扩展能处理什么，为客户端选择显示形式，随后把本次运行的选择锁定下来。这个结果叫“映射计划”。命令可以查看它，但不能在玩家在线时悄悄改写。

## 按顺序看启动过程

1. 启动服务器，等到 “Done” 后再连接。
2. 找到 PolyMc Reborn 初始化日志。当前源码即使构建元数据为 `0.4.0-rc.2+26.1.2`，这里仍显示 `0.4.0-rc.1+26.1.2`。这是已知文字不一致，不能用它判断产物来源；应另外核对。
3. 查找包含 `pre-start plan registered` 和 `final plan locked` 的消息。数量取决于已安装模组。
4. 最终计划锁定前出现错误时，把这次启动视为失败。

运行后会建立 `config/polymc-reborn/`。`config.json` 是主配置，`compat.d/` 放声明式 Profile，`mappings-v1.json` 保存持久映射，`reports/` 放报告，`support/` 放脱敏支持包，`backups/mappings/` 放映射备份。有些目录会在第一次使用时才出现。不要为刷新外观而删除 `mappings-v1.json`。

## 执行第一组检查

控制台命令不写斜杠：

```text
pmcr about
pmcr config validate
pmcr diagnostics status
pmcr mapping status
pmcr report
```

游戏内管理员在前面加 `/`。正常结果是 `about` 能回应、配置验证成功、诊断和映射状态可读，`reports/` 下写出 JSON 与 Markdown 报告。这些检查不会修改已锁定计划。

## 连接普通客户端

使用未安装服务端内容模组的 Minecraft `26.1.2` 客户端，并接受生成的资源包。默认 `REQUIRED` 策略下，拒绝或下载失败会阻止预期显示链路；`OPTIONAL` 下玩家可能仍能进入，但会看到普通载体、缺少名称或模型。

选择一个已安装内容的 ID，执行：

```text
/pmcr why namespace:path
```

Registry ID 是 Minecraft 给内容使用的唯一名称。命令会解释为什么得到原生、明确适配、Profile、启发式、回退、不支持或错误结果。回退可能是有意采用的安全普通外观；不支持表示系统拒绝猜测。

修改策略前看[资源包](../administration/resource-packs.md)，处理存储前看[映射与恢复](../administration/mappings-and-recovery.md)，也可以继续做[Farmer’s Delight 实战](farmers-delight-tutorial.md)。
