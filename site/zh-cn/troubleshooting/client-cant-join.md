# 客户端无法加入

> **适合：** 服务器管理员、玩家

先确认服务端和客户端都是 Minecraft `26.1.2`。保留服务器断线原因和客户端同一时间段日志；只看一边可能看不到根因。

## Registry Sync 或 Decoder 错误

服务器保存真实模组 Registry 对象，但只向客户端发送安全形式。Registry Sync 或 Decoder 错误可能表示不支持的数据包逃逸、版本不一致、内容模组假定客户端也有同款代码，或最终计划未安全完成。服务端执行 `/pmcr diagnostics status` 和 `/pmcr report`。不要靠广泛取消数据包或开启 `packet_fallback_enabled` 修复；该设置目前只是会警告的空操作。

连接尝试已被运行时识别后，可执行 `/pmcr client-profile <player>`。未知客户端按 `VANILLA` 处理，没有可以为图省事打开的可信模组客户端直通路径。

## 检查客户端

普通客户端测试应使用一个复制的客户端配置，移除 Farmer’s Delight 等服务端内容模组、Polymer、PolyMc Reborn 和不兼容辅助模组，只保留启动同一 Minecraft 版本所需内容。只装服务端栈的一半可能改变协商，却不会得到受支持的模组客户端路径。

玩家游戏版本不同就改成一致，不要在这次排查中加入协议转换。

## 检查资源包

`REQUIRED` 下，拒绝、下载失败或 Hash/内容问题可能阻止进入。询问弹窗具体内容，再查客户端日志。`OPTIONAL` 下拒绝通常影响显示，而不是 Registry 解码。参见[资源包问题](resource-pack-or-models.md)。

## 收集有效证据

记录准确时间、玩家动作、服务端第一条断线消息、客户端第一条 Decoder 或资源包错误、完整版本列表，以及干净客户端能否复现。生成 `/pmcr report` 和支持包，分享前删除地址和玩家数据。

如果某个 Registry ID 会触发断线，停止分发该对象并执行 `/pmcr why <registry-id>`。`UNSUPPORTED` 表示需要明确支持，不是强行发送的许可。
