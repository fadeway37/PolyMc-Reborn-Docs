# 配置与映射问题

修改 JSON 或恢复映射前先停止服务器，并保留出错的原文件。这样既能对比问题，也不会覆盖仍可恢复的状态。

## 配置 schema 错误

服务器能稳定运行时先跑 `/pmcr config validate`。常见失败：
- 未知键或字段名拼错
- 值类型不对（该是数字的写了字符串）
- 无效 enum 值
- 不安全组合

对照[配置参考](../reference/configuration.md)，只修正报错的字段。整份复制旧配置往往会把已经删除的字段一起带回来。

## 配置文件不生效

如果 `compat.d/` 下的兼容性配置文件没起作用：

1. 确认文件是符合 profile schema 的有效 JSON
2. 检查目标 mod ID 和 registry ID 完全匹配
3. 验证，然后重启——计划冻结之后加载的配置文件无法影响运行中的计划

兼容配置是普通 JSON，只能选择已有的展示方式，不能运行脚本。文件会在下次启动时读取。

## 原生 Polymer 保护没被覆盖

模组自带的 Polymer 展示默认优先，因为它通常最了解自己的内容。`override_native_polymer: true` 只是允许覆盖的总开关，还需要一条明确的窄规则；普通配置没有覆盖它是正常现象。

## 容量和回滚

如果载体或方块状态容量耗尽：

1. 停止添加映射。
2. 用 `/pmcr mapping diff` 和 `dry-run` 找出消耗点在哪儿。
3. packet fallback、creative reverse mapping 和 native override 都不会增加可用容量。

处理坏的变更：

1. 停止玩家活动。
2. 选一个已知的备份 ID。
3. 运行 `/pmcr mapping rollback <backup-id>`。
4. 按重启指示操作。
5. 验证并测试。

恢复时让世界、模组和映射来自同一份备份。没有有效备份时，先保留原始文件再[求助](ask-for-help.md)，不要继续覆盖。
