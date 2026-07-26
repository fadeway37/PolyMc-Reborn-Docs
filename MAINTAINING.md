# Maintaining the documentation

Use this order when PolyMc Reborn or a documented external mod changes:

1. Verify current code, schemas, `fabric.mod.json`, release metadata, and locked external-mod data.
2. Update both languages. Keep commands, keys, paths, version numbers, safety boundaries, and unsupported cases aligned.
3. Update both manifest copies and `TERMINOLOGY.md` when structure or terminology changes.
4. Run `python scripts/check_docs.py` and `python scripts/serve.py --check`.
5. Read the changed pages in the local site; automatic checks cannot judge whether an explanation is understandable.
6. Open a pull request and inspect its Cloudflare Preview if available.
7. After merge, confirm the production deployment commit matches GitHub `main` and request the key routes.

For every product release or candidate, recheck Minecraft, Java, Fabric Loader, Fabric API, Polymer, the download channel, public API coordinate, commands, configuration schema, compatibility-profile schema, mapping format, support bundle behavior, and known limitations. Update installation facts where needed, but keep release-specific benchmarks and gate summaries in the product release notes. The main documentation should continue to read naturally after the next release replaces the current one.

If code and old prose disagree, correct the documentation and record the discrepancy in the pull request. Do not invent a migration, stable download, compatibility result, or product feature.
