# PolyMc Reborn

> **For:** new server owners and server administrators

PolyMc Reborn lets a Fabric server keep real modded objects and game rules while showing supported content in forms that an ordinary Minecraft client can understand. Players do not install PolyMc Reborn or the server's content mods for this connection path. The server chooses safe vanilla-looking items, blocks, menus, or entities and can send a resource pack for their names and appearance.

Fabric is the mod loader used by the server. Polymer is the server-side toolkit that makes these client-facing forms possible. PolyMc Reborn adds planning, compatibility rules, persistent mappings, reports, and recovery around Polymer; it does not replace Polymer or take ownership away from the server.

## Is it a fit for your server?

Use it when you run the exact supported Minecraft and Fabric versions and want to test specific server-side content with unmodded clients. It can represent many ordinary items and safe block states, preserve a mod's own Polymer support, and use explicit adapters for cases that need special knowledge.

It is not a promise that every Fabric mod works. A custom client renderer cannot be recreated automatically. Complex block shapes, interactive screens, and entities need explicit support, and unsafe content is rejected or shown conservatively instead of being guessed. Read [known limitations](reference/known-limitations.md) before planning a public server.

## Where to start

- Already have a Fabric server? Follow the [ten-minute quick start](getting-started/quick-start.md).
- Building your first server? Use [install from scratch](getting-started/install-from-scratch.md).
- Want a concrete test? Run the [Farmer’s Delight walkthrough](getting-started/farmers-delight-tutorial.md).
- Something failed? Begin with the [troubleshooting decision tree](troubleshooting/start-here.md).
- Building an integration? Start at [development setup](development/setup.md).

## Download status

Downloads belong on the [PolyMc Reborn Releases page](https://github.com/fadeway37/PolyMc-Reborn/releases). The current product version is `0.4.0-rc.2+26.1.2`, but its GitHub release is still a draft. A draft is not visible as a normal public download, so there is currently no public stable or release-candidate JAR that this documentation can direct ordinary users to install. Do not use similarly named files from reposting sites. The [requirements page](reference/requirements-and-versions.md) records the exact supported stack and will be updated when a public release is available.

## Project relationship

PolyMc Reborn began as a fork of TheEpicBlock/PolyMc and is now maintained independently. The original authors are not represented as endorsing or participating in this fork. Polymer is a separate upstream project used as the backend. PolyMc-Extra is also a separate project and conflicts with this mod.

Source code and issue tracking are in the [product repository](https://github.com/fadeway37/PolyMc-Reborn). History, notices, and license details are on the [project page](project/about-history-license.md).
