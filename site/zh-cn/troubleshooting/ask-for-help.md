# 如何求助

> **适合：** 服务器管理员

好的报告能让别人复现一个明确故障，又不必拿到你的私人服务器。

## 收集最少但有用的信息

应包含：

- Java、Minecraft、Fabric Loader、Fabric API、Polymer、PolyMc Reborn 和相关模组的精确版本；
- 服务器能否到 “Done”，干净客户端能否加入；
- 涉及内容时的准确 Registry ID 和 `/pmcr why` 结果；
- 服务端与客户端第一条相关错误，以及少量上下文；
- 安全情况下的 `/pmcr report` 和脱敏支持包；
- 编号复现步骤、预期结果、实际结果，以及重连后是否出现；
- 上一次正常启动以来的变化。

执行 `/pmcr support bundle` 在本地生成，并在上传前检查 `config/polymc-reborn/support/polymc-reborn-support.zip`。不要上传世界、Token、私钥、地址、玩家标识、凭据、原始私人日志或模组 JAR。

## 一个好 Issue 的例子

> 使用 Minecraft 26.1.2 和附件中的精确版本时，服务器能启动，干净客户端接受必需资源包后能进入。给予 `examplemod:food` 成功，但吃一个后数量不减少。`/pmcr why examplemod:food` 报告 `FALLBACK`。在世界副本中重连后复现两次，不需要其他内容模组。已附脱敏报告和人工检查过的支持包。

这段话只描述可观察故障，没有把回退状态本身说成错误。

文档错误提交到[文档仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)，普通产品 Bug 提交到[产品仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn/issues)。安全漏洞通过[私密 Security Advisory 表单](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)报告。
