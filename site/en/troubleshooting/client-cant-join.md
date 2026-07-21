# Client cannot join

> **For:** server administrators and players

First prove that server and client are both Minecraft `26.1.2`. Keep the server disconnect reason and the matching client log section; either side alone can hide the cause.

## Registry sync or decoder errors

The server keeps real modded registry objects but sends only safe client forms. A registry-sync or decoder error can mean an unsupported packet escaped, versions disagree, a content mod assumes matching client code, or the final plan did not complete safely. Run `/pmcr diagnostics status` and `/pmcr report` on the server. Do not “fix” this by broadly cancelling packets or turning on `packet_fallback_enabled`; that setting is currently a warning-only no-op.

Use `/pmcr client-profile <player>` after a successful connection attempt is visible to the runtime. Unknown clients are treated as `VANILLA`. There is no trusted-modded passthrough path that should be enabled for convenience.

## Check the client

For the ordinary-client test, remove Farmer’s Delight or other server content mods, Polymer, PolyMc Reborn, and incompatible client helpers from a copied client profile. Keep only what is required to launch the same Minecraft version. Installing half of the server stack can change negotiation without providing a supported modded-client path.

If the player uses a different game version, correct it rather than adding protocol translation to this diagnosis.

## Check the resource pack

Under `REQUIRED`, rejection, download failure, or a hash/content problem can prevent entry. Ask the player what the prompt said; then inspect the client log. Under `OPTIONAL`, refusal normally affects presentation rather than registry decoding. See [resource-pack problems](resource-pack-or-models.md).

## Collect useful evidence

Record the exact time, player action, server's first disconnect message, client's first decoder or pack error, full version list, and whether a clean client reproduces it. Generate `/pmcr report` and a support bundle. Redact addresses and player data before sharing.

If one registry ID triggers the disconnect, stop distributing that object and run `/pmcr why <registry-id>`. `UNSUPPORTED` means it needs explicit support; it is not permission to force it through.
