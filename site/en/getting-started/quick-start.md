# Ten-minute quick start

> **For:** server administrators who already run a Fabric server

This route gets PolyMc Reborn to a first verified start. It assumes your server can already launch on its own. If terms such as Fabric Loader or `mods/` are unfamiliar, use [install from scratch](install-from-scratch.md) instead.

## Before you touch the server

You need Java 25, Minecraft `26.1.2`, Fabric Loader `0.19.3`, Fabric API `0.155.2+26.1.2`, Polymer `0.16.5+26.1.2`, and PolyMc Reborn `0.4.0-rc.2+26.1.2`. These are exact product pins, not “or newer” suggestions. The current PolyMc Reborn release is a draft, so confirm that your JAR came from a trusted project artifact rather than a repost.

Stop the server and copy the whole server directory, or at minimum its world, `mods/`, and `config/` directories. Keep that copy outside the directory you will edit.

## Install and start

1. Remove original PolyMc and PolyMc-Extra if present. Do not run them beside PolyMc Reborn.
2. Put the Fabric API, Polymer, and PolyMc Reborn JARs in the server's `mods/` directory. Put none of these server-side JARs into the ordinary test client's `mods/` directory.
3. Start the server normally and wait for the usual “Done” line. In earlier lines, look for PolyMc Reborn initialization and messages containing `pre-start plan registered` and `final plan locked`.
4. Confirm that `config/polymc-reborn/config.json` now exists. The default resource-pack policy is `REQUIRED`.
5. From the server console, run `pmcr about`. In game, an operator can run `/pmcr about`. The command should identify PolyMc Reborn and its current runtime state.
6. Run `pmcr report`. It should write current compatibility reports below `config/polymc-reborn/reports/`; it does not change mappings or gameplay.
7. Join with a matching Minecraft `26.1.2` client that does not have the server content mod installed. Accept the resource pack. With the default `REQUIRED` policy, rejecting or failing the pack prevents the supported presentation path from completing.

## What a successful first pass proves

The server loaded, froze a compatibility plan, wrote its configuration, accepted an ordinary client, and delivered the resource pack. It does not prove that every object from every installed mod is compatible. Before opening the server to players, choose concrete registry IDs and check them with `/pmcr why <registry-id>`. A registry ID is Minecraft's unique content name, such as `farmersdelight:tomato`.

If the server did not start, use [server will not start](../troubleshooting/server-wont-start.md). If the player was disconnected, use [client cannot join](../troubleshooting/client-cant-join.md). Continue with [first start](first-start.md) for a more careful inspection or the [Farmer’s Delight walkthrough](farmers-delight-tutorial.md) for a real item test.
