# Requirements and versions

This is the single source of truth for version requirements. Every value is exact — "or newer" doesn't apply here.

| Component | Required version | Get it from |
|---|---|---|
| Minecraft | `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 25 (project toolchain) | [Adoptium](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric installer](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2` (bundled) | [Modrinth](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.9.0+26.1.2` | [Official 0.9.0 release](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2) |

PolyMc Reborn requires these specific Polymer modules at `0.16.5`: `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, and `polymer-registry-sync-manipulator`. The bundled Polymer JAR includes all of them.

## Release status

0.9.0 is the current **formal public release**. The installable server Mod is `polymc-reborn-0.9.0+26.1.2.jar`; its SHA-256 digest is `b2e90c814c226ece028f52301a461dc4c49d00525d684f16f69ae9f70a122109`. Download it from the linked release page and verify it against `SHA256SUMS` or GitHub's build-provenance attestation; don't substitute a mirror.

A formal release means the published artifact passed the complete release gate. It does not mean every Fabric Mod is compatible. Back up and validate your exact Mod set and gameplay paths.

## What NOT to install together

- **Original PolyMc** — conflicts with Reborn. Remove it.
- **PolyMc-Extra** — explicitly incompatible. Remove it.
- **Server content mods on the client** — ordinary clients use matching Minecraft `26.1.2` with no server content mods installed.

For the exact stack used in our test walkthrough, see the [Farmer's Delight tutorial](../getting-started/farmers-delight-tutorial.md).
