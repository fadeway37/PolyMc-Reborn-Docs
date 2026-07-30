# Development setup

An adapter is a small server-side mod that fills in content PolyMc Reborn cannot yet recognise automatically. This page starts with building the project and prepares an environment for writing and testing one.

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

When Java reports 25, Gradle finds the toolchain, and the build completes, the environment is ready.

## Add the API dependency

Your adapter depends on the PolyMc Reborn API at compile time. In `build.gradle`:

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.9.1+26.1.2'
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

Create a class that implements `PolyMcRebornEntrypoint`. Providers, resources, GUI adapters, and entity adapters register during startup callbacks. Once the server has analysed its content, those choices stay fixed, so online commands inspect them rather than adding adapters.

Registration happens during startup so that one item always has one client form. If it could change after players joined, two clients might see different results for the same object.

## What to read next

1. [Architecture explained](architecture-in-plain-language.md) — how the pieces fit together
2. [Write an adapter](write-an-adapter.md) — your first CompatibilityProvider
3. [Testing and publishing](testing-and-publishing.md) — verification and release
