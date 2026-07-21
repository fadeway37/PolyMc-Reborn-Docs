# Requirements and versions

This is the single source of truth for version requirements. Every value is exact — "or newer" doesn't apply here.

| Component | Required version | Get it from |
|---|---|---|
| Minecraft | `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 25 (project toolchain) | [Adoptium](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric installer](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2` (bundled) | [Modrinth](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` | [RC2 release](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.4.0-rc.2%2B26.1.2) |

PolyMc Reborn requires these specific Polymer modules at `0.16.5`: `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, and `polymer-registry-sync-manipulator`. The bundled Polymer JAR includes all of them.

## Release status

RC2 is a **public release candidate, not stable**. The release has one installable asset: `polymc-reborn-0.4.0-rc.2+26.1.2.jar`. Its SHA-256 digest is `958a072f3851921c4a7dc9a77389c553d5e3786ec4ace6db7ef37f30716a7bef`. Download it from the linked release page; don't substitute a mirror.

?> **Known text bug:** The runtime's `about` command and startup log print `0.4.0-rc.1` even when your build metadata says `0.4.0-rc.2`. This is a cosmetic issue in the product — verify your artifact from its trusted source, not from the log output.

## What NOT to install together

- **Original PolyMc** — conflicts with Reborn. Remove it.
- **PolyMc-Extra** — explicitly incompatible. Remove it.
- **Server content mods on the client** — ordinary clients use matching Minecraft `26.1.2` with no server content mods installed.

For the exact stack used in our test walkthrough, see the [Farmer's Delight tutorial](../getting-started/farmers-delight-tutorial.md).
