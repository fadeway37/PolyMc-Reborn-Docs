# History, Security, and License

> Language: [简体中文](/zh-cn/project/history-security-and-license.md)

PolyMc Reborn began as a fork of [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc), then moved to the independent [fadeway37/PolyMc-Reborn](https://github.com/fadeway37/PolyMc-Reborn) repository. It is community maintained and does not imply endorsement, participation, sponsorship, or support by the original PolyMc authors. We thank TheEpicBlock and all original PolyMc and Reborn contributors.

Polymer is the current client-presentation backend dependency. PolyMc-Extra is a separate project; Reborn declares a conflict and copied no source from it. The original PolyMc logo is not reused because an independent artwork license is unconfirmed.

The project and these docs use `LGPL-3.0-or-later`. Files adapted from PolyMc retain upstream copyright/license headers; new Java uses SPDX. Minecraft and mod assets remain under their own terms, and pack generation grants no redistribution right.

## Security and support

Only current `main` and the latest release line receive security fixes. Current targeting is Minecraft `26.1.2` only, and the candidate is pre-release. Report vulnerabilities through the product repository's private [Security Advisory](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new), including version, impact, minimal reproduction, and attack prerequisites. Do not publish Tokens, player data, production paths, worlds, or weaponized proof of concept.

Permanent boundaries: Profiles are data only; resource paths/sizes are bounded; Mapping corruption, future Schema, and capacity exhaustion fail explicitly; unknown clients are `VANILLA`; mods run with server privileges and Reborn is not a sandbox.

Current fail-closed features are Creative Reverse Mapping (true blocks startup), Packet Transform/general packet fallback (unimplemented/disabled), and `TRUSTED_MODDED` (future value without authentication). Support statements must be scoped to exact versions, registry entries, and verified behavior.
