# Ask for help

> **For:** server administrators

A good report lets another person reproduce one failure without receiving your private server.

## Collect the minimum

Include:

- exact Java, Minecraft, Fabric Loader, Fabric API, Polymer, PolyMc Reborn, and affected mod versions;
- whether the server reaches “Done” and whether a clean client joins;
- the exact registry ID and `/pmcr why` result when content is involved;
- the first relevant error from server and client, with a small amount of context;
- `/pmcr report` output and a sanitized support bundle when safe;
- numbered reproduction steps, expected result, actual result, and whether it occurs after reconnect;
- changes since the last working start.

Create the local bundle with `/pmcr support bundle` and inspect `config/polymc-reborn/support/polymc-reborn-support.zip` before attaching it. Do not upload worlds, access tokens, private keys, addresses, player identifiers, credentials, raw private logs, or mod JARs.

## Example report

> With Minecraft 26.1.2 and the attached exact version list, the server starts and a clean client joins after accepting the required pack. Giving `examplemod:food` works, but after eating one item the stack does not decrease. `/pmcr why examplemod:food` reports `FALLBACK`. Reproduced twice on a copied world after reconnect; no other content mod is needed. The redacted report and inspected support bundle are attached.

This states one observable problem without claiming the fallback itself is wrong.

Use the [documentation repository issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues) for documentation errors and the [product repository issues](https://github.com/fadeway37/PolyMc-Reborn/issues) for ordinary product bugs. Report vulnerabilities privately through the [security advisory form](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new).
