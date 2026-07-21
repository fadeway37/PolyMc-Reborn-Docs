# Maintaining the bilingual documentation

After every PolyMc Reborn release or candidate update, verify Minecraft, Java, Fabric Loader, Fabric API, Polymer, release channel, installation dependencies, API Maven coordinate, main config schema, compatibility-profile schema, administrator commands, mapping format, support bundle, known limits, and fail-closed features. Then verify page pairing, terminology, and the Cloudflare production deployment.

Recommended order:

1. Read current code, schemas, `fabric.mod.json`, release metadata, and default-branch documentation.
2. Update product facts in both languages; do not treat a draft or pre-release as stable.
3. Keep commands, keys, paths, API names, warnings, and unsupported boundaries aligned.
4. Update both manifest copies and `TERMINOLOGY.md`.
5. Run `python scripts/check_docs.py` and preview both languages locally.
6. Open a pull request and inspect the Cloudflare preview.
7. Merge to `main`, then confirm the production deployment commit equals GitHub `main`.

If current code contradicts older documentation, document the correction here or in the affected pull request and follow current code/schema behavior. Never silently invent a migration, feature, stable release, or compatibility promise.
