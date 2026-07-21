# 配置与映射问题

> **适合：** 服务器管理员

修改 JSON 或恢复映射前先停服，并保留失败文件。损坏不等于可以悄悄拿空状态覆盖。

## 配置 Schema 错误

服务器能安全保持运行时执行 `/pmcr config validate`。未知键、错误类型、无效枚举和不安全组合都会失败。按[配置参考](../reference/configuration.md)比对准确字段，不要把旧版整份配置盖到当前 Schema 上。

## Profile 不生效

文件应放在 `config/polymc-reborn/compat.d/`，并符合兼容性 Profile Schema。Profile 是声明式 JSON，只能选择已知显示形式，不能运行脚本。检查目标 Mod ID 和 Registry ID，验证后重启。Provider 与 Profile 必须在计划冻结前注册，因此运行中复制文件不会改写计划。

## 原生 Polymer 保护

模组自带 Polymer 行为默认胜出。`override_native_polymer=true` 只是危险全局门控，还需要狭窄规则明确授权替换。规则没能覆盖原生内容，通常表示保护正常工作，不是优先级坏了。

## 容量与回滚

载体或方块状态容量耗尽时，应停止增加映射，用 `/pmcr mapping diff` 和 `dry-run` 找出变化。不要靠 Packet Fallback、Creative Reverse Mapping 或全局原生覆盖制造不存在的容量。

变更错误时，停止玩家活动，选择已知备份，执行 `/pmcr mapping rollback <backup-id>`，按流程重启，再验证和实测。世界、模组集合和映射必须属于同一套。如果没有有效备份，保留原文件并[求助](ask-for-help.md)。
