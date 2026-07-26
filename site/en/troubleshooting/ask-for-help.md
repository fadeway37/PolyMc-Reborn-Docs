# Ask for help

A useful report does not need to be long. If another person knows the versions, the action you took, and the first point where reality differed from your expectation, they can usually reproduce the problem.

## A report that is easy to use

Write it in this order:

1. versions of Java, Minecraft, Fabric Loader, Fabric API, Polymer, PolyMc Reborn, and the affected content mod;
2. whether the server reaches `Done` and whether the client can join;
3. the shortest reproduction steps;
4. what you expected and what actually happened;
5. the earliest relevant error from the server and client logs;
6. for one piece of content, its registry ID and `/pmcr why <registry-id>` result;
7. what changed since the last working start.

Mention whether the problem remains after leaving and rejoining. That is especially helpful for inventory, block-state, and mapping issues.

## Create a support bundle

```
/pmcr support bundle
```

The file appears at `config/polymc-reborn/support/polymc-reborn-support.zip`. Common sensitive data is excluded, but it is still worth opening the archive before attaching it.

World files, access tokens, private keys, player IPs, credentials, and complete private logs are not normally needed. If someone genuinely needs another file, they should be able to explain its purpose and the exact portion required.

## An example you can adapt

> Minecraft 26.1.2; full versions attached. The server starts and the client joins after accepting the resource pack. `/give @s examplemod:food` creates the item, but eating one does not reduce the stack. The problem remains after reconnecting. `/pmcr why examplemod:food` reports `FALLBACK`. Reproduced twice in a server copy, with an inspected support bundle attached.

This describes an observable result without guessing the cause. A maintainer can start directly with item use and stack synchronization.

## Where to send it

- Documentation content or broken links: [documentation issues](https://github.com/fadeway37/PolyMc-Reborn-Docs/issues)
- Reborn behaviour: [product issues](https://github.com/fadeway37/PolyMc-Reborn/issues)
- Unauthorized access, data exposure, or permission bypass: [private security advisory](https://github.com/fadeway37/PolyMc-Reborn/security/advisories/new)

Use the private channel for security reports. Do not attach exploit details or secrets to an ordinary public issue.
