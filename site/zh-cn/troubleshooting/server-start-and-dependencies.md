# 服务器启动与依赖

> Language: [English](/en/troubleshooting/server-start-and-dependencies.md)

## 症状

进程在加载前退出；提示 Java 类版本、Minecraft/Loader 不匹配；缺少 `fabric-api`、`polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity` 或 `polymer-registry-sync-manipulator`；检测到 PolyMc/PolyMc-Extra；配置或 pending rollback 阻止启动。

## 常见原因与检查

运行 `java -version`，核对 Java 25、Minecraft `26.1.2`、Loader `0.19.3`、Fabric API `0.155.2+26.1.2`、全部 Polymer `0.16.5+26.1.2`。检查服务端 `mods/` 中是否混入客户端模组、重复 JAR、旧 PolyMc 或 PolyMc-Extra。阅读第一条 Reborn 异常而不是最后一行包装错误。

配置错误时检查 `config/polymc-reborn/config.json`：未知字段、字符串/布尔类型错误、错误 Schema、提取上限不一致都会拒绝。Mapping 错误时保留 `mappings-v1.json`、pending 数据/元数据和备份，再诊断校验、版本或算法不匹配。

## 安全修复

停止服务端，备份实例；安装精确依赖或移除冲突/重复 JAR；恢复匹配的完整 pending 对或校验备份；在世界副本重启。启动成功后运行 `/pmcr config validate` 和 `/pmcr mappings validate`。

> **不要：** 安装 Java 21 当后备、混用其他 Minecraft 版本、删 Mapping Store、只删一个 pending 文件、改 JSON 让错误“消失”、从非 Release 来源补未知 JAR。

仍失败时提交完整依赖版本/文件名、第一条异常、`fabric.mod.json` 依赖错误、脱敏配置、Mapping 状态和近期更新步骤；不要提交 JAR、Token 或原始世界。
