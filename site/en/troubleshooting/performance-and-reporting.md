# Performance and Reporting

> Language: [简体中文](/zh-cn/troubleshooting/performance-and-reporting.md)

## Symptoms

Startup becomes much slower, the pack rebuilds repeatedly, reports grow, Mapping/pack capacity approaches limits, GUI/entity sessions do not return to zero, or `/pmcr support bundle` fails.

## Causes and checks

Discovery, resource traversal, persistence, and filesystem work should occur only at startup or explicit pack build; packet hot paths use frozen O(1) lookups. Check frequent mod/Profile/resource changes, large/cyclic resource graphs, path conflicts, undersized `cache_limits`/`resource_extraction_limits`, a Mapping Store near 32 MiB, and report entry/byte/cache-hit/session/projection counts.

Run `/pmcr stats`, `/pmcr mappings status`, `/pmcr diagnostics status`, `/pmcr report`, and `/pmcr support bundle status`. For bundle failure, check whitelist source bounds, symlink/path escape, write permission, and disk capacity. A failed write must not replace the last valid ZIP.

## Safe repair

Stabilize mod/resource inputs during maintenance, fix cycles/conflicts, raise limits only within Schema bounds, clear cache only after confirming it is rebuildable, restart, and compare reports. Treat GUI/entity leakage as a lifecycle defect; do not hide it by increasing capacity.

> **Do not:** add filesystem access to packet hot paths, rely on HashMap/filesystem enumeration order, disable bounds, publish raw logs/absolute paths, or treat “server started” as a complete performance pass.

Issue information: exact versions/mod set, startup phase timing, Mapping/pack/report sizes and hashes, cache hit, diagnostic counts, disk error, minimal reproduction, and reviewed support bundle. Do not upload worlds or profiler paths that were not redacted.
