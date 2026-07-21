# Test and publish an adapter

> **For:** adapter authors

Test the behavior your adapter claims, not the size of the mod it targets. A narrow, reproducible scope is more useful than “compatible” without conditions.

## Minimum verification

Use a copied world and an ordinary Minecraft `26.1.2` client without the target content mod. Record exact Java, Loader, Fabric API, Polymer, PolyMc Reborn, adapter, and target-mod versions.

For every mapped item or block, verify `/pmcr why` and the report, the first connection and pack load, obtain/place/use behavior, inventory or world persistence, drop/break results, disconnect, and reconnect. GUI adapters also need every allowed and denied click path. Entity adapters need tracking, movement, lifecycle, range, and explicit interactions. Run two equivalent resource builds and confirm the same inputs produce the same hash.

Include a negative case: content outside the adapter's exact match must fall through safely, malformed input must be rejected, and native Polymer content must remain native.

## Describe the result honestly

Use `FULL_FOR_TESTED_SCOPE` only when every scenario in a written scope passed. Name the IDs, versions, client setup, and interactions. Then state what was not tested. Never shorten that to “full support” for an entire mod.

A useful release note says: “With target mod X version Y on Minecraft 26.1.2, IDs A and B passed give/use/reconnect on an ordinary client. Status: `FULL_FOR_TESTED_SCOPE`. GUIs, entities, other IDs, and future versions are not covered.”

## Publish

Ship the adapter as its own server-side Fabric mod. Use a stable mod ID and provider IDs, declare the `polymc-reborn` entrypoint, pin the minimum compatible API/product version, and do not bundle PolyMc Reborn, Polymer, or a second API copy. Publish source, license, changelog, checksums, exact supported versions, scope, and rollback notes through a trusted project page.

After any target-mod, Minecraft, API, or Polymer update, rerun the scope. If behavior is uncertain, narrow or remove the rule so the system fails closed.
