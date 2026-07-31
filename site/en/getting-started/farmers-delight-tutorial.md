# Farmer's Delight Refabricated walkthrough

This walkthrough uses Farmer's Delight Refabricated as a complete example of installing a content mod, building the resource pack, and trying it in game. The same approach works when you evaluate another content mod: install it on a test server, join from a client without that content mod, and check the gameplay your server will actually use. Replace the file names, registry IDs, and test cases below with the ones that belong to the mod you are evaluating.

The example installs Farmer's Delight Refabricated on the server and then joins with a Minecraft client that does not have the server-side mods installed. By the end, you will know whether the resource pack arrived, whether a Tomato works, and how to check the other parts of the mod that matter to your server.

It helps to set expectations first. Common items, crops, cutting boards,
cabinets, cooking pots, feasts, Canvas Signs, and several visual feedback
paths have useful server-side presentations. The overall experience still
should not be treated as nearly identical to installing Farmer's Delight on
the client. Some block collision, effect icons, special screens, particle
motion, and less common interactions may be simplified or not covered yet.
Trying the gameplay your server actually uses remains the best compatibility
test.

## Prepare a test server

Make a copy of your server instead of using a live world for the first attempt. This version set reproduces the walkthrough:

| Component | Version |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` (bundled JAR) |
| PolyMc Reborn | `0.9.1+26.1.2` |
| Farmer's Delight Refabricated | `26.1-3.6.7+refabricated` |

Download `polymc-reborn-0.9.1+26.1.2.jar` from the [latest PolyMc Reborn release](https://github.com/fadeway37/PolyMc-Reborn/releases/latest). Get Farmer's Delight Refabricated from its [Modrinth page](https://modrinth.com/mod/farmers-delight-refabricated) and choose the Fabric file named `FarmersDelight-26.1-3.6.7+refabricated.jar`.

To confirm that your Farmer's Delight download is the same file used by this walkthrough, check its SHA-256:

```
25adee6361b37f1e559373bf6aedc90fa62b2da8ab084e3dee53f037ffcac636
```

PowerShell:

```powershell
(Get-FileHash .\FarmersDelight-26.1-3.6.7+refabricated.jar -Algorithm SHA256).Hash.ToLower()
```

Linux:

```bash
sha256sum FarmersDelight-26.1-3.6.7+refabricated.jar
```

## Install the server mods

Stop the server and put these files in `mods/`:

```
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
├── polymc-reborn-0.9.1+26.1.2.jar
└── FarmersDelight-26.1-3.6.7+refabricated.jar
```

The client joining the server only needs the matching Minecraft `26.1.2`. It does not need Farmer's Delight, Polymer, or PolyMc Reborn. Original PolyMc and PolyMc-Extra conflict with Reborn, so do not install them on the server either.

## Start the server and build the resource pack

Start the server and wait for `Done` in the console. Then run:

```
pmcr about
pmcr config validate
pmcr mapping validate
pmcr report
pmcr pack build
pmcr why farmersdelight:tomato
```

The configuration and mapping checks should pass, the pack command should return a digest and an entry count, and the last command should explain how the Tomato will be shown to the client.

If one of these commands reports an error, hold off on connecting players. See [Server will not start](../troubleshooting/server-wont-start.md) for startup trouble or [Configuration and mapping problems](../troubleshooting/configuration-and-mappings.md) for state problems.

## Join from the client

Connect with the Minecraft client prepared above and accept the server resource pack. The default configuration requires the pack. If it is rejected or cannot be downloaded, the connection stops because many items would otherwise appear as hard-to-distinguish vanilla stand-ins.

Once you are in the world, start with a single Tomato instead of handing out the whole mod at once.

## Check a Tomato

In the console, replace `<player>` with the player's name:

```
give <player> farmersdelight:tomato 4
```

Or run this in game:

```
/give @s farmersdelight:tomato 4
```

The Tomato may use a vanilla item for its visible form, but the server still stores a real `farmersdelight:tomato`. Try these steps:

1. Move the Tomatoes between inventory and hotbar slots.
2. Eat one while hungry and confirm that the count and hunger bar change.
3. Drop one and pick it up again.
4. Leave and rejoin, then confirm the remaining Tomatoes are present and still usable.

If all four work, the Tomato path is ready for further use. When its appearance seems too simple, first confirm that the resource pack loaded, then read `/pmcr why farmersdelight:tomato`.

## Try the gameplay your server needs

The Tomato is only a small check. Before opening a server with Farmer's Delight, it is useful to try the routes your players will actually use:

- plant, grow, and harvest crops;
- place a cutting board, process food with a knife, and check durability;
- open a cabinet and move items;
- add ingredients and containers to a cooking pot, watch progress, and take the result;
- put items into a basket or skillet and check that the visible item follows
  the real stored stack;
- place a feast, take each serving, and check the empty container;
- write on both faces of a Canvas Sign and confirm its text still updates after
  reconnecting; plain content should remain, while rich formatting and click
  actions may be simplified;
- trigger steam, sparkle, and similar feedback and check that the particle uses
  its own artwork without a missing-texture square; custom motion can still
  differ from a modded client;
- if you use throwable food, check its visible item, movement, hit result, and
  dropped or applied result separately;
- leave and rejoin, then check block state, inventory contents, and the resource pack again.

These are common routes, not a complete compatibility list. Add automation, unusual recipes, entities, or specific block states when they matter to your server.

## Read `/pmcr why`

The status in this command describes one piece of content. It is not a score for the entire mod:

| Status | Practical meaning |
|---|---|
| `NATIVE` | The mod already supplies its own Polymer presentation. |
| `EXPLICIT` / `PROFILE` / `HEURISTIC` | Reborn found a registered rule, a data rule, or a recognised safe pattern. |
| `FALLBACK` | The client sees a simpler vanilla form. This can be fine when the real behaviour works. |
| `UNSUPPORTED` | Reborn does not currently have a reliable client form for this content. Keep it away from players for now. |
| `ERROR` | Planning failed for this entry; check the log and report first. |

## Common problems

| Symptom | First thing to check |
|---|---|
| The server does not start | Java, Minecraft, and all four JAR versions match the table |
| The client cannot join | Client Minecraft version, resource-pack prompt, and the first server and client errors |
| The Tomato looks like a plain item | Whether the resource pack loaded and whether `/pmcr why` describes a simplified form |
| The Tomato cannot be eaten | The player is hungry and the server log has no use error |
| Content disappears after reconnecting | Stop the test and check world saving and `mappings-v1.json` |
| Other Farmer's Delight content fails | Run `/pmcr why` for its exact registry ID, then see [Content troubleshooting](../troubleshooting/content-doesnt-work.md) |

## Removing or rolling back

The vanilla-looking client form is only a presentation. The world still stores Farmer's Delight content, so removing the mod directly from a production world that uses it can lose that content.

A safer route is to stop the server, back up the world, `mods/`, configuration, and `mappings-v1.json` together, and rehearse the removal in a copy. To restore a mapping backup, use:

```
pmcr mapping rollback <backup-id>
```

The world, mods, and configuration also need to come from the same backup set. Restoring mappings alone cannot bring back content from a removed mod.

## Where to go next

After the walkthrough works, list the Farmer's Delight features your server will actually use and mark each one as working, visually simplified, or not ready. That gives players a much clearer picture than a benchmark count or a blanket "fully supported" claim.
