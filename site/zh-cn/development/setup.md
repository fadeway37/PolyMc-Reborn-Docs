# 开发环境

> **适合：** 模组开发者、项目贡献者

PolyMc Reborn 只针对一套工具链：Java 25、使用官方名称的 Minecraft `26.1.2`、Fabric Loader `0.19.3`，以及产品仓库锁定的精确依赖。Adapter 是一小段服务端集成代码，用来告诉 PolyMc Reborn 如何显示它真正理解的内容。

## 构建项目

克隆[产品仓库](https://github.com/fadeway37/PolyMc-Reborn)并进入目录。先确认 Java，再运行 Gradle。

PowerShell：

```powershell
java -version
.\gradlew.bat javaToolchains
.\gradlew.bat build
```

Linux：

```bash
java -version
./gradlew javaToolchains
./gradlew build
```

正常环境会显示 Java 25，找到配置的工具链，并在不替换成 Yarn Mapping、不使用动态依赖的情况下完成构建。修改产品代码前先读仓库 `CONTRIBUTING.md`，其中按变更范围列出了相应检查。

## 依赖公开 API

独立服务端模组可以编译依赖：

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2'
}
```

`compileOnly` 表示运行时由服务器上的 PolyMc Reborn 提供 API 类，不要再打包一份。这个坐标使用 Java 25 和 Minecraft `26.1.2` 官方名称。候选版目前仍是草稿，因此在假设公共仓库能解析前，要先确认发布状态。

在 `fabric.mod.json` 中声明 `"environment": "server"`、精确 Minecraft 和兼容的 `polymc-reborn` 依赖，并把类注册到 `polymc-reborn` Entrypoint：

```json
{
  "entrypoints": {
    "polymc-reborn": ["com.example.compat.ExampleCompatibility"]
  }
}
```

实现 `PolyMcRebornEntrypoint`。Provider、资源、GUI Adapter 和实体 Adapter 都必须在各自回调中、计划或注册表冻结前注册，命令不能事后加入。

接下来先读[用直白语言理解架构](architecture-in-plain-language.md)，再按[编写 Adapter](write-an-adapter.md)完成最小 Provider。
