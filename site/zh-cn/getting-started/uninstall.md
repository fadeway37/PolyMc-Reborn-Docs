# 卸载

> Language: [English](/en/getting-started/uninstall.md)

卸载会改变客户端表示，但不会自动把世界中的真实模组对象转换为原版内容。若内容模组仍在，原版式客户端可能重新遇到 Registry Sync、Decoder 或未知内容问题；若同时移除内容模组，世界对象可能缺失。请先在副本中验证。

1. 停服并备份世界、`config/polymc-reborn/`、模组清单和资源包设置。
2. 运行 `/pmcr mappings validate` 和 `/pmcr mappings backup`，保留校验结果。
3. 从服务端 `mods/` 移除 Reborn；只有确认其他模组不需要时才移除 Polymer 模块。
4. 不要删除 `mappings-v1.json` 或 `backups/mappings/`。保留它们，以便安全恢复或审计旧载体。
5. 清除服务端资源包推送配置时，确认客户端不再被提供旧包。
6. 在世界副本启动并用目标客户端测试，再决定生产变更。

> **不要混装：** 卸载 Reborn 后若改装原 PolyMc 或 PolyMc-Extra，这是一条新的迁移路径，不是等价替换。不要同时加载多个实现，也不要假设旧 Mapping Store 可被其他项目读取。

恢复 Reborn 时必须使用与备份匹配的 Minecraft/依赖和模组集，然后检查[映射、配置与冲突](/zh-cn/troubleshooting/mappings-config-and-conflicts.md)。
