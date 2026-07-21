# Support and security

When something goes wrong, a support bundle collects the sanitized diagnostics another person needs to investigate — without handing over your world, logs, or private data. The command creates a local ZIP; it never uploads anything.

## Generate a bundle

```
/pmcr support bundle
```

The archive lands at `config/polymc-reborn/support/polymc-reborn-support.zip`. To inspect the last bundle:

```
/pmcr support bundle status
```

## What's inside

The bundle includes sanitized configuration, diagnostic reports, a runtime summary, and a manifest describing what was redacted. It's designed to **exclude**:

- Worlds and player data
- Player identifiers and IP addresses
- Credentials, keys, and tokens
- Mod JARs
- Raw logs
- Process environment variables

!> Exclusion is a safety layer, not permission to share without looking. Open the ZIP, read every file, and remove anything you're not comfortable sharing. If someone asks for your world, tokens, private keys, or full unredacted environment as step one — stop. That's not a legitimate support request.

## Is it a bug or a security issue?

**For ordinary problems:** follow [ask for help](../troubleshooting/ask-for-help). Include exact versions, a minimal reproduction, the registry ID in question, your report, and what happened vs. what you expected.

**For security issues** (unauthorized access, data exposure, privilege bypass, harmful inputs): report privately through the product repository's [security advisory form](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new). Don't post exploits or secrets in a public issue.

?> The support bundle is not a world backup. Keep operational backups separately. For rollback use [mappings and recovery](mappings-and-recovery.md).
