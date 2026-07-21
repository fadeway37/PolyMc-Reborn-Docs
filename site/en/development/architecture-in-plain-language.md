# Architecture in plain language

> **For:** mod developers

Suppose the server owns `farmersdelight:tomato`. It must remain a real Tomato because Farmer’s Delight decides its food behavior, recipe use, stack, and saved identity. An ordinary client does not know that registry ID, so it receives a vanilla item form it can decode plus pack resources that help identify it. That visible form is a projection, not a replacement of the server object.

## The four useful names

A `ContentDescriptor` is the factual card for one registered server object: registry ID, owning mod, content type, and analyzed attributes. It does not contain a client implementation.

A `CompatibilityProvider` examines that card and may propose a `MappingDecision`. The decision names a strategy, client carrier, resources, confidence, degradation, warnings, and a reason chain. Providers propose; they do not mutate registries or send packets.

The planner evaluates providers in a stable order and freezes the selected decisions into a `MappingPlan`. Native Polymer behavior comes first by default, followed by narrowly authorized administrator, explicit, legacy, profile, heuristic, fallback, and unsupported tiers.

A backend applies the frozen decision. The Polymer backend creates the client overlay and resources while the real server registrations remain authoritative. Keeping the public contracts backend-neutral prevents Polymer implementation types from leaking into every adapter.

## Lifecycle

1. Fabric and the content mods register their real objects.
2. `PolyMcRebornEntrypoint` callbacks register providers, resources, and explicit projections.
3. PolyMc Reborn analyzes content and asks providers for candidates.
4. The planner chooses deterministically, persists relevant assignments, and freezes the plan.
5. The backend applies client-facing behavior and builds deterministic resources.
6. Commands and reports explain the result; they do not mutate the frozen plan.

This order is why late registration is rejected. An online command changing the carrier for an item already in player inventories would make different clients disagree.

## Safety boundary

Unknown clients are treated as vanilla. Native Polymer support is protected. Unsafe content becomes `UNSUPPORTED` or a conservative `FALLBACK` instead of being guessed. GUI transactions remain tied to the real container, and entity interaction targets the real server entity. Creative reverse mapping, general packet transformation, and trusted-modded passthrough are not active escape hatches.

Use a profile for bounded data rules, a provider for programmatic item or block knowledge, and explicit GUI/entity adapters when transactions or interactions are involved.
