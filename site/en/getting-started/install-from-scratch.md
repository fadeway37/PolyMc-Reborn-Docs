# Install from scratch

> **For:** new server owners

This guide builds a small Fabric test server. Fabric Loader starts Minecraft with server mods; Fabric API is a shared library those mods use. Work in a test directory, not in the only copy of a live world.

## What you need

- A 64-bit Java 25 runtime. `java -version` must report 25.
- The official Fabric installer from [fabricmc.net](https://fabricmc.net/use/server/).
- Fabric API `0.155.2+26.1.2` and Polymer `0.16.5+26.1.2` from their official project pages.
- A trusted PolyMc Reborn `0.4.0-rc.2+26.1.2` artifact. Its release is currently a draft, so ordinary public download is not yet available.
- A separate Minecraft `26.1.2` client for connection testing.

## 1. Create the directory

PowerShell:

```powershell
New-Item -ItemType Directory pmr-test-server
Set-Location pmr-test-server
java -version
```

Linux:

```bash
mkdir pmr-test-server
cd pmr-test-server
java -version
```

Stop if the first version line does not show Java 25. Changing `JAVA_HOME` is not enough if `java` on the command path still points elsewhere.

## 2. Install Fabric Server

In the official installer, select Minecraft `26.1.2` and Loader `0.19.3`, choose the server option, and install into this directory. Allow it to download the Minecraft server. A normal result includes a Fabric launcher JAR and launcher properties.

Run the launcher once:

```text
java -Xms2G -Xmx4G -jar fabric-server-launch.jar nogui
```

Use the actual filename shown by the installer if it differs. The first run normally stops until the EULA is accepted. Read `eula.txt` and, if you accept it, change `eula=false` to `eula=true`. Start again, wait for “Done”, type `stop`, and back up the directory. This proves Fabric works before PolyMc Reborn is added.

## 3. Add the server mods

Create `mods/` if needed and place these dependencies there:

```text
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
└── polymc-reborn-0.4.0-rc.2+26.1.2.jar
```

Publisher prefixes may differ, but versions and mod identities must match. The bundled Polymer JAR supplies `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, and `polymer-registry-sync-manipulator`. Do not add original PolyMc or PolyMc-Extra.

## 4. Start and verify

Start with the same command. The server should reach “Done”, PolyMc Reborn should initialize and lock its final plan, `config/polymc-reborn/config.json` should appear, and `pmcr about` should work in the console.

Replace any JAR named by a version or dependency error; do not edit mod metadata to bypass it. If Fabric worked before adding these JARs, use [server will not start](../troubleshooting/server-wont-start.md).

## 5. Connect a client

Use a Minecraft `26.1.2` client without the server content mods, Polymer, or PolyMc Reborn. Connect and accept the resource pack. This empty-server check proves only the connection path. Continue with [first start](first-start.md), then test one content mod on a server copy. The central [requirements page](../reference/requirements-and-versions.md) has the official project links and exact matrix.
