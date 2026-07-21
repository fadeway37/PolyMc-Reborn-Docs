# API 与稳定性

> Language: [English](/en/development/api-and-stability.md)

候选 API 坐标为：

```text
io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2
```

当前没有已发布稳定 Release 或在产品事实中确认的公共 Maven 仓库 URL。只有在实际 Release/发布仓库提供该坐标时解析它；不要编造 repository endpoint。服务端 Reborn Mod 在运行时提供 API 类，扩展通常使用 `compileOnly`：

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2'
}
```

在 `fabric.mod.json` 以 `polymc-reborn` entrypoint 注册实现 `PolyMcRebornEntrypoint` 的服务端类。最小生命周期接口：

```java
public final class ExampleExtension implements PolyMcRebornEntrypoint {
    @Override
    public void registerCompatibility(ExtensionRegistry registry) {
        registry.registerProvider(new ExampleProvider());
    }
}
```

`@Stable` 从 0.3 Beta baseline 到 0.4 RC 保持；破坏变更需迁移说明和明确 baseline 审查。`@Experimental` 可公开使用但可能在 Beta 间变化，GUI/实体契约当前属于此级别。`@Internal` 不是外部契约。Legacy 类型只支持针对 26.1.2 的源码迁移与重新编译，不提供旧 JAR 二进制兼容。

API JAR 不包含 Polymer backend、命令、Mixin、客户端代码、测试 fixture 或 cache。错误用法包括依赖 `backend.polymer`、晚注册、在 `evaluate` 写文件/注册表、依赖迭代顺序或假设客户端可信。

验证发布扩展：编译精确 API、在独立服务端使用真实 Reborn runtime 测试、覆盖负例和 native preservation、检查报告与清理，并明确声明已验证的模组版本/功能。
