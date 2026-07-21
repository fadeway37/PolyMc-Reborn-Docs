# 资源包与模型

> Language: [English](/en/troubleshooting/resource-pack-and-models.md)

## 症状

下载失败或被拒绝；客户端显示 Missing Model/紫黑纹理；物品只显示安全载体；方块纹理缺失；pack 每次启动反复生成；重连后模型消失；hash 与托管文件不一致。

## 原因与检查

确认 `resource_pack_policy` 与预期一致，并区分 `REQUIRED`、`OPTIONAL`、`DISABLED`。检查 `config/polymc-reborn/reports/resource-pack-latest.json`/`.md` 的 SHA-256、条目、字节、cache hit 和问题。运行 `/pmcr pack build`，检查缺失 item definition、model parent/texture、循环、路径遍历、大小限制和同路径不同字节冲突。确认托管端实际提供同一完整 ZIP；AutoHost 不是必需依赖。

`OPTIONAL` 客户端只有在 `SUCCESSFULLY_LOADED` 后才应看到 pack-only 模型；拒绝者看到安全载体是设计行为。缺少 item definition 时 Reborn 会省略自定义 `ITEM_MODEL`，保留载体内置模型。资源冲突不会按文件枚举顺序任意选胜者。

## 安全修复

修复精确资源路径/引用和授权问题，降低到配置安全上限以内，消除冲突，清理仅可重建的 `cache/` 后重新构建并对比 SHA-256。配置/Profile 改变映射时先重启。分别测试接受、拒绝、下载失败和重连。

> **不要：** 删除 Mapping Store、发布部分 ZIP、绕过 traversal/size 检查、假定提取即获得分发许可、让拒绝 pack 的客户端收到 pack-only 模型。

Issue 信息：策略、客户端结果、Reborn pack SHA-256/传输 hash、托管 URL 状态、资源包报告、问题逻辑路径/注册 ID、首次/重连差异和最小模组集；不要提交有争议的资源资产。
