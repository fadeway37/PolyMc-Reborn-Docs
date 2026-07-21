# Project, history, and license

> **For:** server administrators and project contributors

PolyMc Reborn began as a fork of [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc). It is now independently maintained for a different Minecraft generation and architecture. The name records that history; it does not imply that the original authors endorse, maintain, or participate in this fork.

The project preserves the goal of making selected server-side modded content usable by clients that do not install the same content mods. Its current design keeps real registry objects authoritative and uses controlled Polymer overlays, immutable planning, persistent mappings, explicit projections, and fail-closed diagnostics. It does not reproduce the old runtime wholesale.

[Polymer](https://github.com/Patbox/polymer) is a separate upstream project and provides the client-presentation backend. PolyMc Reborn adds policy, compatibility planning, reporting, and migration while protecting native Polymer behavior.

PolyMc-Extra is a different project. Its source is not copied here, and product metadata declares it incompatible. Do not install it beside PolyMc Reborn.

PolyMc Reborn and this documentation use `LGPL-3.0-or-later`. Adapted upstream files retain their existing copyright and license headers. The product repository's `LICENSE`, `NOTICE.md`, and `THIRD_PARTY_NOTICES.md` are the authoritative legal texts and attributions. Artwork from the original project is not reused without confirmed compatible licensing.

Use the [product repository](https://github.com/fadeway37/PolyMc-Reborn) for current source, releases, notices, and contribution history.
