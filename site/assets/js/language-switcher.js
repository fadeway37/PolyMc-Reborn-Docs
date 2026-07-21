/* Same-page bilingual routing backed by the deployed content manifest. */
(function () {
  'use strict';

  let manifestPromise;

  function manifest() {
    if (!manifestPromise) {
      manifestPromise = fetch('/content-manifest.json', { cache: 'no-cache' }).then((response) => {
        if (!response.ok) throw new Error(`Manifest request failed: ${response.status}`);
        return response.json();
      });
    }
    return manifestPromise;
  }

  function normalizedRoute() {
    const raw = window.location.hash.replace(/^#\//, '');
    const route = raw.split('?id=')[0].replace(/\.md$/, '').replace(/\/$/, '');
    return route.endsWith('/README') ? route.slice(0, -7).replace(/\/$/, '') : route;
  }

  function routeFor(path) {
    return path.replace(/\.md$/, '').replace(/\/README$/, '/');
  }

  async function switchLanguage(targetLanguage) {
    const data = await manifest();
    const current = normalizedRoute();
    const page = data.pages.find((entry) => {
      const zh = routeFor(entry.zh_cn_path).replace(/\/$/, '');
      const en = routeFor(entry.en_path).replace(/\/$/, '');
      return current === zh || current === en;
    });
    if (!page) throw new Error(`No manifest page matches ${current}`);
    const target = targetLanguage === 'zh-cn' ? page.zh_cn_path : page.en_path;
    const anchor = window.location.hash.includes('?id=') ? `?id=${window.location.hash.split('?id=')[1]}` : '';
    window.localStorage.setItem(window.PMRDocs.STORAGE_KEY, targetLanguage);
    window.location.hash = `#/${routeFor(target)}${anchor}`;
    window.location.reload();
  }

  window.PMRLanguageSwitcher = function (hook) {
    hook.doneEach(function () {
      const language = window.PMRDocs.activeLanguage();
      document.documentElement.lang = language === 'zh-cn' ? 'zh-CN' : 'en';
      const heading = document.querySelector('.markdown-section h1');
      document.title = `${heading ? heading.textContent.trim() : 'PolyMc Reborn Docs'} · PolyMc Reborn Docs`;
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        description.content = language === 'zh-cn'
          ? 'PolyMc Reborn 的安装、管理、疑难解答与扩展开发双语文档。'
          : 'Installation, administration, troubleshooting, and extension-development documentation for PolyMc Reborn.';
      }
    });

    hook.ready(function () {
      document.addEventListener('click', function (event) {
        const link = event.target.closest('a');
        if (!link) return;
        const label = link.textContent.trim();
        const target = label === '简体中文' ? 'zh-cn' : label === 'English' ? 'en' : null;
        if (!target || target === window.PMRDocs.activeLanguage()) return;
        event.preventDefault();
        switchLanguage(target).catch((error) => {
          console.error(error);
          window.location.hash = `#/${target}/`;
          window.location.reload();
        });
      });
    });
  };
}());
