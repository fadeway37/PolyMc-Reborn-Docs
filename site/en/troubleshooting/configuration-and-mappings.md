# Configuration and mapping problems

> **For:** server administrators

Stop the server before changing JSON or restoring mappings. Preserve the failed files; corruption never justifies silently replacing state.

## Configuration schema errors

Run `/pmcr config validate` when the server can remain up safely. Unknown keys, wrong value types, invalid enum values, and unsafe combinations fail validation. Compare the exact field with the [configuration reference](../reference/configuration.md). Do not paste a whole older config over the current schema.

## Profile does not take effect

Files belong under `config/polymc-reborn/compat.d/` and must match the compatibility-profile schema. Profiles are declarative JSON: they select known representations but cannot execute scripts. Check the target mod ID and registry ID, validate, then restart. Providers and profiles must register before plan freeze, so copying a file into a running server cannot rewrite the plan.

## Native Polymer protection

A mod's native Polymer behavior wins by default. `override_native_polymer=true` is only a dangerous global gate; replacement also needs a narrow authorizing rule. If a rule does not override native content, that is normally protection working as designed, not a broken priority system.

## Capacity and rollback

If carrier or block-state capacity is exhausted, stop adding mappings. Use `/pmcr mapping diff` and `dry-run` to identify the change. Do not enable packet fallback, creative reverse mapping, or global native override to create imaginary capacity.

For a bad change, stop players, select a known backup, run `/pmcr mapping rollback <backup-id>`, follow the restart path, then validate and test. World, mod set, and mapping must belong together. If no valid backup exists, keep the originals and [ask for help](ask-for-help.md).
