# Architecture explained

This page uses one Tomato to explain what PolyMc Reborn does during startup. Seeing the whole path first makes the class names much easier to understand.

## The problem

Your server has `farmersdelight:tomato`. Farmer's Delight decides its food behavior, recipe use, stack size, and saved identity. A vanilla client has never heard of `farmersdelight:tomato` — it can't decode that registry ID. So we need to show the client something it *can* understand, while keeping the real Tomato on the server.

That "something" is called a **projection** — a vanilla-safe form that stands in for the real object. It's not a replacement. The server still owns the real Tomato.

## The big picture

```
Modded content (farmersdelight:tomato)
          │
          ▼
   ContentDescriptor        ←─ "Here are the facts about this item"
          │
          ▼
  CompatibilityProvider(s)  ←─ "I can handle this one! Use paper as carrier"
          │
          ▼
       The Planner          ←─ Picks winners, freezes the plan
          │
          ▼
    Polymer Backend         ←─ Creates vanilla overlays + resource pack
          │
          ▼
   Vanilla Client           ←─ Sees minecraft:paper with Tomato name/texture
```

## The four key pieces

**ContentDescriptor** — a fact card for one registered object. It records the registry ID, owning mod, content type (item, block, etc.), and analyzed attributes. It doesn't contain client code — it's just metadata.

**CompatibilityProvider** — reads a ContentDescriptor and proposes a **MappingDecision**: which client form can be used and which resources it needs. A provider offers a decision; it does not directly mutate registries or send data.

**The planner** — collects all providers' proposals, evaluates them in a fixed order, and locks in the winners as the **MappingPlan**. Native Polymer behavior gets first priority, then explicit adapters, then profiles, heuristics, fallbacks, and finally unsupported.

**The backend** — takes the frozen plan and applies it. For us, that's Polymer, which creates the client-side overlays and resource pack. The API keeps backend details abstract so your adapter code doesn't depend on Polymer internals.

## The lifecycle (in order)

1. Fabric and content mods register their real objects.
2. `PolyMcRebornEntrypoint` callbacks fire — adapters register providers, resources, and explicit projections.
3. PolyMc Reborn analyzes all content and asks providers for proposals.
4. The planner picks winners deterministically, persists mappings, and **freezes** the plan.
5. The backend applies the plan — builds client forms and resource pack assets.
6. Commands and reports let you inspect the result. New registrations wait for the next start.

This is why providers register in startup callbacks: once players begin joining, the chosen presentation should remain stable.

## Why these boundaries exist

- A client that declares no extra capabilities is handled as an ordinary Minecraft client.
- A mod's own Polymer form normally understands its content best, so it takes priority.
- Content without a reliable form uses a simpler presentation or remains unavailable for now.
- GUI item changes still pass through the real server menu, and entity interactions target the real server entity.
- Creative-item reverse recognition and general packet translation are not enabled because mistakes there can easily make client and server state disagree.

## Choosing the right tool

| When you need... | Use... |
|---|---|
| Data-only classification (e.g., "this item is food") | A [compatibility profile](compatibility-profiles.md) |
| Programmatic item/block decisions | A [CompatibilityProvider](write-an-adapter.md) |
| Interactive screens or entity behavior | [GUI/entity adapters](gui-and-entity-adapters.md) |
