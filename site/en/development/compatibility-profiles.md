# Compatibility profiles

> **For:** adapter authors and server administrators

A profile is a data-only JSON file for a known, narrow compatibility rule. It is useful when no Java behavior is needed—for example, classifying one tested item as food. It cannot execute code, inspect arbitrary files, or invent GUI transactions.

Place files under `config/polymc-reborn/compat.d/`. A minimal complete profile is:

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

Use exact IDs whenever practical. Other schema actions include disabling automatic mapping, a tested `textured-full-cube` block strategy, an exact vanilla fallback state, entity replacement, and GUI classification. Availability in the schema is not proof that a specific target is safe.

Validate configuration, restart, then run `/pmcr why examplemod:food` and `/pmcr report`. A matching result should be `PROFILE` unless a higher tier, especially `NATIVE` or `EXPLICIT`, legitimately wins. Files loaded after plan freeze cannot affect the running plan.

`override_native_polymer` should remain `false`. Setting it in a narrow rule still requires the dangerous global gate, and the combination needs explicit testing and review. Never use a broad glob to override future content. Version the profile beside the mod version it was tested against and retest when IDs or behavior change.
