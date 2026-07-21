# Support and security

> **For:** server administrators

A support bundle gathers the small set of sanitized diagnostics usually needed to investigate PolyMc Reborn. It is created locally; the command does not upload it.

Generate it with:

```text
/pmcr support bundle
```

Use `/pmcr support bundle status` to inspect bundle work. The archive is written as `config/polymc-reborn/support/polymc-reborn-support.zip`.

## What it contains

The service collects sanitized configuration, diagnostic policy and reports, a runtime summary, and a redaction manifest describing the filtering. It is designed to exclude worlds, player identifiers, network addresses, credentials, keys, mod JARs, the process environment, and raw logs.

Exclusion is a safety layer, not permission to upload without looking. Open the ZIP, read every file, remove anything inappropriate for the destination, and share only with the people investigating the issue. If a helper asks for a world, token, private key, or full unredacted environment as the first step, stop.

## Bug or vulnerability?

For ordinary behavior problems, follow [ask for help](../troubleshooting/ask-for-help) and use the public issue tracker after redaction. Include exact versions, a minimal reproduction, the relevant registry ID, report, and what happened instead of what was expected.

A security weakness is different: it may allow unauthorized access, data exposure, privilege bypass, or a harmful input. Report it privately through the product repository's [security advisory form](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new). Do not publish a working exploit or secret in a documentation issue.

The support bundle is not a world backup and cannot restore a server. Keep operational backups separately and use [mappings and recovery](mappings-and-recovery.md) for rollback.
