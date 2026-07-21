# First start

> **For:** new server owners and server administrators

On first start, PolyMc Reborn reads configuration, asks installed integrations what they support, chooses client-facing forms, and freezes those choices for the server run. This frozen result is the mapping plan. Commands can inspect it, but cannot secretly rewrite it while players are online.

## Read startup in order

1. Start the server and wait for “Done” before connecting.
2. Find the PolyMc Reborn initialization line. Current source still prints `0.4.0-rc.1+26.1.2` here even when build metadata is `0.4.0-rc.2+26.1.2`. This known text mismatch does not identify the artifact; verify its source separately.
3. Find messages containing `pre-start plan registered` and `final plan locked`. Counts vary with installed mods.
4. Treat an error before the final plan locks as a failed start.

The run creates `config/polymc-reborn/`. Important paths are `config.json` for main settings, `compat.d/` for declarative profiles, `mappings-v1.json` for persistent assignments, `reports/` for reports, `support/` for sanitized support archives, and `backups/mappings/` for mapping backups. Some appear only when first used. Do not delete `mappings-v1.json` to refresh an appearance.

## Run the first checks

From the console, omit the slash:

```text
pmcr about
pmcr config validate
pmcr diagnostics status
pmcr mapping status
pmcr report
```

An operator can use the same commands in game with `/`. Normal results are a response from `about`, successful configuration validation, readable diagnostic and mapping status, and JSON plus Markdown reports below `reports/`. These checks do not mutate the frozen plan.

## Connect one ordinary client

Use a Minecraft `26.1.2` client without server content mods. Accept the generated resource pack. Under the default `REQUIRED` policy, refusal or download failure prevents the intended presentation path. Under `OPTIONAL`, the player may remain connected but see plain carriers, missing names, or missing models.

Pick an installed content ID and run:

```text
/pmcr why namespace:path
```

A registry ID is Minecraft's unique name for content. The command explains why a native, explicit, profile, heuristic, fallback, unsupported, or error result was selected. A fallback can be a safe, deliberately plain appearance; unsupported means PolyMc Reborn declined to guess.

Use [resource packs](../administration/resource-packs.md) before changing policy, [mappings and recovery](../administration/mappings-and-recovery.md) before removing the store, or continue to the [Farmer’s Delight walkthrough](farmers-delight-tutorial.md).
