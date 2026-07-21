# Safety rules

These rules show up throughout the documentation. We've collected them here so you can refer to them in one place instead of reading the same warnings on every page.

## The Mapping Store is not a cache

**`mappings-v1.json` is operational state.** It records which vanilla forms are assigned to which modded objects across restarts. Treat it like your world save — not like something you can delete and regenerate.

- Deleting it changes item appearances unpredictably
- It can exhaust the carrier pool differently on regeneration
- It can break the connection between your world and its saved state
- Never delete it to "refresh" an appearance or "fix" an unknown error

## Three settings you should never enable

| Setting | What happens | Why it's dangerous |
|---|---|---|
| `creative_reverse_mapping_enabled: true` | Startup validation rejects it | Feature is unfinished and unsafe |
| `packet_fallback_enabled: true` | Warns but does nothing | Not a real feature — doesn't actually help |
| `override_native_polymer: true` | Opens a global gate | Even if enabled, you also need a narrow authorizing rule. Alone it does nothing safe |

## Native Polymer is protected — on purpose

When a content mod provides its own Polymer behavior, PolyMc Reborn protects it by default. This is intentional. To override it, you need **both**:
1. `override_native_polymer: true` in the main config
2. A narrow rule (profile or adapter) that explicitly authorizes the override

This dual-gate exists so you can't accidentally strip native support. If a rule isn't overriding native content, that's the protection system working.

## Never delete mods from a live production world

The vanilla carrier is just a display. The real modded object is still stored in the world. Removing the mod that defines it erases the registry entries — regardless of what the vanilla carrier showed.

- Always rehearse mod removal on a copy first
- Always back up the world, `mods/`, config, and `mappings-v1.json` together
- Always expect item loss if you skip this step

## Rollbacks need matching backup sets

World, mod set, config, and Mapping Store must come from the **same backup**. Mixing a newer world with older registry objects will lose content. Mapping-only rollback (`/pmcr mapping rollback <backup-id>`) only covers mapping state — it can't restore registry entries from a mod you've already removed.

## Frozen plans can't be changed at runtime

Commands inspect the plan. They never mutate it. Registrations, profiles, configuration, and mappings all require a proper stop-edit-validate-restart cycle. No online command changes how items are represented while players are connected.

## Carriers and block states are finite

You can't add unlimited mappings. Vanilla carriers and block states are a limited pool. If you hit capacity:
- Stop adding mappings
- Use `/pmcr mapping diff` and `dry-run` to identify what's consuming it
- Add explicit representations or split your use case
- Never enable dangerous overrides to "create" imaginary capacity

## Fail closed, not fail open

When PolyMc Reborn doesn't know how to safely represent something, it marks it `UNSUPPORTED` or uses a conservative `FALLBACK`. This is by design. Forcing `UNSUPPORTED` content through with broad overrides will cause crashes, item loss, or security problems.
