# 如何求助

不需要写一篇很长的报告。只要让别人知道你用了什么版本、做了什么，以及从哪一步开始与预期不同，通常就足够复现问题。

## 一份好用的问题说明

可以按下面这个顺序写：

1. Java、Minecraft、Fabric Loader、Fabric API、Polymer、PolyMc Reborn 和相关内容模组的版本；
2. 服务器能否启动到 `Done`，客户端能否加入；
3. 最短的复现步骤；
4. 你原本期待什么，实际发生了什么；
5. 服务器和客户端日志中最早出现的相关错误；
6. 如果是具体内容，附上 Registry ID 和 `/pmcr why <registry-id>` 的结果；
7. 上一次正常运行之后改过什么。

如果问题在退出重连后仍会出现，也请写上。这个信息对背包、方块状态和映射问题特别有用。

## 生成支持包

```
/pmcr support bundle
```

文件会生成在 `config/polymc-reborn/support/polymc-reborn-support.zip`。它已经排除了常见敏感信息，但附件前仍建议打开看一遍。

世界文件、访问令牌、私钥、玩家 IP、凭证和完整私人日志通常都不需要上传。对方如果确实需要额外文件，应该先解释用途和需要的具体范围。

## 可以直接套用的例子

> Minecraft 26.1.2，版本列表见附件。服务器能够启动，客户端接受资源包后可以加入。执行 `/give @s examplemod:food` 后物品正常出现，但吃掉一个后数量没有减少；退出重进仍可复现。`/pmcr why examplemod:food` 显示 `FALLBACK`。问题在服务器副本中复现两次，并附上已检查的支持包。

这段说明没有先猜测原因，只写了可观察到的结果。维护者拿到后可以直接从物品使用与数量同步开始检查。

## 发到哪里

- 文档内容或链接错误：[文档仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- Reborn 行为问题：[产品仓库 Issues](https://github.com/fadeway37/PolyMc-Reborn/issues)
- 涉及未授权访问、数据泄露或绕过权限：[私有安全公告](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)

安全问题使用私有渠道；普通 Issue 中不要附上漏洞利用细节或密钥。
