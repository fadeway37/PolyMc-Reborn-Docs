# 开发环境

适配器是一个小型服务端模组，用来补充 PolyMc Reborn 暂时无法自动判断的内容。下面从构建项目开始，准备一个可以编写和测试适配器的环境。

## 前置条件

- Java 25
- Minecraft `26.1.2`，使用官方（Mojang）映射
- Fabric Loader `0.19.3`
- 产品仓库中锁定的精确依赖版本

## 构建项目

Clone [产品仓库](https://github.com/fadeway37/PolyMc-Reborn)并构建：

**PowerShell：**
```powershell
java -version
.\gradlew.bat javaToolchains
.\gradlew.bat build
```

**Linux：**
```bash
java -version
./gradlew javaToolchains
./gradlew build
```

看到 Java 25、Gradle 能找到 toolchain，并且构建完成后，环境就可以使用了。

## 添加 API 依赖

你的适配器在编译时依赖 PolyMc Reborn API。在 `build.gradle` 中：

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.9.1+26.1.2'
}
```

`compileOnly` 意味着你编译时用到 API，但不把它打包进去——服务器的 PolyMc Reborn 模组在运行时提供 API 类。

在 `fabric.mod.json` 中，声明你的模组为服务端，并在 PolyMc Reborn entrypoint 下注册：

```json
{
  "entrypoints": {
    "polymc-reborn": ["com.example.compat.ExampleCompatibility"]
  }
}
```

## 实现入口点

创建一个实现 `PolyMcRebornEntrypoint` 的类。Provider、资源、GUI 适配器和实体适配器都在启动回调中注册。服务器完成内容分析后会固定这组选择，所以在线命令只负责查看，不会再添加适配器。

之所以在启动阶段完成注册，是为了让同一件物品始终使用同一种客户端外形。如果玩家上线后还能随时更换，两个客户端可能会看到不同结果。

## 接下来阅读什么

1. [架构解说](architecture-in-plain-language.md) —— 各模块如何配合
2. [编写适配器](write-an-adapter.md) —— 你的第一个 CompatibilityProvider
3. [测试与发布](testing-and-publishing.md) —— 验证与发布
