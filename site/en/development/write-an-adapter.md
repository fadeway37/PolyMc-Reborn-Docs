# Write an adapter

> **For:** adapter authors

A compatibility provider solves cases where you know a specific item or block can use a safe client form. Register it before planning, return a decision only for content you own or explicitly support, and return empty for everything else.

## Minimal provider

This example handles one material item and one simple full-cube block. Replace IDs and asset paths with real registered content that you have tested.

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

Add imports from `io.github.polymcreborn.api` plus `java.util.List` and `java.util.Optional`. Register the class under the `polymc-reborn` Fabric entrypoint.

## What each choice means

The stable namespaced provider ID appears in reports and persistence. `ProviderTier.EXPLICIT` puts a purpose-built adapter ahead of profiles and automatic rules, but behind protected native behavior. The strategy must be one the backend understands. `minecraft:paper` is only a visible carrier; it does not convert the server item to paper. Resource dependencies must use real normalized asset paths.

The block example is appropriate only after proving it is a true safe full cube for every matched state. A block with collision, orientation, waterlogging, block-entity rendering, or interactive state needs narrower state decisions or must remain unsupported. Do not copy this branch for an arbitrary block.

## Common mistakes

- Matching a namespace or class so broadly that future untested content is accepted.
- Returning `EXPLICIT` without real interaction and reconnect tests.
- Mutating a registry inside `evaluate`; evaluation must be side-effect free and deterministic.
- Depending on provider iteration order instead of the documented tier and stable IDs.
- Replacing `NATIVE` content by enabling the global override. Native replacement requires both the global gate and a narrow rule.
- Declaring a resource path that is missing or whose bytes change between identical builds.

After starting a test server, run `/pmcr why examplemod:token` and `/pmcr why examplemod:safe_cube`, inspect the report, then follow [testing and publishing](testing-and-publishing.md).
