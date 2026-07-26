# Client can't join

First confirm that both server and client use Minecraft `26.1.2`, then compare the **server disconnect reason** with the **matching client log section** from the same attempt. The two sides together usually make the cause much clearer.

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

`packet_fallback_enabled` does not currently enable packet translation, so switching it on will not solve these errors. Broad packet cancellation can also hide the real cause.

Run `/pmcr client-profile <player>` after a connection attempt. Unknown clients default to `VANILLA`. There is no "trusted modded passthrough" mode to enable.

## Check the client

Keep the client simple:
- Minecraft `26.1.2`
- **No** server content mods (e.g., no Farmer's Delight)
- **No** Polymer, PolyMc Reborn, or incompatible client helpers

Installing only part of the server mod set changes connection negotiation without giving a complete modded-client experience. A matching Minecraft client is the clearest test.

## Check the resource pack

Under `REQUIRED`:
- The pack needs to download and load successfully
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
- Whether another client without the server mods can reproduce it

Then generate `/pmcr report` and a support bundle. Redact addresses and player data before sharing.

If one registry ID triggers the disconnect, pause use of that content and run `/pmcr why <registry-id>`. `UNSUPPORTED` means no reliable client form exists yet; include that result when reporting the problem.
