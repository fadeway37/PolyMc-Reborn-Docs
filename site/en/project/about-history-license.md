# Project, history, and license

PolyMc Reborn started as a fork of [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc) and is now independently maintained for a newer Minecraft generation and architecture. The name records that history — it doesn't imply the original authors endorse or participate in this fork.

## What we kept

The core goal is the same: let selected server-side modded content work for players who don't install those content mods. The current design keeps real registry objects authoritative, uses controlled Polymer overlays, and adds immutable planning, persistent mappings, explicit projections, and fail-closed diagnostics.

## Relationship to other projects

**[Polymer](https://github.com/Patbox/polymer)** is the separate upstream project that provides the client-presentation backend. PolyMc Reborn adds policy, compatibility planning, reporting, and migration on top — while protecting native Polymer behavior.

**PolyMc-Extra** is a different project. No source is copied from it, and product metadata declares it incompatible. Don't install it alongside PolyMc Reborn.

## License

Both PolyMc Reborn and this documentation are `LGPL-3.0-or-later`. Adapted upstream files retain their existing copyright and license headers.

The authoritative legal texts live in the product repository:
- `LICENSE`
- `NOTICE.md`
- `THIRD_PARTY_NOTICES.md`

Artwork from the original project is not reused without confirmed compatible licensing.

For source code, releases, and contribution history, head to the [product repository](https://github.com/fadeway37/PolyMc-Reborn).
