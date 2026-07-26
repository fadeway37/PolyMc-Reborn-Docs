# Farmer's Delight Refabricated walkthrough

This is a hands-on tutorial. We'll add Farmer's Delight Refabricated (a farming and cooking Mod) to a test server, check a Tomato manually, and explain the broader 0.9 release evidence. The server keeps the real Mod objects and mechanics while an ordinary client receives safe vanilla forms and a generated resource pack.

**What you'll test manually:** server start, an ordinary client joining, resource-pack acceptance, Tomato use, and reconnect. The formal 0.9 gate separately covers cutting, crops, a cabinet, a live cooking pot, a heated stove, a four-serving feast, Nourishment, a bowl remainder, and the loaded-recipe display audit.

?> **Scope matters:** the locked `26.1-3.6.7+refabricated` benchmark classifies 551 of 671 entries as `SUPPORTED` and 120 as `DEGRADED`; it does not claim total Farmer's Delight equivalence. Eleven of seventeen gameplay groups are partial and three remain untested.

## Before you start

Work on a **copy** of your server, not your production world. Back up that copy outside the directory you'll change.

### Exact versions you'll use

| Component | Version |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| Polymer | `0.16.5+26.1.2` (bundled JAR) |
| PolyMc Reborn | `0.9.0+26.1.2` |
| Farmer's Delight Refabricated | `26.1-3.6.7+refabricated` |

You'll also need a clean Minecraft `26.1.2` test client — **no** Farmer's Delight, no PolyMc Reborn, no Polymer. This is the server-only path we're testing.

## Step 1: Download the mods

Download `polymc-reborn-0.9.0+26.1.2.jar` from the [official 0.9.0 release](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2). Do not substitute a similarly named file from a mirror.

Get Farmer's Delight Refabricated from [its Modrinth page](https://modrinth.com/mod/farmers-delight-refabricated). Select the Fabric file for Minecraft `26.1.2`, version `26.1-3.6.7+refabricated`. The verified filename is:

```
FarmersDelight-26.1-3.6.7+refabricated.jar
```

Verify the SHA-256 hash we locked against:

```
25adee6361b37f1e559373bf6aedc90fa62b2da8ab084e3dee53f037ffcac636
```

**PowerShell:**
```powershell
(Get-FileHash .\FarmersDelight-26.1-3.6.7+refabricated.jar -Algorithm SHA256).Hash.ToLower()
```

**Linux:**
```bash
sha256sum FarmersDelight-26.1-3.6.7+refabricated.jar
```

The hash must match exactly. Avoid reposting sites — a matching filename proves nothing about authorship, loader, or integrity.

## Step 2: Set up the server

With the server stopped, your `mods/` folder should look like this:

```
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
├── polymc-reborn-0.9.0+26.1.2.jar
└── FarmersDelight-26.1-3.6.7+refabricated.jar
```

?> Don't put any of these JARs in your clean test client's `mods/`. No original PolyMc. No PolyMc-Extra.

## Step 3: Start and check the plan

Start the server. Before connecting anyone, confirm:

- Fabric starts without missing-dependency errors
- PolyMc Reborn initializes and logs `final plan locked`
- Farmer's Delight appears in the loaded mod list
- `config/polymc-reborn/config.json` and `mappings-v1.json` exist
- No errors say the plan, mapping store, or resource pack failed

Then run these in the console:

```
pmcr about
pmcr config validate
pmcr mapping validate
pmcr report
pmcr pack build
pmcr why farmersdelight:tomato
```

If anything fails, stop here. Don't connect a client yet. Head to [server won't start](../troubleshooting/server-wont-start.md) or [configuration problems](../troubleshooting/configuration-and-mappings.md).

## Step 4: Connect the clean client

Join with your Minecraft `26.1.2` client — the one without Farmer's Delight.

!> The default `REQUIRED` resource pack policy means: **accept the pack, or you won't connect.** If they refuse or the download fails, the connection path stops. Under `OPTIONAL`, they might get in but with plain-looking items and missing names.

