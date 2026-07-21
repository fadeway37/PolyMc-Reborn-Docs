# 编写 Adapter

> **适合：** Adapter 作者

当你确定某个物品或方块可以使用安全客户端形式时，可以编写 Compatibility Provider。它必须在规划前注册，只为自己拥有或明确支持的内容返回决定，对其余内容返回空。

## 最小 Provider

下面同时处理一个材料物品和一个简单完整立方体。请换成已经注册并真正测试过的 ID 与资源路径。

```java
public final class ExampleCompatibility implements PolyMcRebornEntrypoint {
    @Override
    public void registerCompatibility(ExtensionRegistry registry) {
        registry.registerProvider(new CompatibilityProvider() {
            @Override public String id() {
                return "examplemod:provider";
            }

            @Override public ProviderTier tier() {
                return ProviderTier.EXPLICIT;
            }

            @Override
            public Optional<MappingDecision> evaluate(
                    ContentDescriptor descriptor, MappingContext context) {
                if (descriptor.registryId().equals("examplemod:token")
                        && descriptor.contentType() == ContentType.ITEM) {
                    return Optional.of(decision(descriptor,
                            "semantic-item-material", "minecraft:paper",
                            List.of("assets/examplemod/items/token.json")));
                }
                if (descriptor.registryId().equals("examplemod:safe_cube")
                        && descriptor.contentType() == ContentType.BLOCK) {
                    return Optional.of(decision(descriptor,
                            "textured-full-cube", "",
                            List.of("assets/examplemod/blockstates/safe_cube.json")));
                }
                return Optional.empty();
            }

            private MappingDecision decision(ContentDescriptor descriptor,
                    String strategy, String carrier, List<String> resources) {
                return new MappingDecision(descriptor, MappingStatus.EXPLICIT,
                        id(), "polymer", strategy, carrier, 0.98, 5,
                        List.of("Explicit adapter for tested example content"),
                        resources, List.of(), null);
            }
        });
    }
}
```

补上 `io.github.polymcreborn.api` 下的导入，以及 `java.util.List`、`java.util.Optional`。在 Fabric `polymc-reborn` Entrypoint 下注册这个类。

## 每个选择代表什么

稳定的 Namespace Provider ID 会进入报告和持久状态。`ProviderTier.EXPLICIT` 让专用 Adapter 排在 Profile 和自动规则前，但仍在受保护原生行为之后。策略必须是后端理解的类型。`minecraft:paper` 只是可见载体，不会把服务端物品变成纸。资源依赖必须指向真实、规范的资源路径。

只有在证明所有命中状态都是安全完整立方体后，才能使用方块分支。带碰撞差异、朝向、含水状态、方块实体渲染或交互状态的方块，需要更狭窄的状态决定，或者保持不支持。不要把这段复制给任意方块。

## 常见错误

- 按整个 Namespace 或类宽泛匹配，让未来未测试内容自动通过。
- 没做交互和重连测试就返回 `EXPLICIT`。
- 在 `evaluate` 中修改 Registry；评估必须无副作用且结果确定。
- 依赖 Provider 遍历偶然顺序，而不是规定层级和稳定 ID。
- 为替换 `NATIVE` 打开全局覆盖。原生替换必须同时有全局门控和狭窄规则。
- 声明不存在的资源路径，或让相同构建的资源字节不稳定。

启动测试服后执行 `/pmcr why examplemod:token` 和 `/pmcr why examplemod:safe_cube`，阅读报告，再按[验证与发布](testing-and-publishing.md)继续。
