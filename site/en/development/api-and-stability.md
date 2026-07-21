# API and Stability

> Language: [简体中文](/zh-cn/development/api-and-stability.md)

The candidate API coordinate is:

```text
io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2
```

There is currently no published stable Release or public Maven repository URL confirmed by the product facts. Resolve this coordinate only when an actual Release/publication repository supplies it; do not invent a repository endpoint. The server Reborn Mod supplies API classes at runtime, so extensions normally use `compileOnly`:

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2'
}
```

Register a server class implementing `PolyMcRebornEntrypoint` under the `polymc-reborn` entrypoint in `fabric.mod.json`. Minimal lifecycle:

```java
public final class ExampleExtension implements PolyMcRebornEntrypoint {
    @Override
    public void registerCompatibility(ExtensionRegistry registry) {
        registry.registerProvider(new ExampleProvider());
    }
}
```

`@Stable` is preserved from the 0.3 Beta baseline through the 0.4 RC; breaking changes require migration notes and intentional baseline review. `@Experimental` is public but may change between Betas; GUI/entity contracts currently use this level. `@Internal` is not an external contract. Legacy types support source migration and recompilation for 26.1.2, not binary compatibility with old JARs.

The API JAR contains no Polymer backend, commands, Mixins, client code, test fixtures, or cache. Misuse includes depending on `backend.polymer`, late registration, filesystem/registry mutation from `evaluate`, iteration-order dependence, or trusting the client.

Validate an extension against the exact API and a separate server with the real Reborn runtime; cover negative cases and native preservation, inspect reports/cleanup, and state only the mod versions/features actually verified.
