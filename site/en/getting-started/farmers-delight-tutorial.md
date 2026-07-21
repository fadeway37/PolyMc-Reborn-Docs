# Farmer’s Delight Refabricated walkthrough

> **For:** new server owners and server administrators

This walkthrough adds one real content mod to a test server and checks one item from installation through reconnect. Farmer’s Delight Refabricated expands farming and cooking, so it is useful for showing the difference between a real server item and the vanilla-compatible form seen by a client.

The locked product test baseline marks `FULL_FOR_TESTED_SCOPE` for four scenarios: server start, an ordinary client joining, eating a Tomato, and reconnecting. That label means every scenario named here passed. It does **not** claim that every Farmer’s Delight block, screen, entity, recipe, animation, or client effect is compatible. This guide deliberately validates only `farmersdelight:tomato`; no Farmer’s Delight block has a confirmed safe end-to-end result in the current baseline.

## 1. Prepare a disposable server

Do not start with your only production world. Make a full copy and keep a second backup outside the directory you will change.

Use this exact stack:

| Component | Version or rule |
|---|---|
| Minecraft | `26.1.2` |
| Java | 25 |
| Fabric Loader | `0.19.3` |
| Fabric API | `0.155.2+26.1.2` |
| PolyMc Reborn | `0.4.0-rc.2+26.1.2`, trusted project artifact |
| Polymer | `0.16.5+26.1.2` bundled JAR |
| Farmer’s Delight Refabricated | `26.1-3.6.7+refabricated` |
| Farmer’s Delight mod ID | `farmersdelight` |
| Tested item | `farmersdelight:tomato` |

For this Farmer’s Delight version, the required mod dependency beyond Minecraft and Loader is Fabric API. Recipe Viewer and JEI integrations are optional and are not part of this walkthrough. PolyMc Reborn separately requires the Polymer modules supplied by the bundled Polymer JAR.

Prepare a Minecraft `26.1.2` test client that does **not** have Farmer’s Delight, PolyMc Reborn, or Polymer installed. That clean client tests the server-only presentation path. A client with the same content mod installed would be a different scenario.

## 2. Download from the project sources

