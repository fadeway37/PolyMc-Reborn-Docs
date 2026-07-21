# 客户端连接

> Language: [English](/en/troubleshooting/client-connection.md)

## 症状

原版式客户端收到 Registry Sync Disconnect、Decoder Error、未知注册表/菜单/实体错误；加入后立即断开；只有重连失败；把服务端模组装到客户端后出现版本或注册冲突。

## 原因与检查

确认客户端没有安装 Reborn、Polymer 或服务端内容模组。检查服务端所有依赖精确版本和第一个断开诊断。未知客户端必须为 `VANILLA`；Fabric 存在不应启用原始注册表透传。查看 Compatibility Report 中是否有未隔离的 `ERROR`/`UNSUPPORTED` 自定义静态或动态注册表引用，及 recipe/menu/entity 的 server-only 诊断。

使用 `/pmcr client-profile <player>` 检查档案，运行 `/pmcr diagnostics list <mod-id>` 与 `/pmcr report`。比较首次加入和重连、一个玩家和全部玩家、资源包接受和拒绝。如果只在 pack 流程失败，转到[资源包排障](/zh-cn/troubleshooting/resource-pack-and-models.md)。

## 安全修复

移除错误安装的客户端模组；恢复精确服务端依赖；禁用或移除产生不安全注册表内容的单个模组/功能；安装明确 Adapter/Profile 后重启并重新生成报告。只在世界副本测试。

> **不要：** 为让登录“通过”而取消整类数据包、伪装 trusted modded 客户端、启用通用 packet fallback、关闭原生协议校验，或把隔离成功描述成玩法兼容。

Issue 信息：客户端/服务端精确版本、断开文本、服务端第一条异常、玩家档案、Compatibility/Diagnostics 报告、最小模组集、首次与重连差异、pack 选择；先移除地址与玩家隐私。
