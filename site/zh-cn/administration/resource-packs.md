# 资源包

PolyMc Reborn 在服务器上保留真实的模组物品，再用资源包告诉客户端这些物品叫什么、长什么样。资源包只负责展示；食物效果、配方、背包内容等仍由服务器处理。

## 选择策略

配置项是 `resource_pack_policy`，在 `config/polymc-reborn/config.json` 里。停服修改，然后重启。

| 策略 | 玩家体验 | 什么时候用 |
|---|---|---|
| `REQUIRED` | 资源包没有成功加载时不让玩家进入。 | 默认选择，适合大多数服务器。 |
| `OPTIONAL` | 玩家可以跳过资源包，但有些物品只会显示成原版替身。 | 测试服，或不在意简化外观的服务器。 |
| `DISABLED` | 不发送资源包。 | 排查问题，或已经通过其他方式提供素材时。 |

默认由管理员手动决定何时生成最终资源包。启动并冻结计划后运行 `/pmcr pack build`，归档会写到 `config/polymc-reborn/cache/` 下；如果内置托管已启用，这个版本也会立刻成为之后加入玩家收到的资源包。

如果希望每次启动后自动构建一次，可以设置 `"build_resource_pack_on_startup": true`，同时保持 `"generate_resource_pack": true`。默认值是 `false`。构建失败时日志会明确说明，不会悄悄换回旧文件。

`generate_resource_pack` 控制是否生成。关掉它但不提供你自己的素材，自定义外观就不会生效。编辑后用 `/pmcr config validate` 验证，然后重启。

资源包配置在启动时读取，所以修改后需要重启服务器。

## 让客户端能够下载

新生成的配置默认包含：

```json
"resource_pack_host": {
  "enabled": true,
  "bind_address": "127.0.0.1",
  "bind_port": 0,
  "public_base_url": ""
}
```

这套默认值只允许同一台电脑上的客户端下载，适合先在本机确认功能：

- `bind_address` 是内置下载服务监听的地址。
- `bind_port` 为 `0` 时会自动选择空闲端口。
- `public_base_url` 留空时，Reborn 根据监听地址生成下载地址。

如果玩家从其他电脑连接，必须给他们一个能访问的地址。直接开放端口时，可以使用类似配置：

```json
"resource_pack_host": {
  "enabled": true,
  "bind_address": "0.0.0.0",
  "bind_port": 25566,
  "public_base_url": "http://play.example.net:25566/"
}
```

使用反向代理时，可以继续只监听本机，把公开地址填成 HTTPS：

```json
"resource_pack_host": {
  "enabled": true,
  "bind_address": "127.0.0.1",
  "bind_port": 25566,
  "public_base_url": "https://packs.example.net/reborn/"
}
```

反向代理需要把这个公开路径转发到 Reborn 的 `/packs/` 路径。公开地址不能带账号、查询参数或 `#fragment`。

从旧版本升级的配置里没有 `resource_pack_host`。Reborn 会保持原来的“不自动托管”行为，避免和服主已经设置的下载服务重复推送。想使用内置托管时，停服后加入上面的完整配置块，再运行 `/pmcr config validate` 并重启。

`REQUIRED` 下，如果启用了内置托管却还没有成功运行 `/pmcr pack build`，新玩家会收到明确提示并断开；这可以防止玩家在资源包尚未准备好时进入。`OPTIONAL` 下玩家仍能进入，但只会看到简化的原版替身。

## 检查资源包是否生效

用 Minecraft `26.1.2` 客户端连接，接受提示并等资源包加载完成后再判断物品外观。然后：

```
/pmcr client-profile <player>
/pmcr why farmersdelight:tomato
```

健康的资源包对于相同的输入产生稳定的内容、稳定的哈希值。如果没有任何配置或模组变更，哈希却在变，那就是有问题。

`/pmcr pack build` 会显示内容 UUID、SHA-1、SHA-256 和当前下载地址。构建时的托管状态会写进 `reports/resource-pack-latest.json` 和 `.md`；`/pmcr stats` 可以查看当前累计成功下载数。

## 常见问题

- **玩家跳过资源包：** `REQUIRED` 下连接会中止；`OPTIONAL` 下可以进入，但会看到简化外观。
- **下载失败：** 从玩家所在网络打开报告里的公开 URL。`127.0.0.1` 对远程玩家表示玩家自己的电脑，不是服务器；远程服务器需要配置可访问的地址。反向代理有时也会返回 HTML 错误页而不是 ZIP。
- **提示还没有活动资源包：** 先运行 `/pmcr pack build`。如果希望每次开服自动完成，再打开 `build_resource_pack_on_startup`。
- **旧模型还在：** 断开连接，在客户端只删除*这个服务器的*缓存资源包，再重新连接。服务器的映射文件与客户端缓存无关，不需要修改。
- **品红/黑色缺失贴图：** 资源包没被接受，或素材引用无法解析。查客户端日志，用 `/pmcr pack build` 重建，重连。
- **资源包不断变化：** 对比启动之间的模组集合、配置、配置文件、报告和哈希。

`/pmcr pack build` 触发重建，但不授权不安全的映射。如果有单个物品在有效资源包加载后还是光秃秃的，对这个物品执行 `/pmcr why`——它可能是有意采用 fallback，不是 bug。

更深入的资源包排查见[资源包问题](../troubleshooting/resource-pack-or-models.md)。
