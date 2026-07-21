# Operations, Security, and Support

> Language: [简体中文](/zh-cn/administration/operations-security-and-support.md)

## Routine checklist

- Review startup logs, Compatibility Report, Mapping Diff, resource-pack report, and `ERROR`/`UNSUPPORTED` counts.
- Back up the world, configuration, `compat.d/`, Mapping Store, and checksummed mapping backups.
- Record exact Minecraft, Loader, Fabric API, Polymer, Reborn, and content-mod versions.
- On add/remove/re-add, run Dry Run on a copy first; never recycle dormant assignments.
- Watch pack-generation time, cache hits, Mapping capacity, GUI sessions, and entity-projection counts.

`/pmcr support bundle` writes `config/polymc-reborn/support/polymc-reborn-support.zip` locally; it uploads nothing. Its whitelist includes redacted `config.json`, diagnostic policy, compatibility/resource-pack reports, runtime summary, Manifest, and redaction report. It excludes worlds, player identifiers, addresses, credentials, keys, mod JARs, environment variables, raw logs, and cache, with entry and total-size bounds. `/pmcr support bundle status` reports only the most recent local bundle.

Before sharing, open `manifest.json` and `redaction-report.json` and confirm privacy. Reports use logical IDs instead of absolute paths, but operators must review custom logs and attachments. An Issue should include exact Reborn/Minecraft/dependency/content-mod versions, affected registry ID, `/pmcr why <registry-id>` output, Compatibility Report, reproduction, pack hash, and a reviewed support bundle.

> **Safety boundary:** mods run with server-process privileges; Reborn cannot sandbox malicious mods. Unknown clients are `VANILLA`; creative reverse mapping and packet fallback remain disabled. Profiles do not execute scripts/remote code, resource paths remain bounded, and Mapping corruption must prevent silent replacement.

For performance, keep exact dependencies, bound resource extraction, avoid repeated unchanged explicit pack builds, and change mod sets only during offline maintenance. Never delete production state other than rebuildable cache as a “speed fix.”
