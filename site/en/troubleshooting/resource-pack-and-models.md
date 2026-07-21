# Resource Pack and Models

> Language: [简体中文](/zh-cn/troubleshooting/resource-pack-and-models.md)

## Symptoms

Download fails or is declined; Missing Model/purple-black textures appear; an item shows only a safe carrier; block textures are absent; the pack rebuilds every start; models disappear after reconnect; or hosted bytes do not match the hash.

## Causes and checks

Confirm `resource_pack_policy` and distinguish `REQUIRED`, `OPTIONAL`, and `DISABLED`. Inspect `config/polymc-reborn/reports/resource-pack-latest.json`/`.md` for SHA-256, entries, bytes, cache hit, and issues. Run `/pmcr pack build` and check missing item definitions, model parents/textures, cycles, traversal, size limits, and conflicting bytes at one path. Confirm hosting serves the same complete ZIP. AutoHost is optional.

An `OPTIONAL` client sees pack-only models only after `SUCCESSFULLY_LOADED`; a declined client showing safe carriers is expected. When an item definition is absent, Reborn omits custom `ITEM_MODEL` and keeps the carrier's built-in model. Conflicts never choose a winner by filesystem order.

## Safe repair

Correct exact resource paths/references and licensing, reduce inputs within configured safety limits, remove conflicts, clear only rebuildable `cache/`, rebuild, and compare SHA-256. Restart first when config/Profile changes affect mappings. Test accept, decline, download failure, and reconnect separately.

> **Do not:** delete the Mapping Store, publish a partial ZIP, bypass traversal/size checks, assume extraction grants redistribution rights, or expose pack-only models to a client that declined.

Issue information: policy, client result, Reborn SHA-256/transport hash, hosting status, resource-pack report, logical resource path/registry ID, first-join/reconnect difference, and minimal mod set. Do not attach disputed assets.