A successful join means the player reaches the world without a registry-sync or decoder disconnect. If not, check [client can't join](../troubleshooting/client-cant-join.md).

## Step 5: Test the Tomato — the full baseline

From the console (replace `<player>` with your name):

```
give <player> farmersdelight:tomato 4
```

Or in-game:

```
/give @s farmersdelight:tomato 4
```

You should see 4 items in your inventory. They might look like a vanilla item (that's the "carrier" — a deliberate stand-in). But the server still stores the real `farmersdelight:tomato` and runs Farmer's Delight's actual food behavior underneath.

Now run through the full test:

1. Put the Tomatoes in your hotbar.
2. Get hungry (you can't eat at full hunger).
3. Eat one Tomato. The stack should decrease by 1 and hunger should change. ✔
4. Drop one Tomato and pick it back up. Same item, same stack. ✔
5. Disconnect, reconnect with the same clean client, accept the pack again.
6. The remaining Tomatoes are still there and usable. ✔

Don't test more Farmer's Delight content until this sequence passes.

## What the 0.9 release gate additionally proves

The automated ordinary-client scenario also passed these real server-authoritative interactions:

- cutting-board placement, loading, visual observation, cutting, knife durability, and cleanup;
- Tomato planting, bone-meal growth, and harvesting;
- cabinet opening and a cooking-pot menu with live progress, Tomato Sauce completion, bowl input, and Shift-click result transfer;
- a lit stove heating the pot;
- all four serving states of a Roast Chicken feast, empty-tray cleanup, Nourishment icon/timer projection, and the returned bowl;
- resource-pack hash stability and reconnect;
- safe browse-only displays for 308 of 310 loaded Farmer's Delight recipes, including 107 cutting recipes synthesized by the generic path.

These checks use no Farmer's Delight-specific production branch. They still do not cover every food, automation route, game mode, concurrent menu, restart/removal transition, or reference-client visual. In particular, 98 blocks retain measured rather than exact vanilla collision/outline contracts.

## Step 6: Understand the mapping

Run:

```
/pmcr why farmersdelight:tomato
```

The output tells you which strategy was used. Here's what each status means:

| Status | What it means |
|---|---|
| `NATIVE` | Farmer's Delight already provides Polymer behavior — protected by default |
| `EXPLICIT` | A registered adapter or admin rule chose this form |
| `PROFILE` | A declarative compatibility profile matched |
| `HEURISTIC` | An automatic rule recognized a safe case |
| `FALLBACK` | A conservative vanilla carrier was used. This is fine if identity and behavior stay correct |
| `UNSUPPORTED` | No safe form — don't force this object onto vanilla clients |
| `ERROR` | Planning failed. Investigate before anyone connects |

The "provider tier" tells you which source won. Native Polymer normally wins unless you've deliberately overridden it.

## Common failures

| Symptom | Most likely cause | What to check |
|---|---|---|
| Server crashes during start | Wrong Java or incompatible JAR | Compare every version with the table, then see [server start issues](../troubleshooting/server-wont-start.md) |
| Missing dependency message | Fabric API or Polymer modules absent | Check `mods/` against the list in Step 2 |
| Clean client won't join | Version mismatch or registry packet issue | Save both logs, see [client connection](../troubleshooting/client-cant-join.md) |
| Resource pack download fails | Network issue, stale cache, or hash mismatch | See [pack problems](../troubleshooting/resource-pack-or-models.md) |
| Tomato looks like plain vanilla item | Conservative carrier is in use — that's normal | Check `/pmcr why` and the pack state before calling it broken |
| Tomato name is wrong | Pack was refused, stale, or didn't load | Clear the client's server-pack cache and reconnect |
| Can't eat the Tomato | Hunger is full or server behavior failed | Get hungry, retry, check the server log |
| Item disappears after reconnect | Persistence or mapping problem | Stop testing, validate `mappings-v1.json` |
| `/pmcr why` says `UNSUPPORTED` | No safe decision exists | Don't force it. Save the report, look for an adapter |
| Other Farmer's Delight content fails | It's outside the tested scope | Test that ID separately. See [content troubleshooting](../troubleshooting/content-doesnt-work.md) |

## Removing or rolling back

!> Don't delete Farmer's Delight from a live production server while modded objects exist in worlds or inventories. Removing the mod removes the registry entries. A vanilla carrier is just a display — it never converts the real modded item into a vanilla one.

To remove safely:
1. Stop the test server.
2. Back up the world, config, `mods/`, and `mappings-v1.json` together.
3. Check where Farmer's Delight objects are used in the world.
4. Rehearse removal on a copy first.

To roll back: restore the world, mod set, config, and Mapping Store from the **same matching backup**. For mapping-only recovery, use:

```
pmcr mapping rollback <backup-id>
```

Then restart, validate, and retest.

## Wrap-up

When your manual baseline passes, write down:
- The exact versions you used
- The scenarios you personally tested
- Whether they passed or failed

Say `FULL_FOR_TESTED_SCOPE` only for the scenarios you actually tested — not for "all of Farmer's Delight." The release benchmark's 551/120 classification is broader evidence, but it keeps every degraded and untested boundary visible.
