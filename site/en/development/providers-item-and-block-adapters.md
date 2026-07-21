# Providers, Item, and Block Adapters

> Language: [简体中文](/zh-cn/development/providers-item-and-block-adapters.md)

The goal is to propose an explained candidate for understood content, not write mappings or install a Polymer overlay. The real signature is:

```java
public interface CompatibilityProvider {
    String id();
    ProviderTier tier();
    Optional<MappingDecision> evaluate(ContentDescriptor descriptor, MappingContext context);
}
```

Minimal safe skeleton:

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

This shows current methods and constructor only. A real Adapter must confirm the strategy/carrier is supported by the current backend. `ContentDescriptor` is an immutable backend-neutral registration description; `MappingContext` contains only profile, safe mode, and stable options, never live player/packet state.

Choose food/drink/tool/armor/bow/crossbow/shield/throwable/block-item/material only when bound server data supports it, filtering unknown client components. Automatic blocks require every state to be a stable full cube, no unsafe block-entity presentation, and a bounded unambiguous `variants` graph. Doors, beds, fences, stairs, multipart/dynamic geometry, and exhausted capacity must be rejected.

Lifecycle: register before plan freeze; Provider returns a candidate; planner owns precedence, persisted replay, and capacity; backend applies the frozen result. Misuse includes overriding native behavior, using registration/map order as a tie, writing files, mutating registries, discovering resources on hot paths, or using Profiles to bypass shape validation.

Tests should cover match/non-match, wrong owner/type, native non-override, missing resources, complex shapes, replay mismatch, capacity exhaustion, stable reports, and unchanged old carriers after unrelated additions.
