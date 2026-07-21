# Architecture explained

Let's walk through what actually happens when PolyMc Reborn starts with a content mod installed. No jargon dumps — just the concepts you need to write an adapter.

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

**CompatibilityProvider** — reads a ContentDescriptor and proposes a **MappingDecision**. The decision says: "use this strategy, this vanilla carrier item, these resource paths." Providers propose. They never mutate registries or send packets.

**The planner** — collects all providers' proposals, evaluates them in a fixed order, and locks in the winners as the **MappingPlan**. Native Polymer behavior gets first priority, then explicit adapters, then profiles, heuristics, fallbacks, and finally unsupported.

**The backend** — takes the frozen plan and applies it. For us, that's Polymer, which creates the client-side overlays and resource pack. The API keeps backend details abstract so your adapter code doesn't depend on Polymer internals.

## The lifecycle (in order)

1. Fabric and content mods register their real objects.
2. `PolyMcRebornEntrypoint` callbacks fire — adapters register providers, resources, and explicit projections.
3. PolyMc Reborn analyzes all content and asks providers for proposals.
4. The planner picks winners deterministically, persists mappings, and **freezes** the plan.
5. The backend applies the plan — builds client forms and resource pack assets.
6. Commands and reports let you inspect the result. Nothing can change the frozen plan.

This order is why late registration fails. You can't add a provider from a command because the plan is already frozen by then.

## Safety boundaries

- Unknown clients are treated as vanilla. No "trusted modded passthrough" mode.
- Native Polymer behavior is protected by default. Overriding it requires both a global gate and a narrow rule.
- Unsafe content becomes `UNSUPPORTED` or a conservative `FALLBACK`. We don't guess.
- GUI transactions stay bound to the real server container. Entity interactions target the real server entity.
- There's no creative reverse mapping, no general packet transformation. Those escape hatches don't exist.

## Choosing the right tool

| When you need... | Use... |
|---|---|
| Data-only classification (e.g., "this item is food") | A [compatibility profile](compatibility-profiles.md) |
| Programmatic item/block decisions | A [CompatibilityProvider](write-an-adapter.md) |
| Interactive screens or entity behavior | [GUI/entity adapters](gui-and-entity-adapters.md) |
