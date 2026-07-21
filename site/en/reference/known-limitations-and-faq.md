# Known Limitations and FAQ

> Language: [简体中文](/zh-cn/reference/known-limitations-and-faq.md)

## Does it support every mod?

No. Compatibility is per registry entry, exact mod version, and tested feature. Complex blocks, arbitrary GUIs/entities, client renderers, broad dynamic registries, and some interactions become `FALLBACK`, `UNSUPPORTED`, or `ERROR`.

## Has an actual zero-mod vanilla client been automated?

Current product evidence uses a real Minecraft client with minimal Fabric test modules, not a pure zero-mod client. It cannot be described as automated pure-vanilla login proof. Clients still need no Reborn/Polymer/content mod for the supported runtime scope.

## Why does an item look like a vanilla carrier?

The carrier preserves protocol and server-semantic safety. Without a pack, item definition, or confirmable client component, presentation degrades rather than guessing a renderer.

## Why was a block/GUI/entity rejected?

Automatic blocks cover safe full cubes only. A GUI needs a real `Container` plus explicit slots/interaction; an entity needs an explicit vanilla surrogate and callbacks. Barrier, invisible-marker, or server-only-menu quarantine prevents registry leakage; it is not compatibility.

## Can I enable Creative Reverse Mapping or TRUSTED_MODDED?

No. Creative Reverse Mapping is fail-closed and true blocks startup. `TRUSTED_MODDED` is only a future value; Fabric presence/mod lists do not authenticate a client. Packet Transform/general fallback is also inactive.

## Which platforms are supported?

Only the exact Minecraft `26.1.2` Fabric/Java 25 line. Quilt, NeoForge, Geyser/Bedrock, mandatory companion clients, and old-Minecraft binary extensions are unsupported.

## Can I delete the Mapping Store to fix it?

No. It is world-related production data. Use validation, diff, checksummed backup, and restart-only rollback. Corruption must fail rather than regenerate empty.

## Is resource-pack hosting built in?

Reborn/Polymer manage generation/reporting. Delivery can use normal server configuration or optional AutoHost. Operators own redistribution rights and HTTPS/capacity operations.
