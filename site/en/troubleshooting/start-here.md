# Start troubleshooting here

Something's broken. Before you try ten things at once, stop and follow this decision tree. One change at a time, and always preserve the first error message — the cascade that comes after is usually misleading.

## The decision tree

**1. Does the server reach "Done"?**
- **No** → [Server won't start](server-wont-start.md)
- **Yes** → Run `/pmcr about`, `/pmcr config validate`, `/pmcr diagnostics status`, and `/pmcr mapping validate`. If all pass, go to 2.

**2. Can a clean Minecraft 26.1.2 client join the world?**
- **No** → [Client can't join](client-cant-join.md)
- **Yes** → Note whether the resource pack loaded. Go to 3.

**3. Are names, textures, or models wrong — but interactions still work?**
- **Yes** → [Resource-pack or model problems](resource-pack-or-models.md)
- **No** → Go to 4.

**4. Does a specific item, block, GUI, or entity behave incorrectly?**
- **Yes** → Run `/pmcr why <registry-id>` and then [Content doesn't work](content-doesnt-work.md)
- **No** → Go to 5.

**5. Did the problem start after editing JSON config, profiles, mappings, or your mod set?**
- **Yes** → [Configuration and mapping problems](configuration-and-mappings.md)
- **No** → Go to 6.

**6. Still stuck?**
- Run `/pmcr report`, make a sanitized bundle, and [ask for help](ask-for-help.md).

## Preserve your evidence

Copy the **first** error from the log, not the wall of repeated messages that follows. Record every version: Java, Minecraft, Fabric Loader, Fabric API, Polymer, PolyMc Reborn, and the affected content mods. Keep both server and client logs when a connection fails.

!> Never delete `mappings-v1.json` or flip a dangerous override as "an experiment." A plain vanilla carrier can be a deliberate safe downgrade — but a disconnect, missing real item, or forced `UNSUPPORTED` object is a real problem. Knowing the difference keeps you from damaging server state while chasing a visual issue.
