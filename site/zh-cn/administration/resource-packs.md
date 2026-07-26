# 资源包

PolyMc Reborn 在服务器上保留真实的模组物品。它生成的资源包为客户端提供名字、贴图和模型，让原版替身变得可辨认。资源包只改变外观——服务端的注册身份和机制原封不动。

## 选择策略

配置项是 `resource_pack_policy`，在 `config/polymc-reborn/config.json` 里。停服修改，然后重启。

| 策略 | 玩家体验 | 什么时候用 |
|---|---|---|
| `REQUIRED` | 玩家**必须**接受并下载资源包。拒绝或失败会阻断连接。 | 默认选择。任何在意展示效果的服务器都该用这个。 |
| `OPTIONAL` | 玩家可以拒绝，仍然能进服。物品可能显示原始替身和缺失的名字。 | 测试，或者降级展示也可以接受的服务器。 |
| `DISABLED` | PolyMc Reborn 根本不提供资源包。 | 诊断，或者你通过其他受控方式提供等价的素材。 |

默认由管理员手动决定何时生成最终资源包。启动并冻结计划后运行 `/pmcr pack build`，归档会写到 `config/polymc-reborn/cache/` 下。

如果需要每次服务器启动时自动构建一次，设置 `"build_resource_pack_on_startup": true`，并保持 `"generate_resource_pack": true`。默认值是 `false`。启动构建失败会明确报错，不会悄悄继续提供旧归档。

`generate_resource_pack` 控制是否生成。关掉它但不提供你自己的素材，自定义外观就不会生效。编辑后用 `/pmcr config validate` 验证，然后重启。

?> 资源包配置只在启动时读取。运行中的服务器改不了。

## 检查资源包是否生效

用干净的 Minecraft `26.1.2` 客户端连接。在 `REQUIRED` 策略下，接受提示并等加载完成再判断物品外观。然后：

```
/pmcr client-profile <player>
/pmcr why farmersdelight:tomato
```

健康的资源包对于相同的输入产生稳定的内容、稳定的哈希值。如果没有任何配置或模组变更，哈希却在变，那就是有问题。

## 常见问题

- **玩家拒绝资源包：** `REQUIRED` 下他们应该连不上。`OPTIONAL` 下预期看到降级外观。
- **下载失败：** 检查服务器提供的 URL 从玩家网络能否访问。反向代理有时返回 HTML 错误页而不是 ZIP。
- **旧模型还在：** 断开连接，在客户端只删除*这个服务器的*缓存资源包，再重新连接。别动服务器的 Mapping Store。
- **品红/黑色缺失贴图：** 资源包没被接受，或素材引用无法解析。查客户端日志，用 `/pmcr pack build` 重建，重连。
- **资源包不断变化：** 对比启动之间的模组集合、配置、配置文件、报告和哈希。

`/pmcr pack build` 触发重建，但不授权不安全的映射。如果有单个物品在有效资源包加载后还是光秃秃的，对这个物品执行 `/pmcr why`——它可能是有意采用 fallback，不是 bug。

更深入的资源包排查见[资源包问题](../troubleshooting/resource-pack-or-models.md)。
