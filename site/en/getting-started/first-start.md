# First start

When PolyMc Reborn starts for the first time, it does a few things in order: reads your config, asks every installed adapter what it supports, picks client-facing forms for each piece of content, and freezes those choices. That frozen result is the **mapping plan**. Commands can inspect it, but nothing can secretly change it while players are online.

## Read the startup log

1. Start the server and wait for "Done".
2. Find `PolyMc Reborn 0.9.1+26.1.2 initializing for Minecraft 26.1.2`. It should match the [version requirements](../reference/requirements-and-versions.md).
3. Look for `pre-start plan registered` and `final plan locked`. Expect to see several of each, depending on your mods.
4. If you see an error *before* `final plan locked`, the start failed.

## What got created

The first run creates `config/polymc-reborn/` with these key files:

| Path | What it is |
|---|---|
| `config.json` | Main settings |
| `compat.d/` | Folder for declarative compatibility profiles |
| `mappings-v1.json` | Persistent mapping assignments |
| `reports/` | Compatibility reports |
| `support/` | Sanitized support archives |
| `backups/mappings/` | Mapping backups |

Some only appear when first used. 

`mappings-v1.json` is part of the server's saved state, not a cache. Deleting it to "refresh" an appearance can change existing items or break the relationship between the world and its mappings, so back it up with the world.

## Run the first checks

From the server console (omit the slash) or in-game as an operator (with `/`):

```
pmcr about
pmcr config validate
pmcr diagnostics status
pmcr mapping status
pmcr report
pmcr pack build
```

Expected results: `about` responds with version info, config validation passes, diagnostics and mapping status return readable output, reports appear under `reports/`, and pack build returns a content UUID, SHA-1, SHA-256, and download address.

## Connect from the client

Join from a Minecraft `26.1.2` client and accept the resource pack. The server's content mods do not need to be installed there. If the player is not on the server computer, first confirm that `resource_pack_host.public_base_url` is reachable from the player's network.

?> Under the default `REQUIRED` policy, refusing the pack stops the connection. Under `OPTIONAL`, the player stays connected but items may show plain carriers with missing names or models.

Once connected, test a specific piece of content:

```
/pmcr why farmersdelight:tomato
```

The output explains why a native, explicit, profile, heuristic, fallback, unsupported, or error result was chosen. A fallback can be fine — it just means a deliberate plain-looking stand-in is used while the server-side identity and behavior stay intact. "Unsupported" means PolyMc Reborn refused to guess.

## Where to go from here

| If you want to... | Read... |
|---|---|
| Understand resource pack policy | [Resource packs](../administration/resource-packs.md) |
| Manage the Mapping Store | [Mappings and recovery](../administration/mappings-and-recovery.md) |
| Test a real content mod | [Farmer's Delight walkthrough](farmers-delight-tutorial.md) |
