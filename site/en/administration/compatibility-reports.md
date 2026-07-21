# Compatibility reports

> **For:** server administrators

A compatibility report answers two practical questions: “What can players receive?” and “Why does this specific object look this way?” It records the frozen plan; generating a report does not change that plan.

## Generate a report

Run as an administrator:

```text
/pmcr report
```

The default configuration writes JSON and Markdown below `config/polymc-reborn/reports/`. JSON is useful for tools; Markdown is easier to read. Run `/pmcr report json` or `/pmcr report markdown` when you need one format. Reports are written in stable order so useful diffs remain reviewable.

Start with unsupported and error entries, then examine fallback entries for content your players use. A large native count alone is not proof that every interaction works.

## Explain one registry ID

A registry ID is the unique catalogue name of an object. For example:

```text
/pmcr why farmersdelight:tomato
```

Read the returned ID, status, winning provider tier, client representation, and decision explanation. Wording varies by build, so use the values from your server rather than matching a screenshot.

- `NATIVE`: the mod already provides Polymer behavior, which is protected by default.
- `PROFILE`: a JSON compatibility profile supplied a known rule.
- `FALLBACK`: a conservative vanilla carrier was selected. This can be acceptable when the real identity and mechanics remain correct.
- `UNSUPPORTED`: no safe client form was found. Do not force the object onto ordinary clients.
- `ERROR`: planning failed; preserve the report and investigate before use.

The complete list also includes `EXPLICIT`, `LEGACY`, and `HEURISTIC`. Their examples are in [statuses and terms](../reference/statuses-and-terms.md).

## Turn a result into an action

If a food item is `FALLBACK`, test its name, stack, use behavior, drop/pickup, and reconnect. If a screen or entity is `UNSUPPORTED`, it usually needs an explicit adapter rather than a different resource pack. If a native mapping is unexpectedly replaced, check `override_native_polymer`; it should remain `false` unless both a narrow rule and the dangerous global override were deliberately approved.

Use `/pmcr diagnostics why <code>` for a diagnostic code and `/pmcr diagnostics list <mod-id>` to narrow diagnostics to a mod. These are different from asking why a registry object was mapped.

Reports can still contain mod IDs, configuration choices, and operational details. Review them before posting publicly. For a safer collection of support material, see [support and security](support-and-security.md).
