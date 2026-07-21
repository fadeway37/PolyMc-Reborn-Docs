# Client can't join

First, prove it's not a version mismatch: both server and client must be Minecraft `26.1.2`. Keep the **server's disconnect reason** and the **client's matching log section** — looking at only one side can hide the real cause.

## Registry sync or decoder errors

This usually means one of:
- An unsupported packet slipped through
- Server and client versions disagree
- A content mod assumes matching client code
- The final plan didn't complete safely

Start by running on the server:

```
/pmcr diagnostics status
/pmcr report
```

Don't "fix" this by broadly cancelling packets or enabling `packet_fallback_enabled` — that setting is a warning-only no-op, not a real feature.

Run `/pmcr client-profile <player>` after a connection attempt. Unknown clients default to `VANILLA`. There is no "trusted modded passthrough" mode to enable.

## Check the client

For the vanilla-client test, your client should have:
- Minecraft `26.1.2`
- **No** server content mods (e.g., no Farmer's Delight)
- **No** Polymer, PolyMc Reborn, or incompatible client helpers

Installing half the server's mods on the client changes negotiation without providing a supported modded-client path. Keep it clean.

## Check the resource pack

Under `REQUIRED`:
- Player must accept the pack
- Download failure or hash mismatch blocks the connection
- Ask the player what the prompt said, then check the client log

Under `OPTIONAL`:
- Refusal normally only affects presentation, not connection

For deeper pack issues, see [resource-pack problems](resource-pack-or-models.md).

## Collect useful evidence

Record:
- Exact time of the failure
- What the player did
- Server's first disconnect message
- Client's first decoder or pack error
- Full version list
- Whether a clean client can reproduce it

Then generate `/pmcr report` and a support bundle. Redact addresses and player data before sharing.

If one registry ID triggers the disconnect, stop giving that object to players and run `/pmcr why <registry-id>`. `UNSUPPORTED` means it needs explicit support — it doesn't mean you can force it through.
