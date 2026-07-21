/* PolyMc Reborn Docs site bootstrap; no analytics or remote state. */
(function () {
  'use strict';

  const STORAGE_KEY = 'pmr-docs-language';
  const routeMatch = window.location.hash.match(/^#\/(zh-cn|en)(?:\/|$)/);

  function browserLanguage() {
    const value = (navigator.language || '').toLowerCase();
    return value === 'zh' || value.startsWith('zh-cn') || value.startsWith('zh-sg') ? 'zh-cn' : 'en';
  }

  function preferredLanguage() {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'zh-cn' || stored === 'en' ? stored : browserLanguage();
  }

  if (!routeMatch) {
    window.location.replace(`${window.location.pathname}${window.location.search}#/${preferredLanguage()}/`);
  }

  function activeLanguage() {
    const match = window.location.hash.match(/^#\/(zh-cn|en)(?:\/|$)/);
    return match ? match[1] : preferredLanguage();
  }

  function docsifyConfig() {
    const language = activeLanguage();
    const searchCopy = language === 'zh-cn'
      ? { placeholder: '搜索文档', noData: '没有找到相关内容' }
      : { placeholder: 'Search documentation', noData: 'No results found' };
    return {
      name: 'PolyMc Reborn Docs',
      repo: 'https://github.com/fadeway37/PolyMc-Reborn-Docs',
      routerMode: 'hash',
      loadSidebar: true,
      loadNavbar: true,
      coverpage: true,
      auto2top: true,
      relativePath: true,
      maxLevel: 3,
      subMaxLevel: 2,
      notFoundPage: '/_404.md',
      alias: {
        '/zh-cn/.*/_sidebar.md': '/zh-cn/_sidebar.md',
        '/zh-cn/.*/_navbar.md': '/zh-cn/_navbar.md',
        '/zh-cn/.*/_coverpage.md': '/zh-cn/_coverpage.md',
        '/en/.*/_sidebar.md': '/en/_sidebar.md',
        '/en/.*/_navbar.md': '/en/_navbar.md',
        '/en/.*/_coverpage.md': '/en/_coverpage.md'
      },
      search: {
        paths: 'auto',
        pathNamespaces: ['/zh-cn', '/en'],
        namespace: 'pmr-docs-v2',
        placeholder: searchCopy.placeholder,
        noData: searchCopy.noData,
        depth: 3,
        hideOtherSidebarContent: true
      },
      copyCode: {
        buttonText: language === 'zh-cn' ? '复制' : 'Copy',
        errorText: language === 'zh-cn' ? '复制失败' : 'Error',
        successText: language === 'zh-cn' ? '已复制' : 'Copied'
      },
      plugins: [window.PMRLanguageSwitcher]
    };
  }

  window.PMRDocs = { STORAGE_KEY, activeLanguage, docsifyConfig };
}());
