# Start Here

> Language: [简体中文](/zh-cn/troubleshooting/start-here.md)

Copy logs and reports to a private work area first. Do not immediately delete configuration, the Mapping Store, or mods. Narrow the issue with this decision tree:

1. **Can the server start?** If not, check Java/Minecraft/Loader/Fabric API/Polymer versions, conflicting implementations, and config JSON.
2. **Can players connect?** If not, distinguish Registry Sync Disconnect, Decoder Error, resource-pack refusal, and ordinary networking.
3. **Did the resource pack apply?** Check policy, client result, pack hash, and `resource-pack-latest` report.
4. **Does this affect every mod or one mod?** Record exact versions and the smallest reproducing mod set.
5. **Is it visual, interactive, or server logic?** A degraded carrier appearance is not the same as broken server behavior.
6. **What does `/pmcr why <registry-id>` say?** Preserve the complete accepted/rejected candidate chain.
7. **What is the Compatibility Report status?** Distinguish `FALLBACK`, `UNSUPPORTED`, `ERROR`, and explicit Adapters.
8. **Is a conflicting implementation installed?** Check for old code with real mod ID `polymc` and for `polymc-extra`.
9. **Was the Mapping Store edited or deleted?** Stop writes and restore a validated backup instead of generating further state.
10. **Can a Support Bundle be generated?** Run `/pmcr support bundle`, then inspect its Manifest and redaction report before sharing.

## Safe collection

Run `/pmcr config validate`, `/pmcr mappings validate`, `/pmcr mappings status`, and `/pmcr report`. For one object, run `/pmcr why <registry-id>`. Record startup phase, first join versus reconnect, pack choice, and whether only one player is affected.

> **Never:** delete `mappings-v1.json`; enable `creative_reverse_mapping_enabled` or `packet_fallback_enabled` as an experiment; broadly cancel packets; or publish a full world, Token, raw log, or absolute path.

An Issue should include exact Reborn/Minecraft/Java/Loader/Fabric API/Polymer/content-mod versions, symptom timeline, minimal reproduction, registry ID, command output, Compatibility/Mapping/pack reports, reviewed support bundle, and recent mod/config changes.
