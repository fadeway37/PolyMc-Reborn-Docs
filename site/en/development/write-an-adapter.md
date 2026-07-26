# Write an adapter

When a JSON rule cannot describe an item or block, write a **CompatibilityProvider**. It receives the content information Reborn has already analysed and returns a suitable client presentation.

## Minimal provider

This example handles one item and one simple block so the minimum structure is easy to see. Replace the IDs, strategies, and resource paths with content you have checked.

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

You'll need imports from `io.github.polymcreborn.api` plus `java.util.List` and `java.util.Optional`. Register this class under the `polymc-reborn` Fabric entrypoint in your `fabric.mod.json`.

## What each piece means

| Thing | Explanation |
|---|---|
| Provider ID | A stable namespaced name. Shows up in reports and persistence. Use your mod's namespace. |
| `ProviderTier.EXPLICIT` | Puts your adapter above profiles and automatic rules, but below native Polymer. |
| Strategy | A backend-understood name for how to present content. `semantic-item-material` and `textured-full-cube` are examples. |
| Carrier | The vanilla item the client sees. `minecraft:paper` is only a visual stand-in — it doesn't turn the real item into paper. |
| Resources | Asset paths for the generated resource pack. Use normalized paths relative to your mod's assets. |

## Block safety

The block example fits content whose every matched state can be treated as a full cube. If the block has:
- Complex collision or shapes
- Orientation or waterlogging
- Block entity rendering
- Interactive state

Those cases normally need a more specific decision for each state. Until that is known, keeping the previous simplified handling is easier to diagnose than applying the full-cube branch broadly.

## Easy details to miss

- **Matching too broadly** — a namespace wildcard that catches untested future content
- **No reconnect test** — an item looks right on first join but corrupts after relog
- **Mutating registries** — `evaluate()` participates in deterministic planning and should only read facts and return a result
- **Relying on iteration order** — providers compete by tier and stable ID, not call order
- **Overriding native content** — native Polymer is protected. Overriding needs both the global gate and a narrow rule
- **Missing or variable resources** — check that asset paths exist and produce the same content on each build

## Verify your adapter

After starting a test server:

```
/pmcr why examplemod:token
/pmcr why examplemod:safe_cube
```

Confirm that the expected provider won, then use the [adapter testing guide](testing-and-publishing.md) for the short tests relevant to this adapter.