Get PolyMc Reborn only from its [GitHub Releases page](https://github.com/fadeway37/PolyMc-Reborn/releases) or another artifact explicitly supplied by its maintainers. At the time this page was verified, `v0.4.0-rc.2+26.1.2` was still a draft and therefore not an ordinary public download. If you do not have trusted access to that artifact, stop here rather than substituting a similarly named file.

Get Farmer’s Delight Refabricated from its [official Modrinth project](https://modrinth.com/mod/farmers-delight-refabricated). In the version list, select the Fabric file for Minecraft `26.1.2` with version `26.1-3.6.7+refabricated`. The verified filename is:

```text
FarmersDelight-26.1-3.6.7+refabricated.jar
```

The product lock records SHA-256:

```text
25adee6361b37f1e559373bf6aedc90fa62b2da8ab084e3dee53f037ffcac636
```

Check the downloaded file in PowerShell:

```powershell
(Get-FileHash .\FarmersDelight-26.1-3.6.7+refabricated.jar -Algorithm SHA256).Hash.ToLower()
```

On Linux:

```bash
sha256sum FarmersDelight-26.1-3.6.7+refabricated.jar
```

The hexadecimal value must match exactly. Check the other JARs against checksums supplied by their own trusted release source; this guide does not invent hashes for a draft artifact. Avoid reposting sites because a matching filename does not establish the author, target loader, game version, or file integrity.

## 3. Install only the needed server files

With the server stopped, `mods/` should contain the four relevant JARs:

```text
mods/
├── fabric-api-0.155.2+26.1.2.jar
├── polymer-bundled-0.16.5+26.1.2.jar
├── polymc-reborn-0.4.0-rc.2+26.1.2.jar
└── FarmersDelight-26.1-3.6.7+refabricated.jar
```

Filename prefixes for the first three may vary; identities and versions may not. Polymer is a server dependency. Do not put these four JARs in the clean test client's `mods/`. Do not install original PolyMc or PolyMc-Extra beside PolyMc Reborn.

## 4. Start and check the plan

Start the server and wait for “Done”. Before entering the world, confirm:

- Fabric reports no missing or incompatible dependency;
- PolyMc Reborn initializes and logs `final plan locked`;
- Farmer’s Delight is present in the loaded mod list;
- `config/polymc-reborn/config.json` and `mappings-v1.json` exist after the relevant services write them;
- no error says the compatibility plan, mapping store, or resource pack failed.

Run from the console:

```text
pmcr about
pmcr config validate
pmcr mapping validate
pmcr report
pmcr why farmersdelight:tomato
```

The commands should respond and the report should appear below `config/polymc-reborn/reports/`. If startup or validation fails, do not connect a player. Go to [server will not start](../troubleshooting/server-wont-start.md) or [configuration and mapping problems](../troubleshooting/configuration-and-mappings.md).

## 5. Connect the clean client

Connect the Minecraft `26.1.2` client without Farmer’s Delight. This checks whether an ordinary client can understand what the server sends; it is not the internal automated client driver.

The default `resource_pack_policy` is `REQUIRED`. Accept the pack prompt and wait for it to finish. If an administrator deliberately chose `OPTIONAL`, refusing may still allow entry but names, textures, and models can be missing. `DISABLED` means the generated pack is not sent, so this is not an equivalent visual test. Under `REQUIRED`, a refusal or failed download should stop the intended connection path rather than leave the player with an unsafe partial state.

A successful result is that the player reaches the world without a registry-sync or decoder disconnect. If not, use [client cannot join](../troubleshooting/client-cant-join.md) and keep both server and client logs.

## 6. Give and use four Tomatoes

From the server console, replace `<player>` with the exact player name:

```text
give <player> farmersdelight:tomato 4
```

An operator in game can use:

```text
/give @s farmersdelight:tomato 4
```

The inventory should gain exactly four items. The ordinary client may see a vanilla item used as a safe carrier rather than a custom Tomato shape. A carrier is only the client-facing form: the server still stores a real `farmersdelight:tomato` and runs Farmer’s Delight food behavior. With the resource pack loaded, the displayed name and any presentation text should identify the intended item; do not decide solely from the vanilla silhouette. A plain-looking carrier is a display downgrade, while failure to receive or eat the real item is a logic failure.

Test the whole narrow baseline:

1. Put the Tomatoes in the hotbar and select them.
2. Become hungry enough to eat normal food; food cannot be consumed at full hunger.
3. Use one Tomato and check that the stack decreases by one and server-controlled hunger behavior occurs.
4. Drop one Tomato and pick it back up. Confirm its identity and stack are retained.
5. Disconnect normally, reconnect with the same clean client, and accept the pack again if prompted.
6. Confirm the remaining Tomatoes are still present and can be selected.

Do not add more Farmer’s Delight content until this sequence works.

## 7. Ask why this representation was chosen

Run:

```text
/pmcr why farmersdelight:tomato
```

The exact wording and counts depend on the current plan, so do not compare it with a fabricated sample. Read the registry ID, selected status, provider tier, chosen client form, and decision explanation reported by your build.

- `NATIVE` means the content already has protected Polymer behavior.
- `EXPLICIT` means a registered adapter or administrator rule selected it.
- `PROFILE` means a declarative compatibility profile matched it.
- `HEURISTIC` means a bounded automatic rule recognized a safe case.
- `FALLBACK` means a conservative carrier was used. It is not automatically a defect if identity and server behavior remain correct.
- `UNSUPPORTED` means no safe representation was accepted. Stop using that object with ordinary clients, collect the report, and seek an adapter or profile rather than forcing a global override.
- `ERROR` means planning failed and needs investigation.

The provider tier explains which source won. Native Polymer comes before replacement rules unless the narrow rule and dangerous global override both authorize replacement. See [compatibility reports](../administration/compatibility-reports.md) and [statuses and terms](../reference/statuses-and-terms.md) for the full reading guide.

## No block claim in this tutorial

The current locked Farmer’s Delight scope proves the Tomato interaction, not a block. This page therefore does not name a block to place or promise block compatibility. To evaluate another registry ID, run `/pmcr why <registry-id>`, inspect the report, and test it on a disposable world using [modded content troubleshooting](../troubleshooting/content-doesnt-work.md).

## Common failures

| Symptom | Most likely first suspect | First check |
|---|---|---|
| Server exits during start | Wrong Java or an incompatible JAR | Compare every version with the table; then see [server start](../troubleshooting/server-wont-start.md). |
| Missing dependency message | Fabric API or required Polymer modules absent | Check the server `mods/` list and the named dependency. |
| Clean client cannot join | Version mismatch, registry packet, or pack enforcement | Preserve both logs and use [client connection](../troubleshooting/client-cant-join.md). |
| Resource pack download fails | Unreachable pack, stale cache, or hash mismatch | Use [resource-pack troubleshooting](../troubleshooting/resource-pack-or-models.md). |
| Tomato looks like an ordinary vanilla item | A conservative carrier is in use | Check `/pmcr why` and the pack state before calling it broken. |
| Tomato name is wrong | Pack was refused, stale, or failed to load | Reconnect after clearing only the client's server-pack cache. |
| Tomato cannot be eaten | Hunger is full or server behavior failed | Become hungry, retry one item, and check the server log. |
| Item changes or disappears after reconnect | Persistence, mapping, or registry-set problem | Stop testing and validate `mappings-v1.json`. |
| `/pmcr why` says `UNSUPPORTED` | No safe decision exists | Do not force it; save the report and seek explicit support. |
| Other Farmer’s Delight content fails | It is outside this tested scope | Test its exact ID separately; see [content troubleshooting](../troubleshooting/content-doesnt-work.md). |

## Remove or roll back safely

Do not delete Farmer’s Delight from a live production server while its objects may exist in worlds or inventories. Stop the test, back up the world, configuration, `mods/`, and `mappings-v1.json` together, and check where Farmer’s Delight content is used. Removing the mod can remove registered objects; the vanilla carrier never converts them into vanilla server items.

Rehearse removal on a copy. If you must restore, return the world, exact mod set, configuration, and Mapping Store from one matching backup. Use `pmcr mapping rollback <backup-id>` only for the mapping backup it identifies, follow the restart path, and validate again. Never delete the Mapping Store as a generic repair.

When the Tomato checks pass, record the exact versions and the four scenarios you actually ran. Describe the result as `FULL_FOR_TESTED_SCOPE` only for those scenarios, not for Farmer’s Delight as a whole.
