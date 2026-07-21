# Requirements and versions

> **For:** server administrators and mod developers

This is the single version matrix for the current product source. Values are exact unless a row says otherwise.

| Component | Required version | Official source |
|---|---|---|
| Minecraft | `26.1.2` exactly | [Minecraft](https://www.minecraft.net/) |
| Java | Metadata accepts 25 or newer; project toolchain is Java 25 | [Java downloads](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric server installation](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Exact Modrinth version](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2` | [Exact bundled version](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` | [GitHub Releases](https://github.com/fadeway37/PolyMc-Reborn/releases) |

PolyMc Reborn requires `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, and `polymer-registry-sync-manipulator` at `0.16.5`. The official bundled Polymer JAR supplies them. Although metadata expresses some lower bounds, later files are not documented as tested; stay on the exact pins.

## Release channel

RC2 is a release candidate, not stable. At verification time its GitHub Release was still a draft, so ordinary users have no public supported JAR link. Do not substitute a mirror.

The runtime's `about` and initialization text currently use hard-coded `0.4.0-rc.1+26.1.2` even when build metadata is RC2. This known text mismatch cannot identify an artifact; verify its trusted source and metadata.

Original PolyMc must not be installed beside Reborn, and PolyMc-Extra is explicitly incompatible. Ordinary clients use matching Minecraft `26.1.2` without server content mods. The Farmer’s Delight exact stack is in the [walkthrough](../getting-started/farmers-delight-tutorial.md).
