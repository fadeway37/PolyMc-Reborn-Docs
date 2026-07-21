# Known limitations

PolyMc Reborn translates presentation — not arbitrary client code. These boundaries exist to prevent item loss, bad transactions, and protocol failures. They're not bugs; they're deliberate safety rails.

## What we don't do

**No universal mod compatibility.** Every registry object and interaction needs a safe plan. A clean server start proves nothing about what happens when players actually use the modded content.

**No automatic client rendering.** Custom renderers, animations, shaders, and code-driven screens need client-side code or a deliberately simpler form. We can't magically recreate those on a vanilla client.

**Items and blocks may look simpler.** A vanilla carrier preserves identity and server behavior while trading away shape or animation. Complex collision, block entities, and stateful shapes need explicit adapter support.

**GUI support is explicit and limited.** Only bounded projections with authoritative server transactions are accepted. Unknown custom screens are not guessed — that would be unsafe.

**Entity support is explicit and limited.** A vanilla surrogate needs guarded tracking and interactions. Generic replacement isn't a guarantee.

**Unknown clients are treated as vanilla.** Architecture names like `REBORN_COMPANION` and `TRUSTED_MODDED` exist in code but don't mean any trusted passthrough is active.

**Creative reverse mapping is off.** The `creative_reverse_mapping_enabled` setting fails startup validation because safe restoration isn't finished.

**Packet fallback is off.** `packet_fallback_enabled` warns but is a no-op. Broad packet cancellation isn't provided.

**Native Polymer is protected.** Overriding it needs both `override_native_polymer: true` and a narrow rule. The global gate alone doesn't do anything.

**Mappings have finite capacity.** Carriers and block states aren't unlimited. Don't delete the Mapping Store to "free up space" — that's not how it works.

**RC2 remains prerelease software.** It is publicly downloadable, but it is not a stable release. Back up your server and validate your exact mod set before production use.

**Runtime version text is inconsistent.** The log prints `0.4.0-rc.1` while build metadata says `0.4.0-rc.2`. This is cosmetic — verify your artifact from its source.

## Farmer's Delight scope

Farmer's Delight is verified only for: server start, clean-client join, Tomato eating, and reconnect — on the exact locked version. Other items, blocks, GUIs, entities, recipes, and effects are outside that claim.

## When you hit a boundary

Use `/pmcr why <registry-id>` and the reports. Prefer a narrow adapter or profile for content you need. Never present a global override as a compatibility solution.
