# Client Connection

> Language: [简体中文](/zh-cn/troubleshooting/client-connection.md)

## Symptoms

A vanilla-style client gets Registry Sync Disconnect, Decoder Error, unknown registry/menu/entity errors, disconnects immediately after join, fails only after reconnect, or conflicts after server mods were mistakenly installed client-side.

## Causes and checks

Confirm the client does not contain Reborn, Polymer, or server content mods. Check every exact server dependency and the first disconnect diagnostic. Unknown clients must be `VANILLA`; Fabric presence must not enable raw registry passthrough. Inspect the Compatibility Report for unquarantined `ERROR`/`UNSUPPORTED` static or dynamic registry references and server-only recipe/menu/entity diagnostics.

Use `/pmcr client-profile <player>`, then run `/pmcr diagnostics list <mod-id>` and `/pmcr report`. Compare first join versus reconnect, one player versus everyone, and pack acceptance versus decline. If the failure is pack-only, use [Resource Pack and Models](/en/troubleshooting/resource-pack-and-models.md).

## Safe repair

Remove mistakenly installed client mods; restore exact server dependencies; disable/remove the single unsafe content or feature; or install a reviewed Adapter/Profile, restart, and regenerate reports. Test only on a world copy.

> **Do not:** cancel whole packet classes to make login “pass,” impersonate a trusted modded client, enable general packet fallback, disable native protocol validation, or describe quarantine as gameplay compatibility.

Issue information: exact client/server versions, disconnect text, first server exception, player profile, Compatibility/Diagnostics reports, minimal mod set, first-join/reconnect difference, and pack choice. Remove addresses and player privacy data first.
