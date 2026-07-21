# Compatibility profiles

A compatibility profile is a JSON file that declares a narrow, data-only rule. Use it when you don't need any Java code — just "classify this one tested item as food" or "this exact block uses a textured full cube." Profiles can't execute code, inspect files, or create GUI transactions.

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
| `target_version` | The exact mod version you tested against. Update this when the mod updates. |
| `priority` | Higher numbers go first. Default 0 is fine for most cases. |
| `rules[].match` | Which content this rule targets. Prefer `exact_id` — it's safe and predictable. |
| `rules[].action` | What to do with matched content. |

### Available actions

- `item_carrier_category` — classify an item as food, tool, etc.
- `disabled` — explicitly disable automatic mapping for an ID
- `textured-full-cube` — assign a block strategy (tested safe cubes only!)
- `exact_fallback_state` — specific vanilla block state fallback
- `entity_replacement` — entity surrogate
- `gui_classification` — GUI type hint

Availability in the schema doesn't guarantee a specific target is safe. Test it.

## Using a profile

1. Create the file under `compat.d/`
2. Run `/pmcr config validate`
3. Restart the server
4. Run `/pmcr why examplemod:food`
5. Expect the status to be `PROFILE` (unless a higher tier like `NATIVE` legitimately wins)

?> Profiles loaded into a running server can't affect the frozen plan. Always restart.

!> Keep `override_native_polymer: false` in profile rules. Setting it to `true` still requires the dangerous global gate in the main config. Don't use broad glob patterns to override future content. Version the profile alongside the mod version you tested.
