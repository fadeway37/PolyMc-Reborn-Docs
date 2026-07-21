# 已知限制与常见问题

> Language: [English](/en/reference/known-limitations-and-faq.md)

## 它支持所有模组吗？

不支持。兼容性按注册项、精确模组版本和测试功能决定。复杂方块、任意 GUI/实体、客户端 renderer、广泛动态注册表和某些交互会 `FALLBACK`、`UNSUPPORTED` 或 `ERROR`。

## 真正原版零 Mod 客户端已自动验证吗？

当前产品证据使用真实 Minecraft 客户端和最小 Fabric 测试模块，不是纯零 Mod 客户端。不能把它写成自动化纯原版登录证明。客户端仍无需安装 Reborn/Polymer/内容模组来正常使用受支持范围。

## 为什么物品像原版载体？

载体保留协议与服务端语义安全。缺少资源包、item definition 或不可确认的客户端组件时，视觉会降级而不会猜测 renderer。

## 为什么方块/GUI/实体被拒绝？

自动方块只处理安全完整立方体。GUI 需真实 `Container` 和明确 slot/interaction；实体需明确 vanilla surrogate 和回调。隔离 barrier、invisible marker 或 server-only menu 只防止注册表泄漏，不代表兼容。

## 能启用 Creative Reverse Mapping 或 TRUSTED_MODDED 吗？

不能。Creative Reverse Mapping 当前安全关闭，配置为 true 会阻止启动。`TRUSTED_MODDED` 只是未来值；Fabric presence/mod list 不认证客户端。Packet Transform/通用 fallback 也未启用。

## 支持哪些平台？

只支持精确 Minecraft `26.1.2` Fabric/Java 25 线。Quilt、NeoForge、Geyser/Bedrock、强制 companion 与旧 Minecraft 二进制扩展不支持。

## 可以删除 Mapping Store 解决问题吗？

不可以。它是世界相关生产数据。使用 validation、diff、checksummed backup 和 restart-only rollback；腐败应失败而不是空白重建。

## 资源包托管是内置的吗？

生成/报告由 Reborn/Polymer pipeline 管理；发送可用普通服务器配置或可选 AutoHost。管理员承担资产分发权与 HTTPS/容量运维。
