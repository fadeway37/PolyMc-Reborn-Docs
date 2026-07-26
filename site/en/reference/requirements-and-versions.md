# Version requirements

PolyMc Reborn has precise Minecraft, Fabric, and Polymer requirements. Match the complete version set during installation rather than relying on the major version alone.

| Component | Currently supported version | Get it from |
|---|---|---|
| Minecraft | `26.1.2` | [Minecraft](https://www.minecraft.net/) |
| Java | 25 | [Adoptium](https://adoptium.net/) |
| Fabric Loader | `0.19.3` | [Fabric installer](https://fabricmc.net/use/server/) |
| Fabric API | `0.155.2+26.1.2` | [Modrinth](https://modrinth.com/mod/fabric-api/version/uLkEd5dr) |
| Polymer | `0.16.5+26.1.2` (bundled) | [Modrinth](https://modrinth.com/mod/polymer/version/tqJUyql2) |
| PolyMc Reborn | `0.9.0+26.1.2` | [Latest GitHub release](https://github.com/fadeway37/PolyMc-Reborn/releases/latest) |

The bundled Polymer JAR is the easiest choice. It already contains `polymer-core`, `polymer-blocks`, `polymer-resource-pack`, `polymer-virtual-entity`, and `polymer-registry-sync-manipulator`, so you do not need to assemble the modules individually.

## Which file to download

Server administrators need:

```
polymc-reborn-0.9.0+26.1.2.jar
```

The release also contains `polymc-reborn-api-0.9.0+26.1.2.jar`. That file is for adapter developers and is not a second server mod to install. `SHA256SUMS` lets you verify that both downloads are intact.

Version numbers belong on this page because installation depends on them, and the table will be updated when a new version replaces the current one. Features and one-off test results for a particular release stay in that release's notes rather than being repeated throughout the long-lived documentation.

## Mods that cannot be installed together

- Original PolyMc and Reborn use overlapping entry and registration paths, so they cannot load together.
- PolyMc-Extra is also incompatible with Reborn.
- A client normally needs only the matching Minecraft version and the server resource pack, not the content mods installed on the server.

For a first installation, continue with the [ten-minute quick start](../getting-started/quick-start.md).
