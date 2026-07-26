# Resource packs

PolyMc Reborn keeps the real modded object on the server and uses a resource pack to tell the client what it is called and how it looks. The pack handles presentation; food effects, recipes, inventory contents, and other behaviour still come from the server.

## Choosing a policy

The setting is `resource_pack_policy` in `config/polymc-reborn/config.json`. Change it while the server is stopped, then restart.

| Policy | Player experience | When to use it |
|---|---|---|
| `REQUIRED` | The player only enters after the pack loads successfully. | The default and a good fit for most servers. |
| `OPTIONAL` | The player can skip the pack, but some items appear as vanilla stand-ins. | Test servers or servers comfortable with simpler visuals. |
| `DISABLED` | No pack is offered. | Troubleshooting, or when equivalent assets are supplied another way. |

Final pack assembly is administrator-controlled by default. After startup has frozen the plan, run `/pmcr pack build`; the archive is written below `config/polymc-reborn/cache/`.

To build once automatically after each start, set `"build_resource_pack_on_startup": true` and keep `"generate_resource_pack": true`. The default is `false`. A failure is reported clearly in the log rather than quietly falling back to an old archive.

Turn off `generate_resource_pack` separately if you need to. But turning it off without providing your own assets means custom visuals simply won't work. Validate with `/pmcr config validate` after editing, then restart.

Pack configuration is read during startup, so restart the server after changing it.

## Checking that packs work

Join from a Minecraft `26.1.2` client. Accept the prompt and wait for the pack to finish loading before judging how items look. Then:

```
/pmcr client-profile <player>
/pmcr why farmersdelight:tomato
```

A healthy pack produces stable content and a stable hash for the same inputs. If the hash keeps changing with no configuration or mod changes, something's wrong.

## Common problems

- **Player skips the pack:** Under `REQUIRED`, the connection stops. Under `OPTIONAL`, the player enters with simpler visuals.
- **Download fails:** Check that the server's URL is reachable from the player's network. Proxies sometimes return HTML error pages instead of the ZIP.
- **Old model still showing:** Disconnect, delete *only* this server's cached pack from the client, then reconnect. The server mapping file is unrelated to this client cache and does not need changing.
- **Magenta/black missing texture:** The pack was either not accepted or an asset reference couldn't resolve. Check the client log, rebuild with `/pmcr pack build`, reconnect.
- **Pack keeps changing:** Compare your mod set, config, profiles, reports, and hashes between starts.

`/pmcr pack build` triggers a rebuild but doesn't authorize unsafe mappings. If one object stays plain after a valid pack loads, run `/pmcr why` on it — it might be a deliberate fallback, not a bug.

For deeper pack troubleshooting, see [resource-pack problems](../troubleshooting/resource-pack-or-models.md).
