# Start troubleshooting here

When something breaks, avoid changing several settings at once. Follow the order below and confirm one thing at a time; the scope usually becomes clear quickly. The earliest error in the log is often the useful one, while later messages are consequences.

## The decision tree

**1. Does the server reach "Done"?**
- **No** → [Server won't start](server-wont-start.md)
- **Yes** → Run `/pmcr about`, `/pmcr config validate`, `/pmcr diagnostics status`, and `/pmcr mapping validate`. If all pass, go to 2.

**2. Can a Minecraft 26.1.2 client join the world?**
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

Copy the **first** error from the log and record the versions of Java, Minecraft, Fabric Loader, Fabric API, Polymer, PolyMc Reborn, and the affected content mods. For connection failures, the matching time period from both server and client logs is especially useful.

Deleting `mappings-v1.json` to experiment with appearance can turn a visual issue into a saved-state problem. A plain vanilla form can simply be an intentional simplification; disconnects, missing content, and incorrect interactions deserve attention first.
