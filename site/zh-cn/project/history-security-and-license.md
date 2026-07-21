# 历史、安全与许可证

> Language: [English](/en/project/history-security-and-license.md)

PolyMc Reborn 最初 Fork 自 [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc)，随后迁移到独立的 [fadeway37/PolyMc-Reborn](https://github.com/fadeway37/PolyMc-Reborn) 仓库继续维护。它是社区维护项目，不代表原 PolyMc 作者认可、参与、赞助或提供支持；感谢 TheEpicBlock、原 PolyMc 与 Reborn 贡献者。

Polymer 是当前客户端表示后端依赖。PolyMc-Extra 是不同项目，Reborn 明确与其冲突且未复制其源码。原 PolyMc Logo 因独立图稿许可证未确认而不复用。

项目与本文档使用 `LGPL-3.0-or-later`；从 PolyMc 适配的文件保留原版权/许可证，新 Java 文件用 SPDX。Minecraft/模组资产仍受各自条款约束，生成资源包不授予再分发权。

## 安全与支持

仅当前 `main` 和最新发布线接收安全修复；当前目标只为 Minecraft `26.1.2`，候选是预发布。漏洞请通过产品仓库的私密 [Security Advisory](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new) 报告，包含版本、影响、最小复现和攻击前提，不要公开 Token、玩家数据、生产路径、世界或武器化 PoC。

长期边界：Profile 只含数据；资源路径/大小受限；Mapping 腐败、未来 Schema 和容量耗尽显式失败；未知客户端为 `VANILLA`；Mod 以服务器权限运行，Reborn 不提供沙箱。

当前安全关闭功能包括：Creative Reverse Mapping（启用即阻止启动）、Packet Transform/广泛 packet fallback（未实现/禁用）、`TRUSTED_MODDED`（未来值且不认证）。支持声明必须限定精确版本、注册项和已验证行为。
