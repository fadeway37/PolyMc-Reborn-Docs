# Resource-pack or model problems

Split the problem in two: first prove the pack downloaded and loaded. Only then worry about whether one specific model is wrong. These are separate issues.

## Pack doesn't download

Under `REQUIRED`, save the exact client error. Then check:

1. Is the server's pack URL reachable from the player's network?
2. Does the URL return an actual ZIP, or an HTML error page (common with reverse proxies)?
3. Does the hash match?

Firewalls, reverse proxies, and stale CDN responses are the usual suspects. After fixing the network issue, rebuild once with `/pmcr pack build`. Repeated rebuilds won't fix a network problem.

## Pack loads but models are missing

1. Check the client log for the first missing namespace or model path.
2. Confirm `generate_resource_pack` is `true` in your config.
3. Make sure no other server-side pack overwrote the same asset.
4. Disconnect, delete only this server's cached pack on the client, reconnect, accept the pack again.

A magenta/black checkerboard means an asset couldn't be resolved. A plain vanilla-looking item might instead be a deliberate carrier — run `/pmcr why <registry-id>` to tell the difference.

## Hash or regeneration problems

Same inputs should always produce the same pack hash. If the hash keeps changing:
- Compare your mod set, `config.json`, `compat.d/`, source resources, and report across starts
- A changed input *should* produce a new hash — that's normal
- If nothing changed and the hash still drifts, that's a bug worth reporting

!> Don't delete `mappings-v1.json` or enable native override to fix a texture. Mapping state and pack assets are separate things. If delivery works but one object looks wrong, go to [content doesn't work](content-doesnt-work.md).
