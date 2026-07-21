# 支持与安全

> **适合：** 服务器管理员

支持包会收集排查 PolyMc Reborn 通常需要的少量脱敏诊断。它只在本地生成，命令不会上传。

执行：

```text
/pmcr support bundle
```

`/pmcr support bundle status` 可查看生成状态。压缩包写到 `config/polymc-reborn/support/polymc-reborn-support.zip`。

## 包里有什么

服务会收集脱敏配置、诊断策略与报告、运行摘要和一份说明过滤内容的脱敏清单。设计上会排除世界、玩家标识、网络地址、凭据、密钥、模组 JAR、进程环境和原始日志。

自动排除只是安全层，不代表可以不看就上传。打开 ZIP，逐个阅读文件，删除不适合目标位置的内容，只分享给真正参与排查的人。如果有人一开始就要求整个世界、Token、私钥或完整未脱敏环境，应停下来。

## 普通 Bug 还是安全问题？

普通行为故障按[如何求助](../troubleshooting/ask-for-help)整理，脱敏后可以提交公共 Issue。应包含精确版本、最小复现、相关 Registry ID、报告，以及预期和实际结果。

安全漏洞可能造成未授权访问、数据泄露、权限绕过或恶意输入。请通过产品仓库的[私密 Security Advisory 表单](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)报告。不要在文档 Issue 中公开可用攻击方法或秘密。

支持包不是世界备份，不能恢复服务器。日常备份要另外保存，回滚请使用[映射与恢复](mappings-and-recovery.md)。
