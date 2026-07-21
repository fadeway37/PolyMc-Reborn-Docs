# Version and Support Matrix

> Language: [简体中文](/zh-cn/reference/version-and-support-matrix.md)

These docs correspond to `fadeway37/PolyMc-Reborn` `main` snapshot `c31ce0b83d5b8891a8fd892e8b3d242a5f40dc0a`, read on 2026-07-21. Code version is pre-release candidate `0.4.0-rc.2+26.1.2`. GitHub has no published stable Release and only unpublished draft-candidate metadata, so this must not be described as a publicly downloadable stable version.

| Layer | Current support |
|---|---|
| Minecraft | Exactly `26.1.2` |
| Java | Toolchain and bytecode release `25` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer Core/Blocks/Resource Pack/Virtual Entity/Registry Sync Manipulator | Exactly `0.16.5+26.1.2` |
| Fabric Loom (build only) | `1.17.16` |
| Gradle Wrapper (build only) | `9.5.1` |
| API | `io.github.polymcreborn:polymc-reborn-api:0.4.0-rc.2+26.1.2` |
| Client profile | Only `VANILLA` is active |
| Release channel | RC / pre-release; no published stable Release currently |

Old extension JARs for Minecraft 1.20/1.21 are incompatible. 0.1/0.2/0.3/RC1 records are historical audit records, not supported branches. Quilt, NeoForge, Geyser/Bedrock, automated pure zero-mod clients, mandatory companion clients, and general packet transforms are outside this line.

External-mod validation may use feature-scoped terms such as `FULL_FOR_TESTED_SCOPE`; it cannot be extrapolated to an entire mod. Historical product evidence does not replace testing the actual candidate, actual mod versions, and a world copy.

> **Maintenance rule:** code, Schema, and Fabric metadata outrank older prose. Recheck every row after a Release. Never label a draft, RC, or Beta as Stable.
