# Setup and Architecture

> Language: [简体中文](/zh-cn/development/setup-and-architecture.md)

This page is for developers building PolyMc Reborn extensions for Minecraft `26.1.2`. Use Java 25, official Minecraft names, exact dependencies, and current `main`. Never mechanically replace old Yarn names with assumed 26.1 names.

```bash
git clone https://github.com/fadeway37/PolyMc-Reborn.git
cd PolyMc-Reborn
java -version
./gradlew javaToolchains
```

Use `gradlew.bat` on Windows. Product `CONTRIBUTING.md` and `docs/development.md` define build entry points and contribution gates. Extensions must not depend on internal backend classes.

## Architecture flow

1. Fabric registries and loaded-mod metadata form stable `ContentDescriptor` values by canonical ID.
2. Ordered `CompatibilityProvider` instances return candidates and explanations without mutating registries or files.
3. The planner validates persisted allocations and publishes immutable `MappingPlan`.
4. `CompatibilityBackend` applies frozen decisions; Polymer types remain inside `io.github.polymcreborn.backend.polymer`.
5. Pack, persistence, and diagnostics generate stable output on cold paths; packet hot paths use O(1) lookup only.

Register Providers, resources, GUI Adapters, and entity Adapters through the `polymc-reborn` Fabric entrypoint before plan freeze. Commands cannot mutate the frozen plan. Common/server initialization must not reference client-only classes, and real registrations/mechanics remain server authoritative.

> **Safety boundary:** preserve native Polymer; never run Profile scripts/remote code; avoid packet-hot-path filesystem work; do not infer arbitrary GUIs/entities/complex shapes; give new persistent formats deterministic migration and backup; never copy PolyMc-Extra source.

Adapter validation should include applicable/not-applicable, hostile/malformed input, native non-override, stable order, report, capacity, persistence, and lifecycle-cleanup coverage.
