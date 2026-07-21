# First Start

> Language: [简体中文](/zh-cn/getting-started/first-start.md)

Perform the first start on a world copy during a maintenance window. Reborn creates its layout under `config/polymc-reborn/`: `config.json`, `compat.d/`, `reports/`, `cache/`, and `support/`; with persistent mappings enabled it manages `mappings-v1.json` and `backups/mappings/`.

## Procedure

1. Start the server and watch for version, dependency, conflicting-implementation, configuration, or Mapping Store errors.
2. Run `/pmcr about`, `/pmcr config validate`, `/pmcr mappings status`, and `/pmcr report`.
3. Read `reports/compatibility-latest.json` and the Markdown report; inspect every `UNSUPPORTED`, `ERROR`, `FALLBACK`, and warning.
4. Confirm Mapping Diff and resource-pack reports exist; record SHA-256 and capacity warnings.
5. Admit only test accounts. Exercise login, resource-pack acceptance/refusal, mapped items and blocks, explicitly adapted GUIs/entities, and reconnect.

## Success criteria

- Strict configuration validation passes and the plan freezes before players join.
- Reports show the expected mods and decisions without unexplained `ERROR` results.
- A `VANILLA` client connects according to the selected pack policy.
- Existing mappings remain stable after restart and Mapping Diff has no unexplained `REASSIGNED` entries.

> **Common mistake:** missing reports are not success; a successful pack build does not prove every interaction; a quarantine carrier provides protocol safety but does not claim visuals or mechanics. Mapping-affecting config/profile edits require restart; commands do not modify the frozen plan.

Continue with [Client and Resource Pack](/en/getting-started/client-and-resource-pack.md) and [Operations, Security, and Support](/en/administration/operations-security-and-support.md).
