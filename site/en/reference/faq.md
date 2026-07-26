# Frequently asked questions

## Will PolyMc Reborn make every Fabric mod work with vanilla clients?

No. It can automatically project many items, resolvable block models, qualified slot menus, semantic entity surrogates, recipes, sounds, particles, and effects, and it protects any Polymer support the Mod already provides. But arbitrary renderer programs, animation graphs, custom widgets, unknown payload semantics, and content without a safe vanilla form still need client code or an explicit adapter. Start with `/pmcr report` and test concrete gameplay paths.

## Can I just download and install it right now?

Yes. Download only `polymc-reborn-0.9.0+26.1.2.jar` from the [official 0.9.0 release](https://github.com/fadeway37/PolyMc-Reborn/releases/tag/v0.9.0%2B26.1.2), back up your server, and test your exact mod set and gameplay paths before production use. A formal release is not a universal compatibility promise; don't use similarly named files from mirror sites.

## Do my players need to install anything?

No. Players join with ordinary, unmodded Minecraft `26.1.2`. The server handles translation. They do need to accept the generated resource pack (under the default `REQUIRED` policy).

## What's the difference between PolyMc Reborn and Polymer?

**Polymer** is the backend — it creates the vanilla-friendly client overlays and resource pack. **PolyMc Reborn** sits on top, adding the planning layer: it decides which Polymer strategy to use for each piece of content, handles compatibility rules, persists mappings, and provides reports and diagnostics.

Think of it as: Polymer does the actual translation work. PolyMc Reborn decides *what* to translate and *how*.

## Can I switch from the original PolyMc?

PolyMc Reborn was forked from TheEpicBlock/PolyMc and rebuilt for a newer Minecraft generation. There's a legacy API bridge that accepts ported old registration code (they'll show as `LEGACY` in reports). But you can't just drop an old PolyMc JAR in — it needs recompilation for Java 25, official mappings, and the current API. See the [legacy migration guide](../development/legacy-api.md).

## What about PolyMc-Extra?

It's a separate project and explicitly incompatible. Don't install it alongside PolyMc Reborn — they'll conflict.

## How do I know if a specific item will work?

Run `/pmcr why <registry-id>` on your server. The output tells you the exact status and which provider decided. Then test the item end-to-end: give it, use it, drop/pickup, disconnect, reconnect. A `FALLBACK` status with working behavior is fine. `UNSUPPORTED` means no — don't force it.

## Can resource packs fix everything?

No. Resource packs handle names, textures, and models. They can't fix missing behavior, broken interactions, or `UNSUPPORTED` content. If an item's status is `UNSUPPORTED`, no amount of resource pack tweaking will make it safe.

## What happens if a player refuses the resource pack?

Under `REQUIRED` (default), they can't connect. Under `OPTIONAL`, they can join but items will show plain vanilla carriers with missing names and models. Under `DISABLED`, the pack isn't even offered.

## My server started fine but content doesn't work. Why?

A clean server start only proves the compatibility plan was created — not that every item works in practice. You need to test specific content: give items, place blocks, check GUIs, test entities, disconnect and reconnect. Run `/pmcr report` and check for `UNSUPPORTED` or `ERROR` entries.

## Where do I report bugs?

- Documentation issues → [docs repo](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- Product bugs → [product repo](https://github.com/fadeway37/PolyMc-Reborn/issues)
- Security vulnerabilities → [private advisory](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new) — not public
