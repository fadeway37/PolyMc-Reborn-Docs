# 求助

一份好的 bug 报告能让别人在没有你服务器访问权限的情况下复现你的问题。下面是如何写。

## 要包含什么

- **确切版本**：Java、Minecraft、Fabric Loader、Fabric API、Polymer、PolyMc Reborn 和涉及的内容模组
- 服务器能否到 "Done"，干净客户端能否连接
- 涉及的**精确 Registry ID** 和 `/pmcr why <registry-id>` 输出（内容问题时）
- 服务器和客户端日志的**第一条**相关错误，带几行上下文
- `/pmcr report` 输出和（能安全分享时）脱敏后的 support bundle
- 编号的复现步骤：你做了什么、预期什么、实际什么、重连后还出现吗
- 上次正常工作后改了哪些

## 创建安全的 support bundle

```
/pmcr support bundle
```

档案在 `config/polymc-reborn/support/polymc-reborn-support.zip`。打开、读每个文件、移除不该分享的内容，然后再附件。

!> **永远不要分享：** 世界文件、access token、私钥、IP 地址、玩家标识、凭证、原始私人日志、模组 JAR。

## 报告范例

一份好的报告长这样：

> Minecraft 26.1.2，确切版本列表如附件。服务器启动正常，干净客户端接受必需资源包后可以加入。`/give @s examplemod:food` 成功，但吃掉一个物品后堆叠数不减。`/pmcr why examplemod:food` 显示 `FALLBACK`。在副本世界上复现两次，包括重连后。没有其他内容模组。附上脱敏后的报告和已检查过的 support bundle。

它陈述一个可观察的问题，没有断言 fallback 本身错误——而是在描述某个具体行为坏了。

## 去哪报告

- **文档错误** → [文档仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- **产品 bug** → [产品仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn/issues)
- **安全漏洞** → [私有安全公告](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)——永远不要公开贴漏洞
