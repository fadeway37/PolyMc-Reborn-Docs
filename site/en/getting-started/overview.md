# Overview

> Language: [简体中文](/zh-cn/getting-started/overview.md)

This page is for operators evaluating PolyMc Reborn for the first time. Begin only if you can test a disposable world copy and keep support statements limited to the exact mod versions and features you exercise.

The server discovers content in stable registry-ID order. `CompatibilityProvider` implementations propose explained candidates, the planner resolves them with fixed precedence into an immutable `MappingPlan`, and the Polymer backend applies selected client representations. Commands inspect the frozen plan; they cannot remap a live server. Real registrations, inventories, AI, damage, and mod logic are never replaced by projections.

Automatic scope currently covers conservative semantic item carriers and full-cube blocks with complete stable shapes and an unambiguous `variants` model. GUIs and entities require explicit Java Adapters. Complex shapes, arbitrary client renderers, automatic GUI/entity guessing, and unbounded packet rewriting fail closed.

Recommended evaluation order:

1. Confirm the [exact versions and dependencies](/en/getting-started/requirements-and-installation.md).
2. Complete a [first start](/en/getting-started/first-start.md) on a world copy.
3. Inspect compatibility, Mapping Diff, and resource-pack reports.
4. Test login, items, blocks, GUIs, entities, reconnect, and resource-pack refusal separately.
5. Make only feature-scoped support claims backed by those checks.

> **Do not:** install original PolyMc or PolyMc-Extra alongside Reborn, delete the Mapping Store to “retry,” treat `FALLBACK` as full compatibility, or admit players to an untested production world.
