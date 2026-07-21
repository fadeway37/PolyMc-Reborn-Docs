# Documentation site dependencies

Dependencies were selected from official release and npm registry metadata on 2026-07-21. Docsify v5 had not reached a stable release; `5.0.0-rc.4` was the newest official v5 release candidate and v4 was declared unsupported by the project.

## Package archives

| Package | Exact version | Archive SHA-256 | npm integrity |
|---|---:|---|---|
| `docsify` | `5.0.0-rc.4` | `b6973d7d859869773c282ff54a1bcd7156a1d6849d2746fee93b049e791b52b9` | `sha512-x8QyRzlKCyjwT/LttO4M65RUzLtgUgmeMYYbmbxvmXluKX1xa4kGd/48+p8/lak8apWuYxX3X0/5sLqmM9zyNQ==` |
| `docsify-copy-code` | `3.0.2` | `986def4e37e29273e9a33f7e98c6f8aa38dfb1d0922550557355823777225444` | `sha512-OQEtQjcGiJLJrPsQr9IE5wqAwMx8R4wTt8ZIshRRewltJbJEEFHZHzD/7CvHDGYmz0vndbRTpQ5ri4ISQAuJRw==` |
| `prismjs` | `1.30.0` | `ac16a9106a28c53b6a6313993c816a3a02525fdffd7614fc1703df915a9fc11` | `sha512-DEvV2ZF2r2/63V+tK8hQvrR2ZGn10srHbXviTlcv7Kpzw8jWiNTqbVgjO3IY8RxrrOUF8VPMQQFysYYYv0YZxw==` |

## Vendored files

The following file hashes are generated after extraction and are the deployment inputs. Run `Get-FileHash -Algorithm SHA256` or an equivalent SHA-256 tool to recheck them after a dependency update.

<!-- VENDOR_HASHES_START -->
| File | SHA-256 |
|---|---|
| `site/assets/vendor/docsify-5.0.0-rc.4/core.min.css` | `65f652d824d551c80dd20d03d714e20bb53191b9cf39c3e14ea886a1ba384135` |
| `site/assets/vendor/docsify-5.0.0-rc.4/docsify.min.js` | `5379e12fad078e44ae3c228f689900d0a990e44207d84d49ead9f97d73cea6ac` |
| `site/assets/vendor/docsify-5.0.0-rc.4/LICENSE` | `65a671d4b5bda281aac624bc6901d8a8c494c15dc3e329760e8652aa0d76519a` |
| `site/assets/vendor/docsify-5.0.0-rc.4/search.min.js` | `c162134b6677336032690d2829687d56b19ced7a8e75d732b02b8bfbb4210b24` |
| `site/assets/vendor/docsify-copy-code-3.0.2/docsify-copy-code.min.js` | `326d2f90cc4c8006ffad64809b1dc01cc442e055db4fda91a53d50a90b5abb77` |
| `site/assets/vendor/docsify-copy-code-3.0.2/LICENSE` | `e77510f86ef5ddb3ee7df49cacf37476b9942e3078ab1f8c4385808b2a1a1b41` |
| `site/assets/vendor/prismjs-1.30.0/LICENSE` | `2b947f0901a7ffcf08a89957da9783c0e9c6e72cb6ce8e959f501ab5409e4d2b` |
| `site/assets/vendor/prismjs-1.30.0/prism-bash.min.js` | `6260814110e5182f2956e3bd257429548d9dbf2a9b66a63719b26cf9fac966a7` |
| `site/assets/vendor/prismjs-1.30.0/prism-java.min.js` | `4c2dc81dfc9efa51e38a7573938065288c63c64850f01a32f8a7b20a3e24c5a7` |
| `site/assets/vendor/prismjs-1.30.0/prism-json.min.js` | `956d86baa5ae7ec4106758f354ac2d140bdcd7fc103dece02f73ed12b8d663e4` |
| `site/assets/vendor/prismjs-1.30.0/prism-powershell.min.js` | `1ed401e08fc42847849774f9c9e171545ead0e0495958ea050aa9188db6c9849` |
| `site/assets/vendor/prismjs-1.30.0/prism-properties.min.js` | `3272abb494806e743c8be4ee9220362c9c06a7282320198ca0bbd365cd8be147` |
<!-- VENDOR_HASHES_END -->

The site uses Docsify core, Docsify Search, docsify-copy-code, the Docsify core theme, and Prism language components for Java, JSON, Bash, PowerShell, and Properties. It does not use analytics, comments, ads, tracking, remote fonts, or a floating runtime CDN.
