# Support and security

When you need another person to help investigate, a **support bundle** collects a sanitized configuration and diagnostic summary. It creates a local ZIP, does not upload it automatically, and avoids handing over a complete world or full log.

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

Automatic sanitizing reduces risk, but it is still worth opening the ZIP before sharing and removing anything you would rather keep private. World files, tokens, private keys, and a full unredacted environment are not normally needed to troubleshoot an ordinary bug.

## Is it a bug or a security issue?

**For ordinary problems:** follow [ask for help](../troubleshooting/ask-for-help) and include the versions, a short reproduction, any relevant registry ID, and the actual and expected result.

**For security issues** (unauthorized access, data exposure, privilege bypass, harmful inputs): report privately through the product repository's [security advisory form](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new). A public issue is not the right place for exploit details or secrets.

The support bundle does not contain a full world and cannot replace routine backups. For rollback, see [mappings and recovery](mappings-and-recovery.md).
