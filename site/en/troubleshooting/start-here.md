# Start troubleshooting here

> **For:** server administrators

Do not change several settings at once. Preserve the first error, the exact mod set, and the Mapping Store, then follow the first matching branch.

## Decision path

1. **Does the server reach Minecraft's “Done” line?**
   - No: use [server will not start](server-wont-start.md).
   - Yes: run `/pmcr about`, `/pmcr config validate`, `/pmcr diagnostics status`, and `/pmcr mapping validate`.
2. **Can a clean Minecraft `26.1.2` client reach the world?**
   - No: use [client cannot join](client-cant-join.md).
   - Yes: note whether the resource pack completed.
3. **Are names, textures, or models wrong while interaction still works?**
   - Yes: use [resource-pack or model problems](resource-pack-or-models.md).
4. **Does a specific item, block, GUI, or entity behave incorrectly?**
   - Yes: run `/pmcr why <registry-id>` and use [modded content does not work](content-doesnt-work.md).
5. **Did the problem begin after editing JSON, profiles, mappings, or the mod set?**
   - Yes: use [configuration and mapping problems](configuration-and-mappings.md).
6. **Still unclear?**
   - Run `/pmcr report`, make a sanitized bundle, and follow [ask for help](ask-for-help.md).

## Preserve evidence first

Copy the first server error and nearby context, not thousands of repeated lines. Record Java, Minecraft, Fabric Loader, Fabric API, Polymer, PolyMc Reborn, and affected content-mod versions. Keep both server and client logs when connection fails. Never delete `config/polymc-reborn/mappings-v1.json` or enable a dangerous override as an experiment.

A plain vanilla-looking carrier can be a safe display downgrade. A disconnect, missing real item, incorrect server transaction, or `UNSUPPORTED` object being forced through is a functional or safety problem. That distinction keeps visual troubleshooting from damaging server state.
