# Requirements and Installation

> Language: [简体中文](/zh-cn/getting-started/requirements-and-installation.md)

This page is for operators familiar with Fabric servers. Back up the world first and use a dedicated test instance.

| Component | Exact version |
|---|---|
| Minecraft | `26.1.2` |
| Java | `25` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer Core, Blocks, Resource Pack, Virtual Entity, Registry Sync Manipulator | `0.16.5+26.1.2` |
| PolyMc Reborn candidate | `0.4.0-rc.2+26.1.2` |

The current candidate is pre-release software, and GitHub currently has no published stable Release. Select only an explicitly published, exactly matching server JAR from the [product Releases](https://github.com/fadeway37/PolyMc-Reborn/releases). Stable means a formally published stable version; RC is a release candidate; Beta may still change; development builds are for temporary validation. Never treat a draft Release as a download.

## Installation

1. Create a Minecraft `26.1.2` Fabric server and confirm Java 25.
2. Put Fabric API, all five required Polymer modules, and the PolyMc Reborn JAR in server `mods/`.
3. Do not install PolyMc Reborn, Polymer, or server content mods on vanilla-style clients.
4. Do not install original PolyMc with the real mod ID `polymc`, or PolyMc-Extra, alongside Reborn.
5. Start once, then follow the [first-start](/en/getting-started/first-start.md) checks.

Verify a download on Linux:

```bash
sha256sum polymc-reborn-0.4.0-rc.2+26.1.2.jar
java -version
```

Windows PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 .\polymc-reborn-0.4.0-rc.2+26.1.2.jar
java -version
```

Compare SHA-256 character-for-character with the trusted checksum manifest from the same Release. If no verifiable published asset and checksum exist, do not substitute a draft, Actions Artifact, or third-party mirror.

## Minimum installation checklist

- [ ] Every version matches exactly and Java reports 25.
- [ ] Dependencies and Reborn exist only in server `mods/`.
- [ ] No PolyMc/PolyMc-Extra conflict implementation is present.
- [ ] The world, `config/`, and mod list are backed up.
- [ ] The JAR SHA-256 and release source were verified.

> **Safety boundary:** `fabric.mod.json` requires Minecraft exactly `26.1.2`, Java at least 25, Fabric API at least the pinned version, and Polymer modules exactly `0.16.5+26.1.2`. Do not use dynamic dependencies or mix Minecraft releases.
