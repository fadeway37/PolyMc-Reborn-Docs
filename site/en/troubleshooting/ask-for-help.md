# Ask for help

A good bug report lets someone else reproduce your problem without access to your private server. Here's how to write one.

## What to include

- **Exact versions** of Java, Minecraft, Fabric Loader, Fabric API, Polymer, PolyMc Reborn, and the affected content mod
- Whether the server reaches "Done" and whether a clean client can join
- The **exact registry ID** and the output of `/pmcr why <registry-id>` (for content issues)
- The **first** relevant error from server and client logs, with a few lines of context
- `/pmcr report` output and (when safe to share) a sanitized support bundle
- Numbered reproduction steps: what you did, what you expected, what actually happened, and whether it happens after reconnect
- What changed since the last working start

## Creating a safe support bundle

```
/pmcr support bundle
```

The archive is at `config/polymc-reborn/support/polymc-reborn-support.zip`. Open it, read every file, and remove anything you shouldn't share before attaching it.

!> **Never share:** worlds, access tokens, private keys, IP addresses, player identifiers, credentials, raw private logs, or mod JARs.

## Example report

Here's what a good one looks like:

> Minecraft 26.1.2, exact versions attached. Server starts and a clean client joins after accepting the required pack. `/give @s examplemod:food` works, but after eating one item the stack doesn't decrease. `/pmcr why examplemod:food` shows `FALLBACK`. Reproduced twice on a copied world, including after reconnect. No other content mods installed. Redacted report and inspected support bundle attached.

This states one observable problem. It doesn't claim the fallback itself is wrong — it describes a specific behavior that's broken.

## Where to report

- **Documentation errors** → [docs repository issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- **Product bugs** → [product repository issues](https://github.com/fadeway37/PolyMc-Reborn/issues)
- **Security vulnerabilities** → [private security advisory](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new) — never post exploits publicly
