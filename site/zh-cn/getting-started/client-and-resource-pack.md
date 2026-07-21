# 客户端与资源包

> Language: [English](/en/getting-started/client-and-resource-pack.md)

当前唯一启用的 `ClientProfile` 是 `VANILLA`。`REBORN_COMPANION` 与 `TRUSTED_MODDED` 只是未来 API 值；检测到 Fabric 或相同模组列表不构成身份认证。未知客户端一律按 `VANILLA` 处理。

客户端不安装 Reborn、Polymer 或服务端内容模组。服务端保留真实对象，客户端看到安全载体、完整立方体状态、明确 GUI/实体投影和资源包模型。资源包只改善表现，不能使不受支持的逻辑突然兼容。

| 策略 | 接受 | 拒绝/失败 |
|---|---|---|
| `REQUIRED` | 可使用计划资源 | 原版协议会拒绝或断开未接受者 |
| `OPTIONAL` | 仅在 `SUCCESSFULLY_LOADED` 后暴露包专用模型 | 保持安全原版载体，不暴露包专用模型 |
| `DISABLED` | 不推送 Reborn 资源 | 始终使用安全原版载体 |

资源来自选定决策、`ResourceContributor`、Reborn 资源和经允许的模组资产。路径会规范化并限制大小/数量；遍历、冲突、缺失模型、循环依赖和越界都会产生诊断。相同输入应得到字节一致的 ZIP 与 SHA-256。管理员可运行 `/pmcr pack build` 从冻结计划显式构建；Polymer AutoHost 是可选集成，不是核心依赖。

> **授权提示：** 能提取资源不等于有权再分发。管理员必须确认 Minecraft 和模组资产的许可。拒绝包的客户端不应收到只能靠资源包解释的模型 ID。

验证时分别测试首次加入、接受、拒绝、下载失败、重连和两个同时在线玩家。问题请转到[资源包与模型排障](/zh-cn/troubleshooting/resource-pack-and-models.md)。
