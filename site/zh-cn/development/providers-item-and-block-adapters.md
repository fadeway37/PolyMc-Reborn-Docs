# Provider、物品与方块适配

> Language: [English](/en/development/providers-item-and-block-adapters.md)

目标是为单个已理解的内容类型提出可解释候选，而不是直接写映射或安装 Polymer overlay。真实签名：

```java
public interface CompatibilityProvider {
    String id();
    ProviderTier tier();
    Optional<MappingDecision> evaluate(ContentDescriptor descriptor, MappingContext context);
}
```

最小安全骨架：

```java
public final class ExampleProvider implements CompatibilityProvider {
    public String id() { return "example:provider"; }
    public ProviderTier tier() { return ProviderTier.EXPLICIT; }

    public Optional<MappingDecision> evaluate(ContentDescriptor d, MappingContext c) {
        if (d.contentType() != ContentType.ITEM || !d.registryId().equals("example:ingot")) {
            return Optional.empty();
        }
        return Optional.of(new MappingDecision(d, MappingStatus.EXPLICIT,
            id(), "polymer", "semantic-material", "minecraft:iron_ingot",
            1.0, 10, List.of("explicit reviewed item mapping"),
            List.of(), List.of(), null));
    }
}
```

此示例只展示当前构造器和方法；真实 Adapter 必须确认载体与策略被当前 backend 支持。`ContentDescriptor` 是不可变、backend-neutral 的注册对象描述；`MappingContext` 只有客户端档案、安全模式和稳定选项，不含实时玩家/数据包状态。

物品类别只有在 bound server data 支持时才选 food/drink/tool/armor/bow/crossbow/shield/throwable/block item/material；过滤未知客户端组件。方块自动范围限于每个 state 都是稳定完整立方体、无不安全 block entity 表现、拥有有界明确 `variants` 图；门、床、围栏、楼梯、multipart、动态几何与容量耗尽必须拒绝。

生命周期：在 plan freeze 前注册；Provider 返回候选；planner 决定优先级、持久重放与容量；backend 应用冻结结果。错误用法是覆盖 native、用 registration/map order 决胜、写文件、修改 registry、在热路径发现资源、用 Profile 绕过形状验证。

验证需覆盖命中/不命中、错误 owner/type、native non-override、资源缺失、复杂形状、replay mismatch、capacity exhaustion、稳定报告和添加无关内容不改变旧 carrier。
