# Known limitations

> **For:** server administrators, players, and mod developers

PolyMc Reborn translates presentation, not arbitrary client code. These boundaries stop an unsupported feature from becoming item loss, a bad transaction, or a protocol failure.

- **No universal mod compatibility.** Every registry object and interaction needs a safe plan; a successful start proves little about later use.
- **Client-only rendering is not automatic.** Custom renderers, animations, shaders, and code-driven screens need client code or a deliberately simpler form.
- **Items and blocks may look simpler.** A vanilla carrier can preserve identity and mechanics while losing shape or animation. Complex collision, block entities, and stateful shapes need explicit support.
- **GUI support is explicit and limited.** Only bounded projections with authoritative server transactions are accepted. Unknown custom screens are not guessed.
- **Entity support is explicit and limited.** A vanilla surrogate needs guarded tracking and interactions. Generic replacement is not a guarantee.
- **Unknown clients are vanilla.** Architecture names such as `REBORN_COMPANION` and `TRUSTED_MODDED` do not mean trusted passthrough is active.
- **Creative reverse mapping is off.** `creative_reverse_mapping_enabled=true` fails startup because safe restoration is unfinished.
- **Packet fallback is off.** `packet_fallback_enabled=true` warns and remains a no-op; broad packet cancellation is not provided.
- **Native Polymer is protected.** `override_native_polymer` is dangerous and also needs a narrow authorizing rule.
- **Mappings have weight and finite capacity.** Do not delete the store or assume carriers are unlimited.
- **RC2 is a draft.** It is not a public stable download.
- **Runtime version text is inconsistent.** Current text says RC1 while build metadata says RC2; see [requirements](requirements-and-versions.md).

Farmer’s Delight is verified only for server start, clean-client join, Tomato eating, and reconnect on the exact locked version. Other items, blocks, GUIs, entities, recipes, and effects are outside that claim.

When a boundary affects content, use `/pmcr why` and reports. Prefer a narrow adapter or profile; never present a global override as a compatibility solution.
