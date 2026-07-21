# Migrate the legacy API

> **For:** adapter authors

PolyMc Reborn preserves selected source concepts from TheEpicBlock/PolyMc to make a port manageable. It does not make an old extension JAR binary-compatible with Minecraft `26.1.2`.

## Source compatibility is not binary compatibility

Source compatibility means a familiar name such as `PolyMcEntrypoint` or `PolyRegistry` has an adapted equivalent that can be recompiled after code changes. Binary compatibility would mean an old JAR loads unchanged. That is impossible across old Minecraft classes, method descriptors, mappings, Loader APIs, and bytecode.

Create a migration branch, move to Java 25 and official Minecraft `26.1.2` names, remove Yarn, and compile against the current Reborn API. Do not install the old PolyMc JAR beside Reborn.

## What the bridge carries

The legacy `polymc` entrypoint and `registerPolys` registration phase are loaded. Adapted `registerItemPoly`, `registerGlobalItemPoly`, `registerBlockPoly`, `registerEntityPoly`, `registerGuiPoly`, and mod-resource contributions can feed candidates into the new frozen plan.

That does not preserve the old Mixin implementation. Legacy item and block conversions become Polymer overlays. Entity and GUI registrations remain legacy mapping/classification candidates; they do not automatically become the new guarded entity or authoritative-container adapters. Port those interactions explicitly.

## Recommended path

1. Recompile the smallest source port with the `polymc` entrypoint and adapted `io.github.theepicblock.polymc.api` package.
2. Replace old Minecraft imports and implementation casts. Register everything during initialization.
3. Start a test server and confirm legacy decisions appear as `LEGACY` in `/pmcr why` and reports.
4. Test resources, item components, block states, GUI transactions, entities, persistence, and hostile inputs relevant to the extension.
5. Move new work to `PolyMcRebornEntrypoint`, `CompatibilityProvider`, `ResourceContributor`, and explicit projection APIs.

The legacy package is a migration surface, not the preferred API for new features. General old helpers, automatic arbitrary GUI/entity inference, trusted-modded plans, and client-only renderers are not restored. Keep upstream copyright and license notices in adapted files.
