# Frequently asked questions

## Do players need to install mods?

No. Players join from a matching Minecraft client. Farmer's Delight, Polymer, and PolyMc Reborn stay on the server. On first connection, players accept the server resource pack, which supplies names, textures, and models.

## Does every Fabric mod work automatically?

Not yet. There are general paths for common items, convertible block models, container menus, entities with a vanilla appearance, recipes, sounds, particles, and effects. Custom rendering, animation, unusual screens, and a mod's own client networking may still need extra support.

Rather than relying on the word "supported", list the gameplay your server will use and try each part. See [current limitations](known-limitations.md) for the practical boundary.

## Where do I download it?

Download `polymc-reborn-0.9.1+26.1.2.jar` from the [latest GitHub release](https://github.com/fadeway37/PolyMc-Reborn/releases/latest). The API JAR beside it is for adapter developers; an ordinary server does not install it. Use `SHA256SUMS` if you want to verify the download.

## What is the difference between PolyMc Reborn and Polymer?

Polymer presents server-side content in forms the client understands. PolyMc Reborn sits above it, chooses a suitable presentation for each piece of content, remembers those choices, and provides reports and recovery tools.

In short: Polymer handles the presentation, while Reborn analyses and organises it.

## How do I know whether one item works?

Run this on the server:

```
/pmcr why <registry-id>
```

For example, `/pmcr why farmersdelight:tomato`. It explains whether the item uses a direct rule, automatic recognition, or a simpler appearance. Then obtain it, use it, drop it, and reconnect once. A simplified appearance can be acceptable when behaviour and saved state are correct.

`UNSUPPORTED` means there is no reliable client form yet. `ERROR` means the log and report need attention first.

## What can the resource pack fix?

The resource pack supplies names, textures, models, sign sheets, and standard
particle frames. Reborn can arrange those resources into several generic
presentations, but the pack cannot provide a mod's Java logic. It therefore
cannot by itself repair an incorrect interaction, custom screen, special
entity behaviour, or a particle whose movement lives entirely in client code.

## What happens if a player declines the resource pack?

The default `REQUIRED` policy stops the connection. With `OPTIONAL`, the player can join, but some content appears as vanilla stand-ins without the intended name or model. With `DISABLED`, the pack is not offered.

## The server starts, so why does some content still fail?

Startup shows that the server completed its analysis; it does not mean every gameplay route has been tried. Run `/pmcr why` for the item, block, menu, or entity involved and reproduce the actual action. Use `/pmcr report` when you need the broader picture.

## Can I migrate from original PolyMc?

Source can be ported, but an old JAR cannot load directly. Recompile the adapter for Java 25, the official Minecraft 26.1.2 mappings, and the current Reborn API. See [migrating the legacy API](../development/legacy-api.md).

## Can PolyMc-Extra be installed too?

No. It is a separate project and its registration path conflicts with Reborn.

## Where can I report a problem?

- Documentation: [documentation issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- Product behaviour: [product issues](https://github.com/fadeway37/PolyMc-Reborn/issues)
- Security vulnerabilities: [private security advisory](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)

Use the private channel for security reports. For ordinary bugs, [asking for help](../troubleshooting/ask-for-help.md) includes a short, reproducible report template.
