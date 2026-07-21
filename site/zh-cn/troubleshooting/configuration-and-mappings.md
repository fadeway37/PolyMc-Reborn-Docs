# 配置与映射问题

改 JSON 或恢复映射之前先停服。始终保留失败的文件——损坏从来不是静默覆盖的理由。

## 配置 schema 错误

服务器能稳定运行时先跑 `/pmcr config validate`。常见失败：
- 未知键或字段名拼错
- 值类型不对（该是数字的写了字符串）
- 无效 enum 值
- 不安全组合

对照[配置参考](../reference/configuration.md)。别把整个旧配置粘贴覆盖新 schema——改具体字段。

## 配置文件不生效

如果 `compat.d/` 下的兼容性配置文件没起作用：

1. 文件必须是符合 profile schema 的有效 JSON
2. 检查目标 mod ID 和 registry ID 完全匹配
3. 验证，然后重启——计划冻结之后加载的配置文件无法影响运行中的计划

?> 配置文件是声明式 JSON，选择已知表示形式。它们不能执行脚本。把文件拷贝到运行中的服务器不会改写已冻结的计划。

## 原生 Polymer 保护没被覆盖

模组自带的原生 Polymer 行为默认胜出。这是刻意设计的——我们在保护它。`override_native_polymer: true` 只是一个全局开关。你还需要一个窄的授权规则。如果某条规则没覆盖原生内容，那是保护系统在正常工作。

## 容量和回滚

如果载体或方块状态容量耗尽：

1. 停止添加映射。
2. 用 `/pmcr mapping diff` 和 `dry-run` 找出消耗点在哪儿。
3. 别开启 packet fallback、creative reverse mapping 或 native override 来"创造"容量。它们不能。

处理坏的变更：

1. 停止玩家活动。
2. 选一个已知的备份 ID。
3. 运行 `/pmcr mapping rollback <backup-id>`。
4. 按重启指示操作。
5. 验证并测试。

!> 世界、模组组和映射必须来自同一个备份。混用可能丢失内容。如果没有有效备份，保留好原始文件然后[求助](ask-for-help.md)。
