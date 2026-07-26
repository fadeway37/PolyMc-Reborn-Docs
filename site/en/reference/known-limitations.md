# Known limitations

PolyMc Reborn translates presentation — not arbitrary client code. These boundaries exist to prevent item loss, bad transactions, and protocol failures. They're not bugs; they're deliberate safety rails.

## What we don't do

**No universal mod compatibility.** Every registry object and interaction needs a safe plan. A clean server start proves nothing about what happens when players actually use the modded content.

**No automatic client rendering.** Custom renderers, animations, shaders, and code-driven screens need client-side code or a deliberately simpler form. We can't magically recreate those on a vanilla client.

**Items and blocks may look simpler.** A vanilla carrier preserves identity and server behavior while trading away shape or animation. The generic runtime can project resolvable state models and measured collision carriers, but an approximation is not an exact shape and arbitrary block-entity render programs are not recreated.

**GUI support is bounded.** Qualified slot menus with a standard player-inventory tail can use the generic bridge, including read-only live progress rows. Arbitrary widgets, drawing code, and unknown layouts still need an explicit adapter.

**Entity visuals are semantic surrogates.** Automatic entities can use guarded vanilla forms while the real entity keeps AI, movement, persistence, damage, and interaction authority. Arbitrary models, animations, tracked render data, equipment, and passenger graphs are not reproduced exactly.

**Unknown clients are treated as vanilla.** Architecture names like `REBORN_COMPANION` and `TRUSTED_MODDED` exist in code but don't mean any trusted passthrough is active.

**Creative reverse mapping is off.** The `creative_reverse_mapping_enabled` setting fails startup validation because safe restoration isn't finished.

**Packet fallback is off.** `packet_fallback_enabled` warns but is a no-op. Broad packet cancellation isn't provided.

**Native Polymer is protected.** Overriding it needs both `override_native_polymer: true` and a narrow rule. The global gate alone doesn't do anything.

**Mappings have finite capacity.** Carriers and block states aren't unlimited. Don't delete the Mapping Store to "free up space" — that's not how it works.

**A formal release is not a universal compatibility promise.** 0.9.0 passed the complete release gate, but you must still back up and validate your exact Mod set, game modes, automation, concurrency, and lifecycle transitions before production use.

## Farmer's Delight scope

The locked Farmer's Delight Refabricated `26.1-3.6.7+refabricated` benchmark classifies all 671 discovered entries: 551 `SUPPORTED`, 120 `DEGRADED`, zero `UNSUPPORTED` or `UNCLASSIFIED`. It passes cutting board, cooking pot, and feast groups; eleven gameplay groups are partial and three are untested. It exposes safe browse-only displays for 308 of 310 loaded recipes.

This evidence does not cover every food, recipe execution path, automation route, game mode, concurrent menu, restart/removal transition, or reference-client visual. Ninety-eight blocks still use measured rather than exact vanilla collision/outline contracts.

## When you hit a boundary

Use `/pmcr why <registry-id>` and the reports. Prefer a narrow adapter or profile for content you need. Never present a global override as a compatibility solution.
