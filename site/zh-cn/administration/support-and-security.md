# 支持与安全

出问题时，support bundle 收集一套脱敏后的诊断信息，别人调查问题就用这些——不需要交出你的世界、日志或私人数据。命令生成本地 ZIP，从不上传任何东西。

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

!> 排除只是安全层，不是让你不看就分享。打开 ZIP，读每个文件，移除任何你不愿意分享的内容。如果有人第一步就找你要世界文件、令牌、私钥或完整的未脱敏环境——停下来。这不是合理的支持请求。

## Bug 还是安全问题？

**普通问题：** 按[求助指南](../troubleshooting/ask-for-help)操作。附上确切版本、最小复现步骤、涉及的 Registry ID、你的报告、以及发生的和预期的区别。

**安全问题**（未授权访问、数据泄露、权限绕过、有害输入）：通过产品仓库的[安全公告表单](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)私下报告。不要公开贴漏洞或机密信息。

?> Support bundle 不是世界备份。日常备份请单独维护。回滚用[映射与恢复](mappings-and-recovery.md)。
