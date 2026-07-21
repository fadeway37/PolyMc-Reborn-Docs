# 环境与架构

> Language: [English](/en/development/setup-and-architecture.md)

本页面向为 Minecraft `26.1.2` 编写 PolyMc Reborn 扩展的开发者。使用 Java 25、官方 Minecraft names、精确依赖与当前 `main`；不要把旧 Yarn 名称机械替换为 26.1 名称。

```bash
git clone https://github.com/fadeway37/PolyMc-Reborn.git
cd PolyMc-Reborn
java -version
./gradlew javaToolchains
```

Windows 使用 `gradlew.bat`。构建入口与产品贡献要求见仓库 `CONTRIBUTING.md`/`docs/development.md`；扩展不应依赖内部 backend 类。

## 架构流

1. Fabric registries 与 loaded-mod metadata 按规范 ID 形成稳定 `ContentDescriptor`。
2. 有序 `CompatibilityProvider` 返回候选与解释，不修改注册表或文件。
3. planner 验证持久分配，发布不可变 `MappingPlan`。
4. `CompatibilityBackend` 应用已冻结决策；Polymer 类型只在 `io.github.polymcreborn.backend.polymer`。
5. pack、persistence 与 diagnostics 在冷路径生成稳定输出；packet hot path 只做 O(1) 查询。

生命周期要求：在计划冻结前通过 `polymc-reborn` Fabric entrypoint 注册 Provider、资源、GUI 和实体 Adapter。命令不得修改冻结计划。Common/server 初始化不能引用 client-only 类；真实注册对象和机械仍在服务端权威控制。

> **安全边界：** 保留 native Polymer；不运行 Profile 脚本/远程代码；不读取 packet hot path 文件；不猜任意 GUI/实体/复杂形状；新持久格式必须有确定性迁移和备份；不复制 PolyMc-Extra 源码。

验证 Adapter 时至少加入适用/不适用、恶意/畸形输入、native non-override、稳定排序、报告、容量、持久化和生命周期清理测试。
