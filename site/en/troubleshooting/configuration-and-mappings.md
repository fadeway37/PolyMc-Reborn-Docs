# Configuration and mapping problems

Stop the server before changing JSON or restoring mappings, and keep the original failing files. That gives you something to compare and avoids overwriting state that may still be recoverable.

## Config schema errors

`/pmcr config validate` is the first thing to run when the server can stay up. Common failures:
- Unknown keys or typos in field names
- Wrong value types (string where a number is expected)
- Invalid enum values
- Unsafe combinations

Compare your file with the [configuration reference](../reference/configuration.md) and fix the field named by the error. Copying an entire old configuration often brings removed fields back.

## Profile not taking effect

If a compatibility profile under `compat.d/` isn't doing anything:

1. Confirm the file is valid JSON matching the profile schema
2. Check the target mod ID and registry ID are exact matches
3. Validate, then restart — profiles loaded after plan freeze can't affect the running plan

Compatibility profiles are ordinary JSON and can only select known presentations; they cannot run scripts. The server reads them on its next start.

## Native Polymer protection not overriding

A mod's own Polymer presentation takes priority because the mod normally understands its content best. `override_native_polymer: true` is only the general permission to override; a specific narrow rule is still needed. An ordinary profile not replacing native content is expected.

## Capacity and rollback

If carrier or block-state capacity is exhausted:

1. Stop adding mappings.
2. Use `/pmcr mapping diff` and `dry-run` to identify what's consuming it.
3. Packet fallback, creative reverse mapping, and native override do not add capacity.

For a bad change:

1. Stop players.
2. Select a known backup ID.
3. Run `/pmcr mapping rollback <backup-id>`.
4. Follow the restart instructions.
5. Validate and test.

Restore the world, mod set, and mapping from the same backup. If no valid backup exists, keep the originals and [ask for help](ask-for-help.md) before overwriting anything else.
