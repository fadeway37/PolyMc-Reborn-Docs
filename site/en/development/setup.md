# Development setup

> **For:** mod developers and project contributors

PolyMc Reborn targets one toolchain: Java 25, Minecraft `26.1.2` with official names, Fabric Loader `0.19.3`, and the exact dependency pins in the product repository. An adapter is a small server-side integration that tells PolyMc Reborn how to present content it understands.

## Build the project

Clone the [product repository](https://github.com/fadeway37/PolyMc-Reborn) and enter it. Confirm Java before Gradle.

PowerShell:

```powershell
java -version
.\gradlew.bat javaToolchains
.\gradlew.bat build
```

Linux:

```bash
java -version
./gradlew javaToolchains
./gradlew build
```

A working environment reports Java 25, resolves the configured toolchain, and completes the build without substituting Yarn mappings or dynamic dependency versions. Read the repository's `CONTRIBUTING.md` before changing product code; it lists the checks appropriate to each change.

## Depend on the public API

An independent server mod can compile against:

```groovy
dependencies {
    compileOnly 'io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2'
}
```

`compileOnly` means the server's PolyMc Reborn mod supplies API classes at runtime; do not bundle a second API copy. The coordinate uses Java 25 and official Minecraft `26.1.2` names. The release candidate is currently a draft, so publishing availability must be confirmed before expecting a public repository to resolve it.

In `fabric.mod.json`, declare `"environment": "server"`, exact Minecraft, and a compatible `polymc-reborn` dependency. Register your class under the `polymc-reborn` entrypoint:

```json
{
  "entrypoints": {
    "polymc-reborn": ["com.example.compat.ExampleCompatibility"]
  }
}
```

Implement `PolyMcRebornEntrypoint`. Providers, resources, GUI adapters, and entity adapters must register during their callbacks before the corresponding plan or registry freezes. A command cannot add them later.

Start with [architecture in plain language](architecture-in-plain-language.md), then build the minimal provider in [write an adapter](write-an-adapter.md).
