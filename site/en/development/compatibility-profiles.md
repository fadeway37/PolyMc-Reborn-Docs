# Compatibility profiles

A compatibility profile is an ordinary JSON file for a small, data-only rule. It can say "show this item as food" or "use a full-cube model for this block" without Java code. It cannot execute code, inspect arbitrary files, or implement GUI interactions.

## Where files go

Put them under `config/polymc-reborn/compat.d/`. Each file is one profile.

## Minimal profile

```json
{
  "schema_version": 1,
  "id": "example-food",
  "target_mod": "examplemod",
  "target_version": "1.2.3",
  "optional_dependencies": [],
  "priority": 0,
  "description": "Classify the tested example food item",
  "rules": [
    {
      "match": {
        "exact_id": "examplemod:food",
        "registry_type": "item",
        "owner_mod": "examplemod"
      },
      "action": {
        "type": "item_carrier_category",
        "value": "food",
        "override_native_polymer": false
      }
    }
  ]
}
```

### Rules at a glance

| Field | What it does |
|---|---|
| `id` | Unique name for this profile. Use your mod's namespace. |
| `target_mod` | The mod this profile applies to. |
| `target_version` | The mod version this rule describes. Check it again after a mod update. |
| `priority` | Higher numbers go first. Default 0 is fine for most cases. |
| `rules[].match` | Which content this rule targets. `exact_id` is easiest to understand and least likely to catch new content accidentally. |
| `rules[].action` | What to do with matched content. |

### Available actions

- `item_carrier_category` — classify an item as food, tool, etc.
- `disabled` — explicitly disable automatic mapping for an ID
- `textured-full-cube` — assign a block strategy (tested safe cubes only!)
- `exact_fallback_state` — specific vanilla block state fallback
- `entity_replacement` — entity surrogate
- `gui_classification` — GUI type hint

A valid schema only proves the file is written correctly, not that a target fits the chosen presentation. Test its actual behaviour before relying on it.

## Using a profile

1. Create the file under `compat.d/`
2. Run `/pmcr config validate`
3. Restart the server
4. Run `/pmcr why examplemod:food`
5. Expect the status to be `PROFILE` (unless a higher tier like `NATIVE` legitimately wins)

Profiles are read during startup, so restart the server after changing one.

Most profiles should keep `override_native_polymer: false`. Replacing a mod's own Polymer form needs both the main configuration gate and a specific narrow rule. Prefer exact IDs so future content added by the mod does not inherit an old rule accidentally.
