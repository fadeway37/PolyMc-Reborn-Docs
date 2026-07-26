# Contributing documentation

Write for a reader who may not know Fabric, Polymer, registries, or server administration. Explain a term in ordinary language when it first appears, then introduce its technical name. Give concrete paths and commands, say what a normal result looks like, and point to a specific next check when it does not.

Documentation is a long-lived guide, not a release report. Keep exact download
versions where readers need them to install or troubleshoot, but put
version-specific test counts, gate results, and change summaries in release
notes. Describe the current practical boundary in ordinary language.

Start with the words a reader would use. For example, say "client" before
introducing an internal client-profile name, and explain what a status means
before showing its enum value. Reserve "must", "never", and warning boxes for
real incompatibility, security, or data-loss risks. Elsewhere, explain the
reason and offer a useful next step instead of sounding like an instruction
issued to the reader.

## Keep both languages complete

Every formal page has one Simplified Chinese file and one English file under the same page ID in `content-manifest.json`.

- Update both languages in the same pull request.
- Keep commands, paths, configuration keys, Java names, mod IDs, registry IDs, version numbers, and safety warnings identical.
- Write naturally in each language. A short placeholder or machine-like line-by-line translation is not a completed counterpart.
- A one-language change is accepted only when an issue explicitly tracks the missing counterpart and maintainers agree before merge.

## Check facts before writing

Use the current `main` branch of [PolyMc Reborn](https://github.com/fadeway37/PolyMc-Reborn). Current Java code, JSON Schema, mod metadata, release metadata, and locked external-mod data take priority over old guides. Never turn a roadmap item, historical test, or narrow compatibility result into a general promise.

## Preview and submit

1. Update the two page files and, when structure or sources change, `content-manifest.json` plus `site/content-manifest.json`.
2. Run `python scripts/check_docs.py`.
3. Run `python scripts/serve.py` and read both versions of every affected page.
4. Open a focused pull request against `main`.
5. Inspect the Cloudflare Preview deployment when the integration provides one. A successful GitHub check does not by itself prove the site rendered correctly.

Before submitting, read the changed prose once as a first-time server owner.
If a sentence sounds like an internal acceptance test, legal notice, or AI
policy rather than help for a person, rewrite it.

Do not add analytics, runtime downloads, private paths, secrets, internal delivery records, or claims of universal mod compatibility. Contributions are licensed under `LGPL-3.0-or-later`.
