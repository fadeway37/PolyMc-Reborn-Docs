# Resource-pack or model problems

First confirm that the pack downloaded and loaded, then check whether one model is correct. Keeping those two questions separate makes troubleshooting much quicker.

## Pack doesn't download

Under `REQUIRED`, save the exact client error. Then check:

1. Is the server's pack URL reachable from the player's network?
2. Does the URL return an actual ZIP, or an HTML error page (common with reverse proxies)?
3. Does the hash match?

Firewalls, reverse proxies, and stale CDN responses are common causes. Once access works, rebuild once with `/pmcr pack build`; repeated builds cannot help while the URL itself is unreachable.

## Pack loads but models are missing

1. Check the client log for the first missing namespace or model path.
2. Confirm `generate_resource_pack` is `true` in your config.
3. Make sure no other server-side pack overwrote the same asset.
4. Disconnect, delete only this server's cached pack on the client, then reconnect.

A magenta/black checkerboard means an asset couldn't be resolved. A plain vanilla-looking item might instead be a deliberate carrier — run `/pmcr why <registry-id>` to tell the difference.

## Hash or regeneration problems

Same inputs should always produce the same pack hash. If the hash keeps changing:
- Compare your mod set, `config.json`, `compat.d/`, source resources, and report across starts
- A changed input *should* produce a new hash — that's normal
- If nothing changed and the hash still drifts, that's a bug worth reporting

`mappings-v1.json` records the relationship between server content and visible forms; it is not the client's texture cache. A model problem does not require deleting it. If pack delivery works but one object is wrong, continue with [content troubleshooting](content-doesnt-work.md).
