# 支持与安全

需要别人帮忙排查时，**支持包（support bundle）**会整理一份已经脱敏的配置和诊断摘要。它在本地生成 ZIP，不会自动上传，也不需要交出整个世界或完整日志。

## 生成 bundle

```
/pmcr support bundle
```

存档在 `config/polymc-reborn/support/polymc-reborn-support.zip`。检查最后一次 bundle：

```
/pmcr support bundle status
```

## 里面有什么

bundle 包含脱敏后的配置、诊断报告、运行时摘要，以及一份描述哪些内容被脱敏的清单。设计上会**排除**：

- 世界和玩家数据
- 玩家标识和 IP 地址
- 凭证、密钥、令牌
- 模组 JAR
- 原始日志
- 进程环境变量

自动脱敏能减少风险，但分享前还是建议打开 ZIP 浏览一遍，删掉任何不想公开的内容。世界文件、令牌、私钥和完整未脱敏环境通常都不是排查普通问题所必需的。

## Bug 还是安全问题？

**普通问题：** 按[求助指南](../troubleshooting/ask-for-help)准备版本、简短复现步骤、相关 Registry ID，以及实际结果和预期结果。

**安全问题**（未授权访问、数据泄露、权限绕过、有害输入）：通过产品仓库的[安全公告表单](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)私下报告。公开 Issue 不适合放漏洞细节或机密信息。

支持包不包含完整世界，因此不能代替日常备份。需要回滚时请看[映射与恢复](mappings-and-recovery.md)。
