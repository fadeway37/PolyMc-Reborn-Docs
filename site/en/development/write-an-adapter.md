# Write an adapter

A **CompatibilityProvider** is your way of telling PolyMc Reborn: "I know this specific item or block — here's a safe vanilla form to use." Write one when a JSON profile isn't enough and you need code-level decisions.

## Minimal provider

Here's a provider that handles one item and one simple block. Replace the IDs and paths with your own tested content.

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

The block example only works if you've proven it's a real safe full cube for **every matched state**. If the block has:
- Complex collision or shapes
- Orientation or waterlogging
- Block entity rendering
- Interactive state

...then you need narrower state decisions, or the block should stay unsupported. Don't copy-paste this branch for an arbitrary block.

## Common mistakes

- **Matching too broadly** — a namespace wildcard that catches untested future content
- **No reconnect test** — an item looks right on first join but corrupts after relog
- **Mutating registries** — `evaluate()` must be side-effect free and deterministic
- **Relying on iteration order** — providers compete by tier and stable ID, not call order
- **Overriding native content** — native Polymer is protected. Overriding needs both the global gate and a narrow rule
- **Missing or variable resources** — asset paths must exist and be deterministic

## Verify your adapter

After starting a test server:

```
/pmcr why examplemod:token
/pmcr why examplemod:safe_cube
```

Check the report, then follow [testing and publishing](testing-and-publishing.md) for the full verification checklist.
