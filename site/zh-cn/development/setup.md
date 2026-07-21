# 开发环境

要给 PolyMc Reborn 编写适配器？适配器是一个小型的服务端模组，告诉 PolyMc Reborn 如何展示它了解的内容。下面是如何搭建开发环境。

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

如果 `java -version` 输出了 25，toolchain 正常解析，构建成功，你就准备好了。

## 添加 API 依赖

你的适配器在编译时依赖 PolyMc Reborn API。在 `build.gradle` 中：

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2'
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

创建一个实现 `PolyMcRebornEntrypoint` 的类。Provider、资源贡献者、GUI 适配器和实体适配器都在各自的回调中注册——在计划冻结之前。启动后无法通过命令添加。

?> 注册在初始化阶段提前完成是有原因的：给一个已经在玩家背包里的物品更换载体，会导致不同玩家看到不同的东西。计划有意地只冻结一次。

## 接下来阅读什么

1. [架构解说](architecture-in-plain-language.md) —— 各模块如何配合
2. [编写适配器](write-an-adapter.md) —— 你的第一个 CompatibilityProvider
3. [测试与发布](testing-and-publishing.md) —— 验证与发布
