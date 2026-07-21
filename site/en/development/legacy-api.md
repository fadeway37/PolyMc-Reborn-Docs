# Migrate the legacy API

PolyMc Reborn keeps some familiar concepts from the original TheEpicBlock/PolyMc API to make porting easier. But this is source-level compatibility only — you can't just drop an old JAR in and expect it to work.

## Source compatibility vs. binary compatibility

**Source compatibility** means a familiar class name like `PolyMcEntrypoint` or `PolyRegistry` has an equivalent that you can recompile against. **Binary compatibility** would mean an old JAR loads unchanged — and that's impossible across old Minecraft classes, mappings, and bytecode differences.

## What to expect

- Create a migration branch on your adapter.
- Move to Java 25 and official Minecraft `26.1.2` mappings. Remove Yarn.
- Compile against the current Reborn API. Don't install the old PolyMc JAR alongside Reborn.

## What the legacy bridge supports

The legacy `polymc` entrypoint and `registerPolys` phase are loaded. Adapted methods like `registerItemPoly`, `registerGlobalItemPoly`, `registerBlockPoly`, `registerEntityPoly`, and `registerGuiPoly` can feed candidates into the new frozen plan.

What's **not** preserved:
- Old Mixin implementations
- Item and block conversions become Polymer overlays — not old bytecode patches
- Entity and GUI registrations become classification candidates — not automatic guarded adapters
- General old helpers, automatic arbitrary GUI/entity inference, trusted-modded plans, and client-only renderers

## Recommended migration path

1. Recompile the smallest possible source port using the `polymc` entrypoint and adapted `io.github.theepicblock.polymc.api` package.
2. Replace old Minecraft imports and implementation casts. Register everything during initialization.
3. Start a test server. Legacy decisions should appear as `LEGACY` in `/pmcr why` and reports.
4. Test resources, item components, block states, GUI transactions, entities, persistence, and hostile inputs.
5. Move new work to `PolyMcRebornEntrypoint`, `CompatibilityProvider`, `ResourceContributor`, and the explicit projection APIs.

The legacy package is a bridge — not the preferred API for new features. For a fresh adapter, start with [development setup](setup.md) and [write an adapter](write-an-adapter.md).

?> Keep upstream copyright and license notices in adapted files. The original authors' code deserves proper attribution.
