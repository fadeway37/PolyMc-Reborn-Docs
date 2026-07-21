# 环境要求与安装

> Language: [English](/en/getting-started/requirements-and-installation.md)

本页面向有 Fabric 服务端管理经验的管理员。请先备份世界，并使用专用测试实例。

| 组件 | 精确版本 |
|---|---|
| Minecraft | `26.1.2` |
| Java | `25` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer Core、Blocks、Resource Pack、Virtual Entity、Registry Sync Manipulator | `0.16.5+26.1.2` |
| PolyMc Reborn 候选版本 | `0.4.0-rc.2+26.1.2` |

当前候选是预发布软件，且 GitHub 尚无公开发布的稳定 Release。仅从[产品 Releases](https://github.com/fadeway37/PolyMc-Reborn/releases)选择明确发布、版本完全匹配的服务端 JAR。Stable 是已正式发布的稳定版本；RC 是发布候选；Beta 仍可能变化；开发构建只适合临时验证。不要把草稿 Release 当成可用下载。

## 安装

1. 建立 Minecraft `26.1.2` Fabric 服务端，并确认 Java 25。
2. 把 Fabric API、五个必需 Polymer 模块和 PolyMc Reborn JAR 放入服务端 `mods/`。
3. 不要把 PolyMc Reborn、Polymer 或服务端内容模组安装到原版式客户端。
4. 不要同时安装真实 mod ID 为 `polymc` 的原 PolyMc，也不要安装 PolyMc-Extra。
5. 启动一次，随后按[首次启动](/zh-cn/getting-started/first-start.md)检查报告。

Linux 验证下载文件：

```bash
sha256sum polymc-reborn-0.4.0-rc.2+26.1.2.jar
java -version
```

Windows PowerShell：

```powershell
Get-FileHash -Algorithm SHA256 .\polymc-reborn-0.4.0-rc.2+26.1.2.jar
java -version
```

将 SHA-256 与同一 Release 的受信校验清单逐字符比较。若 Release 没有可验证的发布资产与校验信息，不要从草稿、Actions Artifact 或第三方镜像代替下载。

## 最小安装清单

- [ ] 所有版本完全匹配，Java 报告 25。
- [ ] 依赖和 Reborn 只在服务端 `mods/`。
- [ ] 没有 PolyMc/PolyMc-Extra 冲突实现。
- [ ] 已备份世界、`config/` 和模组清单。
- [ ] 已核对 JAR SHA-256 与发布来源。

> **安全边界：** `fabric.mod.json` 要求 Minecraft 精确等于 `26.1.2`、Java 至少 25、Fabric API 至少指定版本，而 Polymer 模块精确等于 `0.16.5+26.1.2`。不要用动态依赖或混合其他 Minecraft 版本。
