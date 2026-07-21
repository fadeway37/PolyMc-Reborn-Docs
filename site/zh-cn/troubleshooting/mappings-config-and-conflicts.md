# 映射、配置与冲突

> Language: [English](/en/troubleshooting/mappings-config-and-conflicts.md)

## 症状

Mapping Store 损坏/超过 32 MiB、容量不足、`REASSIGNED`/`CAPACITY_RISK`、Schema 错误、Profile 不生效、原生 Polymer 被保护、PolyMc 或 PolyMc-Extra 冲突、删除再加入模组后载体异常。

## 检查

运行 `/pmcr config validate`、`/pmcr mappings status`、`/pmcr mappings validate`、`/pmcr mappings diff`、`/pmcr mappings dry-run`。保存 `mappings-v1.json` 和 `reports/mapping-diff-latest.*`。Profile 检查所有必填字段、未知字段、`target_mod`/`target_version`、optional dependencies、priority、严格 match/action 值和文件名顺序。

原生 Polymer 优先是设计行为。覆盖要求匹配规则的 `override_native_polymer=true` 与主配置 `override_native_polymer=true` 两道门；缺一时 native 胜出并报告警告。`creative_reverse_mapping_enabled=true` 应阻止启动，`packet_fallback_enabled=true` 不会激活转换。

## 安全修复

先用 `/pmcr mappings backup` 创建校验备份。修复 JSON/Profile，移除冲突实现，恢复完整匹配备份，或用 `/pmcr mappings rollback <backup-id>` 暂存回滚并重启。重新加入模组时保留 dormant 记录，不要回收载体。

> **不要：** 删除/格式化 Mapping Store、手改 carrier、忽略 checksum、只保留一半 pending、宽泛覆盖 native、让 Profile 执行脚本或加载 Java 类。

Issue 信息：配置 JSON path 错误、Profile 文件及来源、Mapping Schema/算法/hash/条目、diff、备份 ID、精确模组变更顺序、冲突 JAR 列表和 `/pmcr why <registry-id>`。
