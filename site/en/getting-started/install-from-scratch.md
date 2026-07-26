# Install from scratch

Building your first server? This guide starts with an empty directory and takes you through Fabric, the mods, and a client connection. Learn the process in a separate test directory before bringing over an existing world.

## What you need

- **Java 25** (64-bit). Run `java -version` to check. If it says anything else, fix that first.
- The [Fabric installer](https://fabricmc.net/use/server/) — choose the server option.
- **Fabric API** `0.155.2+26.1.2` and **Polymer** `0.16.5+26.1.2` — grab these from their official Modrinth pages.
- **PolyMc Reborn** `0.9.0+26.1.2` — download `polymc-reborn-0.9.0+26.1.2.jar` from the [latest GitHub release](https://github.com/fadeway37/PolyMc-Reborn/releases/latest).
- A Minecraft `26.1.2` client for testing the connection. It does not need the server mods.

## Step 1: Create the server directory

**PowerShell:**
```powershell
New-Item -ItemType Directory pmr-test-server
Set-Location pmr-test-server
java -version
```

**Linux:**
```bash
mkdir pmr-test-server
cd pmr-test-server
java -version
```

!> If `java -version` doesn't show Java 25, stop here. Changing `JAVA_HOME` alone won't help if the `java` on your PATH still points to an older version.

## Step 2: Install Fabric Server

1. Open the Fabric installer. Select Minecraft `26.1.2` and Loader `0.19.3`.
2. Choose the **server** option and install into your test directory.
3. Run the launcher once:
   ```
   java -Xms2G -Xmx4G -jar fabric-server-launch.jar nogui
   ```
   (Adjust the filename to whatever the installer actually created.)
4. The first run will stop and ask you to accept the EULA. Open `eula.txt`, change `eula=false` to `eula=true`.
5. Start again, wait for "Done", then type `stop`. Back up the directory.

This proves Fabric itself works before we add anything else.

## Step 3: Add the mods

Create a `mods/` folder if it doesn't exist, then drop these in:

```
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
└── polymc-reborn-0.9.0+26.1.2.jar
```

The Polymer bundled JAR includes `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, and `polymer-registry-sync-manipulator` — everything PolyMc Reborn needs from Polymer.

Original PolyMc and PolyMc-Extra cannot be installed alongside Reborn. Move them out of `mods/` if they are present.

## Step 4: Start and verify

Start the server with the same launch command. If all goes well, you'll see:

- The server reaches "Done"
- PolyMc Reborn initializes and logs `final plan locked`
- `config/polymc-reborn/config.json` appears
- `pmcr about` works in the console

If something fails, don't edit mod metadata to bypass Fabric's version checks. If Fabric worked before you added these JARs, the problem is a version mismatch — see [server won't start](../troubleshooting/server-wont-start.md).

## Step 5: Connect a client

Connect from a Minecraft `26.1.2` client and accept the resource pack. The client does not need the server's content mods, Polymer, or PolyMc Reborn.

Before the first connection, run `pmcr pack build` in the server console after the plan is locked. By default, the administrator chooses when to build the final pack. If you want one automatic build on every start, see [resource packs](../administration/resource-packs.md).

This empty-server test only proves the connection path works. Next, you'll want to:

- Do a [deeper first-start inspection](first-start.md)
- Test with a real content mod using the [Farmer's Delight walkthrough](farmers-delight-tutorial.md)
- Bookmark the [version matrix](../reference/requirements-and-versions.md) for reference
