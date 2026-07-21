# Client and Resource Pack

> Language: [简体中文](/zh-cn/getting-started/client-and-resource-pack.md)

The only active `ClientProfile` is `VANILLA`. `REBORN_COMPANION` and `TRUSTED_MODDED` are future API values. Detecting Fabric or a matching mod list is not authentication; unknown clients are always `VANILLA`.

Clients do not install Reborn, Polymer, or server content mods. The server retains real objects while the client sees safe carriers, full-cube states, explicit GUI/entity projections, and resource-pack models. A pack improves presentation; it cannot make unsupported logic compatible.

| Policy | Accepted | Declined/failed |
|---|---|---|
| `REQUIRED` | Planned resources may be used | Vanilla protocol rejects or disconnects a client that does not accept |
| `OPTIONAL` | Pack-only models appear only after `SUCCESSFULLY_LOADED` | Safe vanilla carriers remain and pack-only models stay hidden |
| `DISABLED` | No Reborn pack is offered | Safe vanilla carriers are always used |

Inputs come from selected decisions, `ResourceContributor`, Reborn resources, and approved mod assets. Paths and sizes/counts are bounded; traversal, conflicts, missing models, dependency cycles, and limit violations become diagnostics. Equivalent input must produce a byte-identical ZIP and SHA-256. Operators can run `/pmcr pack build` to build explicitly from the frozen plan. Polymer AutoHost is optional integration, not a core dependency.

> **License note:** extraction ability is not redistribution permission. Operators must confirm rights for Minecraft and mod assets. A client that declines the pack must not receive model IDs meaningful only with that pack.

Test first join, accept, decline, download failure, reconnect, and two simultaneous players separately. See [Resource Pack and Models](/en/troubleshooting/resource-pack-and-models.md) for failures.
