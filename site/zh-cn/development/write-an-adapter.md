# 编写适配器

当 JSON 规则不足以描述一个物品或方块时，可以写一个 **CompatibilityProvider**。它接收 Reborn 已经分析出的内容信息，再返回适合客户端的展示方案。

## 最小 Provider

下面的示例只处理一个物品和一个简单方块，方便看清最小结构。实际使用时，把 ID、策略和资源路径换成自己验证过的内容。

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

需要从 `io.github.polymcreborn.api` 导入对应的类，再加上 `java.util.List` 和 `java.util.Optional`。在 `fabric.mod.json` 中通过 `polymc-reborn` Fabric entrypoint 注册这个类。

## 每个选择的含义

| 项 | 解释 |
|---|---|
| Provider ID | 一个稳定的命名空间化名字。出现在报告和持久化中。用你模组的命名空间。 |
| `ProviderTier.EXPLICIT` | 把你的适配器放在配置文件和自动规则之上，但在原生 Polymer 之下。 |
| Strategy | 后端理解的一个名字，表示如何呈现内容。`semantic-item-material` 和 `textured-full-cube` 是例子。 |
| Carrier | 客户端看到的原版物品。`minecraft:paper` 只是视觉替身——它并不会把真实物品变成纸。 |
| Resources | 给生成资源包的素材路径。使用相对于你模组 assets 的规范化路径。 |

## 方块安全

方块示例适合每个匹配状态都能按完整立方体处理的情况。如果方块有：
- 复杂碰撞或形状
- 旋转或含水
- 方块实体渲染
- 交互状态

这类情况通常需要按状态给出更具体的方案。还没有确认时，让它继续使用原来的简化处理，比直接套用完整立方体更容易排查。

## 容易忽略的地方

- **匹配范围太广**——命名空间通配符捕获了未经测试的未来内容
- **没做重连测试**——物品首次连接看起来对，但重连后损坏
- **在 evaluate 中修改注册表**——`evaluate()` 会参与确定性规划，适合只读取信息并返回结果
- **依赖遍历顺序**——provider 按 tier 和稳定 ID 竞争，不是按调用顺序
- **覆盖原生内容**——原生 Polymer 受保护。覆盖需要全局开关加窄规则
- **缺失或可变的资源**——确认素材路径存在，并且每次构建使用相同内容

## 验证你的适配器

启动测试服后：

```
/pmcr why examplemod:token
/pmcr why examplemod:safe_cube
```

确认命中的是预期 Provider，再按[适配器测试指南](testing-and-publishing.md)走一遍与本适配器有关的短测试。
