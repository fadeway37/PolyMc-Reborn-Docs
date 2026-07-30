# Ten-minute quick start

If you already have a working Fabric server, this page gets PolyMc Reborn running in about ten minutes. If you're starting from zero, use [install from scratch](install-from-scratch.md) instead.

## What you need

PolyMc Reborn is currently built for this exact version set:

| Component | Version |
|---|---|
| Java | 25 |
| Minecraft | `26.1.2` |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` (bundled JAR) |
| PolyMc Reborn | `0.9.1+26.1.2` |

Get `polymc-reborn-0.9.1+26.1.2.jar` from the [latest GitHub release](https://github.com/fadeway37/PolyMc-Reborn/releases/latest).

Before starting, it is worth stopping the server and copying the whole directory. Keep at least the world, `mods/`, and `config/` so you can return to the previous state if a version or mapping problem appears.

## Install and start

1. Move original PolyMc and PolyMc-Extra out of `mods/` if present; they conflict with Reborn.
2. Put Fabric API, Polymer, and PolyMc Reborn JARs into the server's `mods/` folder.
3. Start the server. Wait for the "Done" line.
4. Watch the startup log for PolyMc Reborn messages — look for `pre-start plan registered` and `final plan locked`.
5. Check that `config/polymc-reborn/config.json` exists. The default resource pack policy is `REQUIRED`. If the client is not on the server computer, configure a reachable download address as described on the [resource-pack page](../administration/resource-packs.md), then restart.
6. Run `pmcr about` in the server console. You should see PolyMc Reborn's version and runtime state.
7. Run `pmcr report` — it writes compatibility reports under `config/polymc-reborn/reports/`.
8. Run `pmcr pack build`. The default is for an administrator to build the final pack manually; the command prints its content UUID, both hashes, and download address.
9. Join from a Minecraft `26.1.2` client. The server's content mods do not need to be installed there. Accept the resource pack when prompted.

?> The default `REQUIRED` policy stops the connection when the pack is declined or cannot be downloaded, so players do not enter with a collection of indistinguishable vanilla stand-ins.

## What a successful run proves

Your server loaded, froze a compatibility plan, accepted a vanilla client, and delivered the resource pack. That's a good start — but it doesn't mean every item from every mod is compatible.

Pick a specific item and run:

```
/pmcr why farmersdelight:tomato
```

This tells you how PolyMc Reborn chose to represent that item. The ID `farmersdelight:tomato` is a Minecraft registry ID — a unique name for a piece of content. Use it to test one thing at a time before opening the server to players.

## Next steps

| If... | Then... |
|---|---|
| Server didn't start | [Server won't start](../troubleshooting/server-wont-start.md) |
| Client got disconnected | [Client can't join](../troubleshooting/client-cant-join.md) |
| Everything worked | [First start deep-dive](first-start.md) or [Farmer's Delight walkthrough](farmers-delight-tutorial.md) |
