# PolyMc Reborn

PolyMc Reborn 让你的 Fabric 服务器保留真实的模组物品、方块和游戏规则，同时把它们以原版客户端能理解的形式展示给玩家。

核心思路很简单：你的服务器跑着 Farmer's Delight 之类的内容模组，玩家用普通的、没装模组的 Minecraft 加入。服务器把模组内容翻译成原版友好的替身——配合资源包补充名字和贴图。你的玩家什么额外的都不用装。

底层技术上，PolyMc Reborn 使用 [Polymer](https://github.com/Patbox/polymer) 来做实际的客户端展示工作。我们在此基础上增加了兼容规划、规则引擎、持久映射、诊断报告和恢复工具。

?> **PolyMc Reborn** = 规划器 + 规则引擎。**Polymer** = 把服务端内容转成原版可见形式的后端。我们不替代 Polymer，我们坐在它上面。

## 适合你的服务器吗？

以下情况适合用 PolyMc Reborn：
- 你跑的是完全匹配的 Minecraft 和 Fabric 版本（往下看）
- 你打算逐个验证指定的服务端内容，用原版客户端测试
- 你能接受物品有时看起来像原版替身（但它在服务器上仍然*是*那个真实模组物品）

以下情况不太适合：
- 你指望所有 Fabric 模组开箱即用——做不到
- 你需要自定义模型、动画、交互界面跟模组原版一模一样——这些需要写适配器代码
- 你在运营公开服务器，但还没测试过你的具体模组组合

正式开服前先看[已知限制](reference/known-limitations.md)。

## 从哪里开始

- **已经有 Fabric 服务器？** → [十分钟快速开始](getting-started/quick-start.md)
- **从零搭服务器？** → [从零安装](getting-started/install-from-scratch.md)
- **想跑一个真实测试？** → [Farmer's Delight 实战教程](getting-started/farmers-delight-tutorial.md)
- **出问题了？** → [排查问题](troubleshooting/start-here.md)
- **写适配器？** → [开发环境](development/setup.md)

## 版本要求

| 组件 | 版本 |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` |

!> **下载说明：** RC2 已作为预发布版本公开，尚不是稳定版。只从 [RC2 发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.4.0-rc.2%2B26.1.2)下载 `polymc-reborn-0.4.0-rc.2+26.1.2.jar`。别去镜像转载站下载同名文件。

## 项目背景

PolyMc Reborn 最初 Fork 自 [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc)，现在由独立团队维护。原作者不参与本项目。

- **Polymer** 是我们依赖的独立上游项目，作为后端。
- **PolyMc-Extra** 是另一个项目，跟我们的冲突——别同时装。

源码和 Issue 跟踪在[产品仓库](https://github.com/fadeway37/PolyMc-Reborn)。项目沿革、署名与许可见[项目信息](project/about-history-license.md)。
