# Resource packs

PolyMc Reborn keeps the real modded object on the server. The resource pack it generates gives the client names, textures, and models so the vanilla stand-in is recognizable. The pack changes presentation only — the server-side registry identity and mechanics are untouched.

## Choosing a policy

The setting is `resource_pack_policy` in `config/polymc-reborn/config.json`. Change it while the server is stopped, then restart.

| Policy | Player experience | When to use it |
|---|---|---|
| `REQUIRED` | Player **must** accept and download the pack. Refusal or failure blocks the connection. | The default. Use this for any server where presentation matters. |
| `OPTIONAL` | Player can refuse and still join. Items may show plain carriers and missing names. | Testing, or servers where degraded presentation is acceptable. |
| `DISABLED` | PolyMc Reborn doesn't even offer the pack. | Diagnosis, or if you're providing equivalent assets another way. |

Final pack assembly is administrator-controlled by default. After startup has frozen the plan, run `/pmcr pack build`; the archive is written below `config/polymc-reborn/cache/`.

To build once automatically on each server start, set `"build_resource_pack_on_startup": true` and keep `"generate_resource_pack": true`. The default is `false`. A failed startup build is reported visibly instead of silently serving a previous archive.

Turn off `generate_resource_pack` separately if you need to. But turning it off without providing your own assets means custom visuals simply won't work. Validate with `/pmcr config validate` after editing, then restart.

?> Pack configuration is only read at startup. You can't change it on a running server.

## Checking that packs work

Join with a clean Minecraft `26.1.2` client. Under `REQUIRED`, accept the prompt and wait for it to finish loading before judging how items look. Then:

```
/pmcr client-profile <player>
/pmcr why farmersdelight:tomato
```

A healthy pack produces stable content and a stable hash for the same inputs. If the hash keeps changing with no configuration or mod changes, something's wrong.

## Common problems

- **Player refuses the pack:** Under `REQUIRED`, they shouldn't be able to join. Under `OPTIONAL`, expect degraded visuals.
- **Download fails:** Check that the server's URL is reachable from the player's network. Proxies sometimes return HTML error pages instead of the ZIP.
- **Old model still showing:** Disconnect, delete *only* this server's cached pack from the client, then reconnect. Don't touch the server's Mapping Store.
- **Magenta/black missing texture:** The pack was either not accepted or an asset reference couldn't resolve. Check the client log, rebuild with `/pmcr pack build`, reconnect.
- **Pack keeps changing:** Compare your mod set, config, profiles, reports, and hashes between starts.

`/pmcr pack build` triggers a rebuild but doesn't authorize unsafe mappings. If one object stays plain after a valid pack loads, run `/pmcr why` on it — it might be a deliberate fallback, not a bug.

For deeper pack troubleshooting, see [resource-pack problems](../troubleshooting/resource-pack-or-models.md).
