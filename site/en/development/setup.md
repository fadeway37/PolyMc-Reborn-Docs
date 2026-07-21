# Development setup

Writing an adapter for PolyMc Reborn? An adapter is a small server-side mod that tells PolyMc Reborn how to present content it knows about. Here's how to set up your dev environment.

## Prerequisites

- Java 25
- Minecraft `26.1.2` with official (Mojang) mappings
- Fabric Loader `0.19.3`
- The exact dependency pins in the product repository

## Build the project

Clone the [product repository](https://github.com/fadeway37/PolyMc-Reborn) and build it:

**PowerShell:**
```powershell
java -version
.\gradlew.bat javaToolchains
.\gradlew.bat build
```

**Linux:**
```bash
java -version
./gradlew javaToolchains
./gradlew build
```

If `java -version` says 25, the toolchain resolves, and the build completes, you're ready.

## Add the API dependency

Your adapter depends on the PolyMc Reborn API at compile time. In `build.gradle`:

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2'
}
```

`compileOnly` means you compile against the API but don't bundle it — the server's PolyMc Reborn mod provides API classes at runtime.

In `fabric.mod.json`, declare your mod as server-side and register under the PolyMc Reborn entrypoint:

```json
{
  "entrypoints": {
    "polymc-reborn": ["com.example.compat.ExampleCompatibility"]
  }
}
```

## Implement the entrypoint

Create a class that implements `PolyMcRebornEntrypoint`. Providers, resource contributors, GUI adapters, and entity adapters all register during their callbacks — before the plan freezes. A command can't add them after startup.

?> Registration is front-loaded during init for a reason. Changing the carrier for an item already in someone's inventory would make different players see different things. The plan freezes once, intentionally.

## What to read next

1. [Architecture explained](architecture-in-plain-language.md) — how the pieces fit together
2. [Write an adapter](write-an-adapter.md) — your first CompatibilityProvider
3. [Testing and publishing](testing-and-publishing.md) — verification and release
