# Project, history, and license

PolyMc Reborn began as a fork of [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc) and later developed independently for newer Minecraft versions and a different implementation. The name keeps that history visible, but the original project's authors do not maintain Reborn.

## What we kept

The central goal remains the same: let players use selected server-side modded gameplay without installing those content mods. The current implementation keeps real items and rules on the server, uses Polymer to present them to the client, and adds stable mappings, compatibility analysis, reports, and recovery tools.

## Relationship to other projects

**[Polymer](https://github.com/Patbox/polymer)** is the separate upstream project that presents server content in forms the client understands. PolyMc Reborn uses it as a foundation and adds analysis, selection, records, and migration.

**PolyMc-Extra** is another independent project. Reborn does not copy its source, and the two cannot be installed together.

## License

Both PolyMc Reborn and this documentation are `LGPL-3.0-or-later`. Adapted upstream files retain their existing copyright and license headers.

The complete legal texts live in the product repository:
- `LICENSE`
- `NOTICE.md`
- `THIRD_PARTY_NOTICES.md`

Original project artwork is only used when its licence has been confirmed as compatible; none is carried over directly at present.

For source code, releases, and contribution history, head to the [product repository](https://github.com/fadeway37/PolyMc-Reborn).
