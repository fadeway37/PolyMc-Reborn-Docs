# Test and publish an adapter

Test the behavior your adapter actually claims — not the mod as a whole. A narrow, reproducible scope is worth more than "compatible" without conditions.

## Minimum verification

Use a copied world and a clean Minecraft `26.1.2` client (no content mod). Record all exact versions.

### For items and blocks

- `/pmcr why <registry-id>` and the report
- First connection and resource pack load
- Obtain, place/use, move in inventory
- Persistence across drop/break and world save
- Disconnect and reconnect — item must survive

### For GUIs

- Every allowed click path works
- Every disallowed click path is rejected
- Close, disconnect, and simultaneous viewers
- Inventory transactions remain authoritative

### For entities

- Tracking, movement, metadata, and dimension changes
- Lifecycle (spawn, persist, removal)
- Explicit interactions (use, attack, damage)
- Reconnect — entity must still be there and correct
- Passengers and equipment if declared

### Determinism

Run two equivalent resource builds. Same inputs → same hash. If the hash drifts with no changes, something's non-deterministic in your adapter.

### Negative case

Content outside your adapter's exact match must fall through safely. Malformed input must be rejected. Native Polymer content must stay native.

## Describe the result honestly

After testing, write a scope statement. Use `FULL_FOR_TESTED_SCOPE` only for scenarios you actually ran.

A good scope statement:
> "With target mod X version Y on Minecraft 26.1.2, IDs A and B passed give/use/reconnect on an ordinary client. Status: `FULL_FOR_TESTED_SCOPE`. GUIs, entities, other IDs, and future versions are not covered."

Don't shorten that to "full support for the mod." Don't imply coverage you didn't test.

## Publishing

Ship your adapter as its own server-side Fabric mod:

- Stable mod ID and provider IDs
- Declare the `polymc-reborn` entrypoint
- Pin the minimum compatible API/product version
- Don't bundle PolyMc Reborn, Polymer, or a second API copy

Your release page should include: source code, license, changelog, checksums, exact supported versions, the scope statement, and rollback notes.

After any target-mod, Minecraft, API, or Polymer update, rerun your full test scope. If you're unsure about something, narrow or remove the rule so the system fails closed.
