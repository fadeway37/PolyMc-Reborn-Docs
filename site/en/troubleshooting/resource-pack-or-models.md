# Resource-pack or model problems

> **For:** server administrators

Separate delivery from representation. First prove the pack downloaded and loaded; only then decide whether one object's model is wrong.

## Pack does not download

Under `REQUIRED`, keep the exact client error. Confirm the offered location is reachable from the player's network, returns a ZIP rather than an HTML proxy page, and has the expected hash. Firewalls, reverse proxies, and stale CDN responses are common causes. Rebuild once with `/pmcr pack build` after fixing the cause; repeated rebuilds do not repair network access.

## Pack loads but models are missing

Check the client log for the first missing namespace or model path. Confirm `generate_resource_pack=true` and that no other server pack overwrote the same asset. Disconnect, remove only this server's cached resource pack on a test client, reconnect, and accept again.

A magenta/black texture means an asset reference could not be resolved. A recognizable but ordinary vanilla item can instead be a safe carrier selected by the mapping plan. Run `/pmcr why <registry-id>` to tell these apart.

## Hash or regeneration problems

Identical inputs should produce deterministic output. Compare the mod set, `config.json`, `compat.d/`, source resources, report, and pack hash across starts. A changed input should produce a new hash; an unchanged input that continually changes is evidence for a bug report.

Do not delete `mappings-v1.json` or enable native override to fix a texture. Mapping state and pack assets solve different problems. If delivery is correct and only one object is wrong, continue with [modded content does not work](content-doesnt-work.md).
