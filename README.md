# PolyMc Reborn documentation

This repository is the source for the official Simplified Chinese and English documentation for [PolyMc Reborn](https://github.com/fadeway37/PolyMc-Reborn). The published site is intended for people setting up their first Fabric server, experienced server administrators, and developers writing compatibility extensions.

- [简体中文文档](https://polymc-reborn-docs.pages.dev/#/zh-cn/)
- [English documentation](https://polymc-reborn-docs.pages.dev/#/en/)
- [Product repository](https://github.com/fadeway37/PolyMc-Reborn)

## Preview locally

Python 3 is the only preview dependency:

```text
python scripts/check_docs.py
python scripts/serve.py
```

Open `http://127.0.0.1:3000`. To start the server, request the key pages, and shut it down automatically, run:

```text
python scripts/serve.py --check
```

The preview exposes only `site/` and listens on loopback by default.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [TERMINOLOGY.md](TERMINOLOGY.md), and [MAINTAINING.md](MAINTAINING.md) before editing. A content change normally updates both languages and both copies of `content-manifest.json` in the same pull request.

Product facts come from the current [PolyMc Reborn source](https://github.com/fadeway37/PolyMc-Reborn). Source code and schemas take priority over older prose. Documentation is licensed under `LGPL-3.0-or-later`.
