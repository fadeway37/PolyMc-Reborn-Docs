# PolyMc Reborn Documentation

> Language: [简体中文](/zh-cn/README.md)

PolyMc Reborn is a conservative compatibility layer for Minecraft `26.1.2` Fabric servers. Real modded items, blocks, entities, menus, and mechanics remain authoritative server objects. Polymer supplies only bounded carriers, projections, and serialized views for vanilla-style clients.

## Where it fits

It is intended for operators who want clients without the server's content mods to connect, and who are prepared to review per-entry compatibility reports, accept honest degradation, and test a fixed mod set. Clients do not install PolyMc Reborn, Polymer, Fabric Loader, or server content mods. Some visual fidelity requires accepting the server resource pack.

It does not make every mod work, infer arbitrary GUIs or entities, emulate complex blocks or client renderers, or provide Quilt, NeoForge, Geyser/Bedrock, a mandatory companion client, or a general packet rewriting engine. `packet_fallback_enabled` does not enable general conversion, and setting `creative_reverse_mapping_enabled` to `true` fails closed at startup.

## Current platform

The current candidate is `0.4.0-rc.2+26.1.2`, targeting exactly Minecraft `26.1.2`, Java `25`, Fabric Loader `0.19.3`, Fabric API `0.155.2+26.1.2`, and Polymer `0.16.5+26.1.2`. This is pre-release software. GitHub currently has no published stable Release, so inspect the real state of [Releases](https://github.com/fadeway37/PolyMc-Reborn/releases) before downloading.

## Start here

- [Requirements and installation](/en/getting-started/requirements-and-installation.md)
- [First start](/en/getting-started/first-start.md)
- [Client and resource pack](/en/getting-started/client-and-resource-pack.md)
- [Troubleshooting decision tree](/en/troubleshooting/start-here.md)
- [Extension setup and architecture](/en/development/setup-and-architecture.md)
- [Version and support matrix](/en/reference/version-and-support-matrix.md)

> **Important safety boundary:** native Polymer behavior wins by default; mapping corruption never causes empty regeneration; unknown clients are always `VANILLA`; profiles cannot run scripts or download code; unsafe content is degraded, quarantined, or reported as `UNSUPPORTED`/`ERROR` instead of being disguised as success.

Product source lives at [fadeway37/PolyMc-Reborn](https://github.com/fadeway37/PolyMc-Reborn). PolyMc Reborn originated from TheEpicBlock/PolyMc and is now independently maintained; it does not imply original-author endorsement or participation. The project and these docs use `LGPL-3.0-or-later`; see [History, Security, and License](/en/project/history-security-and-license.md).
