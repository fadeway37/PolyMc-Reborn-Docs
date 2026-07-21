# Resource packs

> **For:** server administrators

PolyMc Reborn keeps the real modded object on the server. A generated resource pack supplies client-side names, textures, and models so its safe vanilla representation is easier to recognize. The pack changes presentation, not the server object's registry identity or mechanics.

## Choose a policy

Set `resource_pack_policy` in `config/polymc-reborn/config.json` and restart.

| Value | Player experience | When it fits |
|---|---|---|
| `REQUIRED` | The player must accept and download the pack. Refusal or failure stops the intended connection path. | Default and safest choice for a server that relies on generated models or names. |
| `OPTIONAL` | The player can refuse and may still join. Plain carriers, missing models, or incomplete names are expected after refusal. | A test or server where degraded presentation is acceptable. |
| `DISABLED` | PolyMc Reborn does not offer the generated pack. | Diagnosis or an environment that provides presentation another controlled way. |

`generate_resource_pack` controls generation separately. Turning generation off without providing equivalent assets does not make custom visuals work. Validate the file with `/pmcr config validate` and restart; pack configuration is not applied by rewriting the frozen plan while the server is running.

## Verify delivery

Join with one clean Minecraft `26.1.2` client. Under `REQUIRED`, accept the prompt. Wait for the client to finish loading before judging items. Then run `/pmcr client-profile <player>` as an administrator to inspect the established client path, and test a known registry ID with `/pmcr why <registry-id>`.

A successful pack has stable content and a stable hash for the same inputs. The hash lets the client distinguish a new pack from one already cached. Repeated regeneration with no configuration, mod-set, or resource change is a reason to inspect reports; manually renaming the output does not repair its contents.

## Common problems

- **The player refuses:** `REQUIRED` should prevent continuing; `OPTIONAL` allows a visibly degraded session.
- **Download fails:** confirm the server-provided location is reachable from the player's network and that proxies are not returning an HTML error page instead of the pack.
- **Old model remains:** disconnect, remove only that server's cached pack on the client, then reconnect. Do not delete the server Mapping Store.
- **Missing model or magenta texture:** verify the pack was accepted, inspect the client log for the named asset, rebuild with `/pmcr pack build`, and reconnect.
- **Pack keeps changing:** compare the mod set, configuration, compatibility profiles, generated reports, and hash between starts.

`/pmcr pack build` requests pack work but does not authorize unsafe mappings. If one object remains plain after a valid pack loads, inspect that object with `/pmcr why`; it may intentionally use a fallback. Continue with [resource-pack troubleshooting](../troubleshooting/resource-pack-or-models.md).
