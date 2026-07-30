# 第一次启动

PolyMc Reborn 第一次启动时，会按顺序做几件事：读取你的配置，问每个已安装的适配器它能支持什么，挑选每种内容的客户端展示形式，然后冻结这些选择。冻结后的结果就是**映射计划（mapping plan）**。命令可以查看它，但在线期间任何东西都不能偷偷修改它。

## 阅读启动日志

1. 启动服务器，等 "Done" 出现。
2. 找到 `PolyMc Reborn 0.9.1+26.1.2 initializing for Minecraft 26.1.2`。这里应该与[版本要求](../reference/requirements-and-versions.md)中的版本一致。
3. 找 `pre-start plan registered` 和 `final plan locked` 消息。数量取决于你装的模组。
4. 如果在 `final plan locked` *之前*看到错误，启动失败。

## 生成了什么

首次运行后，`config/polymc-reborn/` 目录下会有这些关键文件：

| 路径 | 是什么 |
|---|---|
| `config.json` | 主配置 |
| `compat.d/` | 声明式兼容性配置文件 |
| `mappings-v1.json` | 持久映射记录 |
| `reports/` | 兼容性报告 |
| `support/` | 脱敏后的支持包 |
| `backups/mappings/` | 映射备份 |

有些只在使用时才出现。

`mappings-v1.json` 不是缓存，而是服务器状态的一部分。为了“刷新”外观而删除它，可能改变已有物品的显示方式，甚至让保存的世界与映射失去对应关系；请把它和世界一起备份。

## 运行首次检查

服务器控制台（不加斜杠）或游戏内管理员（加 `/`）：

```
pmcr about
pmcr config validate
pmcr diagnostics status
pmcr mapping status
pmcr report
pmcr pack build
```

正常结果：`about` 返回版本信息、配置验证通过、诊断和映射状态可读、报告出现在 `reports/` 下，资源包构建返回内容 UUID、SHA-1、SHA-256 和下载地址。

## 连接客户端

用 Minecraft `26.1.2` 客户端连接并接受资源包。客户端不需要安装服务器上的内容模组。如果玩家不在服务器这台电脑上，先确认 `resource_pack_host.public_base_url` 从玩家网络可以访问。

?> 默认 `REQUIRED` 策略下，拒绝资源包就进不了。`OPTIONAL` 下玩家能进，但物品可能显示为无名字无模型的原始替身。

连接后，测试一个具体内容：

```
/pmcr why farmersdelight:tomato
```

输出会解释为什么选择了 native、explicit、profile、heuristic、fallback、unsupported 或 error 的结果。fallback 可能没问题——它只是有意识地用了保守的原版替身，服务端身份和行为都正常。unsupported 意味着 PolyMc Reborn 拒绝猜测。

## 接下来

| 如果你想... | 看... |
|---|---|
| 了解资源包策略 | [资源包](../administration/resource-packs.md) |
| 管理映射存储 | [映射和恢复](../administration/mappings-and-recovery.md) |
| 测试真实内容模组 | [Farmer's Delight 实战教程](farmers-delight-tutorial.md) |
