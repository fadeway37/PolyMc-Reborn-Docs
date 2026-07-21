# 编写适配器

**CompatibilityProvider** 是你告诉 PolyMc Reborn 的方式："我知道这个特定物品或方块——这儿有个安全的原版形式。"当 JSON 配置文件不够用、需要代码级别的决策时就用它。

## 最小 Provider

下面是一个处理一个物品和一个简单方块的 provider。把 ID 和路径替换成你自己测试过的内容。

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

方块示例仅当你证明了它在**每一个匹配状态**下都是真正安全的实心立方时才适用。如果方块有：
- 复杂碰撞或形状
- 旋转或含水
- 方块实体渲染
- 交互状态

...那么你需要更窄的状态决策，否则方块应该保持 unsupported。别把这段分支复制粘贴到任意方块上。

## 常见错误

- **匹配范围太广**——命名空间通配符捕获了未经测试的未来内容
- **没做重连测试**——物品首次连接看起来对，但重连后损坏
- **在 evaluate 中修改注册表**——`evaluate()` 必须无副作用且确定
- **依赖遍历顺序**——provider 按 tier 和稳定 ID 竞争，不是按调用顺序
- **覆盖原生内容**——原生 Polymer 受保护。覆盖需要全局开关加窄规则
- **缺失或可变的资源**——素材路径必须存在且确定

## 验证你的适配器

启动测试服后：

```
/pmcr why examplemod:token
/pmcr why examplemod:safe_cube
```

检查报告，然后按[测试与发布](testing-and-publishing.md)做完整的验证清单。
