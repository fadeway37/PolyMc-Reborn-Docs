# 从零安装

第一次搭服务器？这篇指南从创建目录开始，一直带你完成 Fabric、模组和客户端连接。先在单独的测试目录里熟悉流程，确认没问题后再考虑迁移现有世界。

## 需要准备

- **Java 25**（64 位）。先跑 `java -version` 确认。如果不是 25，先搞定这个。
- [Fabric 安装器](https://fabricmc.net/use/server/)——选服务端选项。
- **Fabric API** `0.155.2+26.1.2` 和 **Polymer** `0.16.5+26.1.2`——从各自 Modrinth 页面下载。
- **PolyMc Reborn** `0.9.1+26.1.2`——从 [GitHub 最新发布页面](https://github.com/fadeway37/PolyMc-Reborn/releases/latest)下载 `polymc-reborn-0.9.1+26.1.2.jar`。
- 一个 Minecraft `26.1.2` 客户端，用来测试连接；它不需要安装服务器模组。

## 第一步：创建服务器目录

**PowerShell：**
```powershell
New-Item -ItemType Directory pmr-test-server
Set-Location pmr-test-server
java -version
```

**Linux：**
```bash
mkdir pmr-test-server
cd pmr-test-server
java -version
```

!> 如果 `java -version` 没显示 Java 25，停在这里。光改 `JAVA_HOME` 没用，得让 PATH 上的 `java` 指向正确版本。

## 第二步：安装 Fabric 服务端

1. 打开 Fabric 安装器。选 Minecraft `26.1.2`、Loader `0.19.3`。
2. 选**服务端**选项，安装到测试目录。
3. 启动一次：
   ```
   java -Xms2G -Xmx4G -jar fabric-server-launch.jar nogui
   ```
   （文件名以安装器实际生成的为准。）
4. 第一次启动会停住，让你同意 EULA。打开 `eula.txt`，把 `eula=false` 改成 `eula=true`。
5. 再启动一次，等到 "Done"，然后输入 `stop`。备份这个目录。

这证明了 Fabric 本身能正常工作，再往下加东西。

## 第三步：添加模组

创建 `mods/` 文件夹（如果没有的话），把下面这些放进去：

```
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
└── polymc-reborn-0.9.1+26.1.2.jar
```

Polymer bundled JAR 包含了 `polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity` 和 `polymer-registry-sync-manipulator`——PolyMc Reborn 需要从 Polymer 拿的全部模块。

原 PolyMc 和 PolyMc-Extra 不能与 Reborn 同时安装。如果 `mods/` 中已有它们，请先移出。

## 第四步：启动并验证

用同样的命令启动服务器。一切顺利的话，你会看到：

- 服务器显示 "Done"
- PolyMc Reborn 初始化并输出 `final plan locked`
- `config/polymc-reborn/config.json` 生成
- 控制台能跑 `pmcr about`

如果出了问题，别编辑模组元数据来绕过 Fabric 的版本检查。如果加这些 JAR 之前 Fabric 能跑，那问题就是版本不匹配——看[服务器无法启动](../troubleshooting/server-wont-start.md)。

## 第五步：连接客户端

用 Minecraft `26.1.2` 客户端连接并接受资源包。客户端不需要安装服务器上的内容模组、Polymer 或 PolyMc Reborn。

第一次连接前，等计划锁定后在服务端控制台运行 `pmcr pack build`。默认由管理员决定何时生成最终包；如果你希望每次启动自动构建一次，见[资源包](../administration/resource-packs.md)。

这次空服测试只证明了连接路径能通。接下来你应该：

- 做[第一次启动的详细检查](first-start.md)
- 用真实内容模组做 [Farmer's Delight 实战测试](farmers-delight-tutorial.md)
- 收藏[版本矩阵](../reference/requirements-and-versions.md)备查
