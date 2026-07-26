# Migrate the legacy API

PolyMc Reborn keeps some names and registration ideas from the original TheEpicBlock/PolyMc API so existing adapters can move gradually. Migration means rebuilding the source; the old JAR itself cannot be placed directly in a new server.

## Source compatibility vs. binary compatibility

**Source compatibility** means familiar concepts such as `PolyMcEntrypoint` and `PolyRegistry` have migration entry points that can be edited and recompiled. **Binary compatibility** would mean loading the old JAR unchanged; that path is not provided because Minecraft classes, mappings, and bytecode have changed.

## What to expect

- Keep a migration branch for the adapter so the old and new implementations are easy to compare.
- Move to Java 25 and the official Minecraft `26.1.2` mappings, replacing Yarn imports.
- Compile against the current Reborn API and keep only Reborn in the test server rather than loading the old PolyMc JAR too.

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

The legacy package is useful for getting existing code running first. New work can then move to the current API. For a fresh adapter, [development setup](setup.md) and [write an adapter](write-an-adapter.md) are the simpler starting points.

When porting existing source, keep its original copyright and licence notices so upstream contributions remain correctly attributed.
