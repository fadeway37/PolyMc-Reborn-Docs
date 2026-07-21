# Items, Blocks, GUIs, and Entities

> Language: [简体中文](/zh-cn/troubleshooting/items-blocks-gui-and-entities.md)

## Symptoms and boundaries

- **Items:** a material/tool safe carrier appears and client-only components are missing. The heuristic may confirm server semantics but cannot infer a client renderer.
- **Blocks:** collision is unsupported, a non-full block is `UNSUPPORTED`, or multipart/dynamic models are absent. Automatic mapping accepts only stable full cubes with no unsafe block-entity presentation and unambiguous `variants` states.
- **GUIs:** a screen does not open, degrades, or desynchronizes. Only explicit Adapters provide the real `Container`, 1–6 rows or furnace 3 slots/4 properties, a complete bijective slot map, and interaction policy. Paging, custom buttons, and arbitrary Slots are not inferred.
- **Entities:** projection is invisible, duplicated, or remains after reconnect. Only explicit Adapters select a registered vanilla surrogate; the real entity owns AI/health/damage. Automatic surrogates, arbitrary metadata, leashes, and animations are unsupported.

## Checks

For the registry ID run `/pmcr why <registry-id>`, `/pmcr diagnostics list <mod-id>`, and `/pmcr report`. Distinguish `NATIVE`, `EXPLICIT`, `HEURISTIC`, `FALLBACK`, `UNSUPPORTED`, and `ERROR`; inspect backend, strategy, degradation, and warnings. For GUIs record action/slot; for entities record target/surrogate, distance, first join/reconnect, and unload.

## Safe repair

Preserve native Polymer. Add a narrow explicit Provider/Adapter or strict Profile for understood content; fix resources and restart; otherwise disable the content or accept the reported safe degradation. Adapters require positive/negative tests for authoritative inventory, lifecycle, distance, and cleanup.

> **Do not:** force native override, call barrier/invisible-marker quarantine compatible, infer GUIs by slot count, infer entities by appearance, copy client predictions into server inventory, or auto-accept complex collision.

Issue information: exact mod/registry ID, decision chain, status, resource report, reproduction, server result versus client presentation, GUI-slot/entity-lifecycle context, reconnect result, and reviewed support bundle.
