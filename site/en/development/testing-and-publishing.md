# Test an adapter before publishing

The easiest adapter bugs to miss are not complete failures. They look fine on first login and only appear after another inventory action or a reconnect. This page suggests a small set of tests that catch those problems without turning every change into a full release exercise. Use the parts that match what your adapter actually handles.

## Start with the problem it intends to solve

Before testing, write a few lines describing the adapter's scope:

- the mod and version it targets;
- the registry IDs or content types it handles;
- the actions players can take;
- anything deliberately left out for now.

That short list tells you which tests matter and keeps a result for one item from becoming a claim about the whole mod.

## Take each piece of content through a round trip

Join the test server from a client. The client does not need the server's content mods.

For most items and blocks, this is enough:

1. obtain the item or place the block;
2. move, use, drop, or break it;
3. save the world and rejoin;
4. repeat the same action.

Check `/pmcr why <registry-id>` as well. It should show your rule, rather than an unrelated provider or a simpler automatic form.

For a GUI adapter, try ordinary clicks, Shift-click, dragging, closing, and two players viewing the same menu. The point is not to mechanically exercise every mouse gesture. It is to confirm that every item change goes through the real server menu without duplication or loss.

For an entity adapter, cover spawning, movement, leaving tracking range, reconnecting, damage, and removal. If players can attack or use the entity, add distance, permission, and invalid-target cases.

## Add two short negative checks

First, choose a neighbouring ID that the adapter should not match and confirm it remains untouched. Second, if the target mod supplies native Polymer support, confirm your rule does not replace it accidentally.

Those two checks often find overly broad matching more effectively than a long list of repeated success cases.

## Check that the resource pack is stable

Build the pack twice without changing the inputs:

```
/pmcr pack build
/pmcr pack build
```

The two digests should match. If they do not, look for traversal order, temporary file names, timestamps, or dynamically generated content. An unstable pack makes clients download it repeatedly and makes bugs harder to reproduce.

## Describe results for people

A useful release note says what a player can expect. For example:

> Tested on Minecraft 26.1.2 with version Y of mod X. Item A and block B work through obtain, use, save, and reconnect. Custom GUIs, entities, and other IDs have not been tested yet.

That is more useful than "full support for mod X" and does not leave future maintainers assuming that every feature was covered. The internal `FULL_FOR_TESTED_SCOPE` label only means that the listed scenarios passed; it does not need to lead the public description.

## What to include when publishing

An adapter is normally published as a separate server-side Fabric mod. Give readers the information they need to decide whether it fits:

- supported mod and adapter versions;
- installation location and required dependencies;
- content you verified and content that remains outside the scope;
- backup advice for updating or removing it;
- source, licence, and change history.

Use stable mod and provider IDs and register through the `polymc-reborn` entrypoint. The adapter compiles against the Reborn API but does not need to bundle PolyMc Reborn, Polymer, or another API copy in its JAR.

After an update to the target mod, Minecraft, Reborn API, or Polymer, repeat the tests that match the adapter's scope. If a new version introduces uncertain behaviour, narrow the rule first and let unverified content keep its previous handling while support is improved.
