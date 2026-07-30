# Resource packs

PolyMc Reborn keeps the real modded object on the server and uses a resource pack to tell the client what it is called and how it looks. The pack handles presentation; food effects, recipes, inventory contents, and other behaviour still come from the server.

## Choosing a policy

The setting is `resource_pack_policy` in `config/polymc-reborn/config.json`. Change it while the server is stopped, then restart.

| Policy | Player experience | When to use it |
|---|---|---|
| `REQUIRED` | The player only enters after the pack loads successfully. | The default and a good fit for most servers. |
| `OPTIONAL` | The player can skip the pack, but some items appear as vanilla stand-ins. | Test servers or servers comfortable with simpler visuals. |
| `DISABLED` | No pack is offered. | Troubleshooting, or when equivalent assets are supplied another way. |

Final pack assembly is administrator-controlled by default. After startup has frozen the plan, run `/pmcr pack build`; the archive is written below `config/polymc-reborn/cache/`. When the built-in host is enabled, that version immediately becomes the pack offered to later connections.

To build once automatically after each start, set `"build_resource_pack_on_startup": true` and keep `"generate_resource_pack": true`. The default is `false`. A failure is reported clearly in the log rather than quietly falling back to an old archive.

Turn off `generate_resource_pack` separately if you need to. But turning it off without providing your own assets means custom visuals simply won't work. Validate with `/pmcr config validate` after editing, then restart.

Pack configuration is read during startup, so restart the server after changing it.

## Make the pack reachable

A newly generated configuration contains:

```json
"resource_pack_host": {
  "enabled": true,
  "bind_address": "127.0.0.1",
  "bind_port": 0,
  "public_base_url": ""
}
```

Those defaults are intentionally local. They work when the client and server are on the same computer:

- `bind_address` is where the built-in download service listens.
- `bind_port` chooses a free port automatically when set to `0`.
- an empty `public_base_url` lets Reborn derive the download address from the bind address.

Players connecting from another computer need an address they can reach. For a directly exposed port, a configuration might look like:

```json
"resource_pack_host": {
  "enabled": true,
  "bind_address": "0.0.0.0",
  "bind_port": 25566,
  "public_base_url": "http://play.example.net:25566/"
}
```

With a reverse proxy, the built-in service can remain on loopback while the advertised address uses HTTPS:

```json
"resource_pack_host": {
  "enabled": true,
  "bind_address": "127.0.0.1",
  "bind_port": 25566,
  "public_base_url": "https://packs.example.net/reborn/"
}
```

Configure the proxy so that this public prefix reaches Reborn's `/packs/` path. The public base cannot contain credentials, a query string, or a fragment.

Configurations upgraded from an older release do not have `resource_pack_host`. Reborn preserves their previous no-host behaviour so it cannot silently add a second offer beside an operator's existing pack service. To opt in, stop the server, add the complete block above, run `/pmcr config validate`, and restart.

Under `REQUIRED`, a new connection gets a clear error when hosting is enabled but `/pmcr pack build` has not produced a verified pack yet. Under `OPTIONAL`, the player can still enter with simpler vanilla stand-ins.

## Checking that packs work

Join from a Minecraft `26.1.2` client. Accept the prompt and wait for the pack to finish loading before judging how items look. Then:

```
/pmcr client-profile <player>
/pmcr why farmersdelight:tomato
```

A healthy pack produces stable content and a stable hash for the same inputs. If the hash keeps changing with no configuration or mod changes, something's wrong.

`/pmcr pack build` prints the content UUID, SHA-1, SHA-256, and active download URL. The hosting state at build time is recorded in `reports/resource-pack-latest.json` and `.md`; `/pmcr stats` shows the live successful-download count.

## Common problems

- **Player skips the pack:** Under `REQUIRED`, the connection stops. Under `OPTIONAL`, the player enters with simpler visuals.
- **Download fails:** Open the reported public URL from the player's network. For a remote player, `127.0.0.1` means the player's own computer, not the server, so configure a reachable address. Proxies can also return an HTML error page instead of the ZIP.
- **No active resource pack:** Run `/pmcr pack build` first. Enable `build_resource_pack_on_startup` only if you want this to happen automatically on every start.
- **Old model still showing:** Disconnect, delete *only* this server's cached pack from the client, then reconnect. The server mapping file is unrelated to this client cache and does not need changing.
- **Magenta/black missing texture:** The pack was either not accepted or an asset reference couldn't resolve. Check the client log, rebuild with `/pmcr pack build`, reconnect.
- **Pack keeps changing:** Compare your mod set, config, profiles, reports, and hashes between starts.

`/pmcr pack build` triggers a rebuild but doesn't authorize unsafe mappings. If one object stays plain after a valid pack loads, run `/pmcr why` on it — it might be a deliberate fallback, not a bug.

For deeper pack troubleshooting, see [resource-pack problems](../troubleshooting/resource-pack-or-models.md).
