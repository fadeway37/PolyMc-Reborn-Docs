# Configuration and mapping problems

Stop the server before changing JSON or restoring mappings. Always preserve the failed files — corruption never justifies silently replacing state.

## Config schema errors

`/pmcr config validate` is the first thing to run when the server can stay up. Common failures:
- Unknown keys or typos in field names
- Wrong value types (string where a number is expected)
- Invalid enum values
- Unsafe combinations

Compare your file against the [configuration reference](../reference/configuration.md). Don't paste a whole old config over the new schema — fix the specific field.

## Profile not taking effect

If a compatibility profile under `compat.d/` isn't doing anything:

1. Files must be valid JSON matching the profile schema
2. Check the target mod ID and registry ID are exact matches
3. Validate, then restart — profiles loaded after plan freeze can't affect the running plan

?> Profiles are declarative JSON that select known representations. They can't execute scripts. Copying a file into a running server won't rewrite the frozen plan.

## Native Polymer protection not overriding

A mod's native Polymer behavior wins by default. That's intentional — we protect it. `override_native_polymer: true` is only a global gate. You also need a narrow authorizing rule. If a rule doesn't override native content, that's the protection system working as designed.

## Capacity and rollback

If carrier or block-state capacity is exhausted:

1. Stop adding mappings.
2. Use `/pmcr mapping diff` and `dry-run` to identify what's consuming it.
3. Don't enable packet fallback, creative reverse mapping, or native override to "create" capacity. They don't.

For a bad change:

1. Stop players.
2. Select a known backup ID.
3. Run `/pmcr mapping rollback <backup-id>`.
4. Follow the restart instructions.
5. Validate and test.

!> World, mod set, and mapping must come from the same backup. Mixing them can lose content. If no valid backup exists, keep the originals and [ask for help](ask-for-help.md).
