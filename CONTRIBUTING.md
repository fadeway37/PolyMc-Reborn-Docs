# Contributing documentation

Contributions must remain accurate, bilingual, and conservative about compatibility.

1. Confirm behavior against the current `main` branch of [PolyMc Reborn](https://github.com/fadeway37/PolyMc-Reborn). Current Java code and JSON Schema take priority over older prose.
2. Edit the Simplified Chinese and English page for the same page ID. Keep commands, paths, configuration keys, Java names, mod IDs, warnings, and security boundaries identical.
3. Update `content-manifest.json` and the deployed copy at `site/content-manifest.json` when pages or sources change.
4. Run `python scripts/check_docs.py`, preview with `python scripts/serve.py`, and inspect both languages.
5. Open a focused pull request against `main`; state the product version or commit used as the source.

Do not claim universal mod compatibility, convert roadmap items into current features, publish private paths or logs, add tracking, or weaken fail-closed guidance. Contributions are licensed under `LGPL-3.0-or-later`.
