# PolyMc Reborn

PolyMc Reborn lets your Fabric server keep real modded items, blocks, and game rules while showing them to players in forms that a vanilla Minecraft client can understand.

Here's the idea: your server runs content mods like Farmer's Delight. Players join with ordinary, unmodded Minecraft. The server translates modded objects into vanilla-friendly lookalikes — complete with a resource pack for names and textures. Your players don't install anything extra.

Under the hood, PolyMc Reborn uses [Polymer](https://github.com/Patbox/polymer) to do the actual client-facing work. What we add on top is planning, compatibility rules, persistent mappings, reports, and recovery tools.

?> **PolyMc Reborn** = the planner + rule engine. **Polymer** = the backend that builds the vanilla-friendly presentation. We don't replace Polymer; we sit on top of it.

## Is this right for your server?

Use PolyMc Reborn if:
- You're running the exact supported Minecraft and Fabric versions (see below)
- You want to test specific server-side content with vanilla clients
- You're okay with items sometimes looking like vanilla stand-ins (while still *behaving* like the real thing on the server)

Don't use it if:
- You expect every Fabric mod to work out of the box — it won't
- You need custom models, animations, or interactive screens to look exactly like the mod intended — these need explicit adapter code
- You're running a public server and haven't tested your exact mod list first

Read [known limitations](reference/known-limitations.md) before planning a public server.

## Where to start

- **Already have a Fabric server?** → [Ten-minute quick start](getting-started/quick-start.md)
- **Building from scratch?** → [Install from scratch](getting-started/install-from-scratch.md)
- **Want a real test case?** → [Farmer's Delight walkthrough](getting-started/farmers-delight-tutorial.md)
- **Something went wrong?** → [Troubleshooting](troubleshooting/start-here.md)
- **Writing an adapter?** → [Development setup](development/setup.md)

## Requirements

| Component | Version |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2` |

!> **Download note:** RC2 is publicly available as a prerelease, not a stable release. Download only `polymc-reborn-0.4.0-rc.2+26.1.2.jar` from the [RC2 release page](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.4.0-rc.2%2B26.1.2). Don't grab similarly named files from mirror sites.

## Project background

PolyMc Reborn started as a fork of [TheEpicBlock/PolyMc](https://github.com/TheEpicBlock/PolyMc) and is now maintained independently. The original authors are not involved.

- **Polymer** is the separate upstream project we use as a backend.
- **PolyMc-Extra** is a different project and conflicts with ours — don't run both.

Source code and issues live in the [product repository](https://github.com/fadeway37/PolyMc-Reborn). For history details and license info, see the [project page](project/about-history-license.md).
