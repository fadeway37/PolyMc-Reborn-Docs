# PolyMc Reborn Docs

This repository contains the complete Simplified Chinese and English documentation for [PolyMc Reborn](https://github.com/fadeway37/PolyMc-Reborn). The site covers installation, server administration, troubleshooting, extension development, reference material, and project policy. It is an independent Docsify site deployed through Cloudflare Pages.

- Production site: <https://polymc-reborn-docs.pages.dev>
- Chinese entry: <https://polymc-reborn-docs.pages.dev/#/zh-cn/>
- English entry: <https://polymc-reborn-docs.pages.dev/#/en/>

## Local preview

Python 3 is the only local requirement:

```text
python scripts/serve.py
```

Open `http://127.0.0.1:3000`. The server exposes only `site/` and binds only to loopback by default. Validate the bilingual page set and internal links with:

```text
python scripts/check_docs.py
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [TERMINOLOGY.md](TERMINOLOGY.md), and [MAINTAINING.md](MAINTAINING.md). Update both language versions and `content-manifest.json` in the same pull request. Product behavior must be sourced from the current [PolyMc Reborn repository](https://github.com/fadeway37/PolyMc-Reborn), with current code and schemas taking priority over older prose.

Documentation is licensed under `LGPL-3.0-or-later`.
