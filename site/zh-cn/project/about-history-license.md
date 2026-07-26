# 项目、沿革与许可

PolyMc Reborn 起点是 [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc) 的一个 Fork，后来为了新的 Minecraft 版本和实现方式独立发展。项目名保留了这段来历，但原项目作者并不负责 Reborn 的维护。

## 我们保留了什么

核心目标没有变：让玩家不安装服务器内容模组也能使用其中一部分玩法。现在的实现仍把真实物品和规则留在服务器上，借助 Polymer 展示给客户端，并加入了稳定映射、兼容分析、报告和恢复工具。

## 与其他项目的关系

**[Polymer](https://github.com/Patbox/polymer)** 是独立的上游项目，负责把服务端内容展示成客户端能够理解的形式。PolyMc Reborn 使用它作为基础，再补上分析、选择、记录和迁移。

**PolyMc-Extra** 是另一个独立项目，没有向 Reborn 复制源码，并且不能与 Reborn 同时安装。

## 许可证

PolyMc Reborn 和本文档均使用 `LGPL-3.0-or-later`。适配的上游文件保留其原有版权和许可声明。

完整许可文本位于产品仓库：
- `LICENSE`
- `NOTICE.md`
- `THIRD_PARTY_NOTICES.md`

原项目图片只有在确认许可兼容后才会使用，目前没有直接沿用。

源码、发布和贡献历史在[产品仓库](https://github.com/fadeway37/PolyMc-Reborn)。
