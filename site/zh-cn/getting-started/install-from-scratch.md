# 从零安装

> **适合：** 第一次搭建 Fabric 服务器的新手服主

这篇指南会建立一个小型 Fabric 测试服。Fabric Loader 负责让 Minecraft 加载服务端模组，Fabric API 是许多模组共用的基础库。先在测试目录操作，不要拿唯一一份正式世界直接尝试。

## 准备清单

- 64 位 Java 25，`java -version` 必须显示 25。
- 从 [fabricmc.net](https://fabricmc.net/use/server/) 获取的官方 Fabric Installer。
- 从官方项目页面获取 Fabric API `0.155.2+26.1.2` 和 Polymer `0.16.5+26.1.2`。
- 可信来源的 PolyMc Reborn `0.4.0-rc.2+26.1.2` 构建产物。对应 Release 仍是草稿，一般用户暂时没有公开下载入口。
- 一个独立的 Minecraft `26.1.2` 客户端，用于测试连接。

## 1. 建立目录

PowerShell：

```powershell
New-Item -ItemType Directory pmr-test-server
Set-Location pmr-test-server
java -version
```

Linux：

```bash
mkdir pmr-test-server
cd pmr-test-server
java -version
```

如果第一行不是 Java 25，先不要继续。只改 `JAVA_HOME` 不一定有用，还要确认命令行实际找到的 `java`。

## 2. 安装 Fabric Server

打开官方 Installer，选择 Minecraft `26.1.2`、Loader `0.19.3` 和服务器安装，把目标设为刚才的目录，并允许下载 Minecraft Server。正常情况下会出现 Fabric 启动 JAR 和启动配置。

先启动一次：

```text
java -Xms2G -Xmx4G -jar fabric-server-launch.jar nogui
```

如果 Installer 给出的文件名不同，以实际名称为准。第一次通常会因尚未接受 EULA 而停止。阅读 `eula.txt`；接受后把 `eula=false` 改为 `eula=true`。再次启动，等到 “Done” 后输入 `stop` 并备份。这样先证明 Fabric 本身正常。

## 3. 加入服务端模组

如果没有 `mods/` 就创建它，放入：

```text
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
└── polymc-reborn-0.4.0-rc.2+26.1.2.jar
```

文件名前缀可能不同，但模组身份和版本必须一致。Polymer bundled JAR 提供 `polymer-core`、`polymer-blocks`、`polymer-resource-pack`、`polymer-virtual-entity` 和 `polymer-registry-sync-manipulator`。不要加入原 PolyMc 或 PolyMc-Extra。

## 4. 启动并检查

用相同命令启动。正常结果是服务器到达 “Done”，PolyMc Reborn 完成初始化并锁定最终计划，生成 `config/polymc-reborn/config.json`，控制台也能执行 `pmcr about`。

如果依赖错误点名某个版本，替换不匹配的 JAR，不要修改模组元数据绕过检查。如果加入这些 JAR 前 Fabric 能工作，加入后却失败，请看[服务器无法启动](../troubleshooting/server-wont-start.md)。

## 5. 连接客户端

使用未安装服务端内容模组、Polymer 和 PolyMc Reborn 的 Minecraft `26.1.2` 客户端，连接并接受资源包。空服检查只证明连接链路正常。接下来阅读[第一次启动](first-start.md)，再在服务器副本里加入一个内容模组实测。官方项目链接和精确矩阵集中在[版本要求](../reference/requirements-and-versions.md)。
