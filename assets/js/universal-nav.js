/* UQNS shared navigation shell. Loaded by app.js on the public UQNS pages. */
(function () {
  'use strict';
  if (window.UQNS_NAV_SHELL_READY) return;
  window.UQNS_NAV_SHELL_READY = true;

  var script = document.currentScript;
  var root = new URL('../../', script.src);
  var path = location.pathname;
  var readerPath = new URL('reader.html', root).pathname;
  var mushafPath = new URL('mushaf.html', root).pathname;
  var indexPath = new URL('universal-index.html', root).pathname;
  var onHome = path === root.pathname || path === root.pathname + 'index.html';
  var lang = function () {
    var value = document.documentElement.lang;
    if (!/^(en|bn|ar)$/.test(value || '')) {
      try { value = localStorage.getItem('uqns.lang'); } catch (e) { value = 'en'; }
    }
    return /^(en|bn|ar)$/.test(value || '') ? value : 'en';
  };
  var copy = {
    en: { home:'Home', read:'Read', index:'Quran Index', search:'Search', menu:'More', menuTitle:'Explore UQNS', close:'Close', mushaf:'Mushaf pages', audio:'Recitation & audio', study:'Study & research', surah:'Surah', juz:'Juz', hizb:'Hizb', ruku:'Ruku', page:'Page', ayah:'Ayah', searchLink:'Search Quran' },
    bn: { home:'হোম', read:'পড়ুন', index:'কোরআন সূচি', search:'অনুসন্ধান', menu:'আরও', menuTitle:'UQNS অন্বেষণ', close:'বন্ধ', mushaf:'মুসহাফ পৃষ্ঠা', audio:'তিলাওয়াত ও অডিও', study:'অধ্যয়ন ও গবেষণা', surah:'সূরা', juz:'পারা', hizb:'হিজব', ruku:'রুকু', page:'পৃষ্ঠা', ayah:'আয়াত', searchLink:'কোরআন অনুসন্ধান' },
    ar: { home:'الرئيسية', read:'اقرأ', index:'فهرس القرآن', search:'بحث', menu:'المزيد', menuTitle:'استكشف UQNS', close:'إغلاق', mushaf:'صفحات المصحف', audio:'التلاوة والصوت', study:'الدراسة والبحث', surah:'السورة', juz:'الجزء', hizb:'الحزب', ruku:'الركوع', page:'الصفحة', ayah:'الآية', searchLink:'ابحث في القرآن' }
  };
  var icons = {
    home:'<path d="m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6"/>',
    read:'<path d="M4 5c3-1 6 0 8 2v13c-2-2-5-3-8-2zM20 5c-3-1-6 0-8 2v13c2-2 5-3 8-2z"/>',
    index:'<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'
  };
  var css = document.createElement('style');
  css.textContent = '.uqns-dock,.uqns-shade,.uqns-sheet{display:none} @media(max-width:900px){html body{padding-bottom:calc(68px + env(safe-area-inset-bottom,0px))!important}.uqns-dock{position:fixed;z-index:1000;inset:auto 0 0;display:flex;justify-content:space-around;align-items:stretch;min-height:calc(62px + env(safe-area-inset-bottom,0px));padding:5px 5px env(safe-area-inset-bottom,0px);background:var(--surface,#171717);border-top:1px solid var(--line,rgba(255,255,255,.12));box-shadow:0 -8px 26px rgba(0,0,0,.18)}.uqns-dock a,.uqns-dock button{flex:1;max-width:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:0;background:transparent;color:inherit;text-decoration:none;font:inherit;font-size:11px;cursor:pointer}.uqns-dock svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.uqns-dock [aria-current=page]{color:var(--accent,#d9b45a);font-weight:700}.uqns-dock a:focus-visible,.uqns-dock button:focus-visible,.uqns-sheet a:focus-visible{outline:2px solid var(--accent,#d9b45a);outline-offset:2px;border-radius:8px}.uqns-shade{display:block;position:fixed;z-index:1001;inset:0;background:rgba(0,0,0,.55);opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}.uqns-sheet{display:block;position:fixed;z-index:1002;inset:auto 0 calc(62px + env(safe-area-inset-bottom,0px));max-height:72vh;overflow:auto;padding:16px;background:var(--surface,#171717);border:1px solid var(--line,rgba(255,255,255,.12));border-radius:18px 18px 0 0;transform:translateY(12px);opacity:0;visibility:hidden;transition:transform .2s,opacity .2s,visibility .2s}.uqns-open .uqns-shade{opacity:1;visibility:visible}.uqns-open .uqns-sheet{transform:none;opacity:1;visibility:visible}.uqns-sheet-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}.uqns-sheet h2{font-size:1.1rem;margin:0}.uqns-sheet button{border:1px solid var(--line,rgba(255,255,255,.2));border-radius:9px;padding:8px 12px;background:transparent;color:inherit}.uqns-sheet-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.uqns-sheet-grid a{min-height:48px;display:flex;align-items:center;padding:10px 12px;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:10px;color:inherit;text-decoration:none}.uqns-sheet-grid a:before{content:"";width:7px;height:7px;margin-inline-end:10px;border-radius:50%;background:var(--accent,#d9b45a)}body.uqns-open{overflow:hidden}}@media(prefers-reduced-motion:reduce){.uqns-shade,.uqns-sheet{transition:none!important}}';
  document.head.appendChild(css);

  var labels = copy[lang()];
  var dock = document.createElement('nav');
  dock.className = 'uqns-dock';
  dock.setAttribute('aria-label', 'UQNS');
  var items = [
    ['home', new URL('./', root).href, labels.home],
    ['read', new URL('quran-reader/', root).href, labels.read],
    ['index', new URL('universal-index.html', root).href, labels.index],
    ['search', new URL('index.html#search', root).href, labels.search]
  ];
  function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[name] + '</svg>'; }
  dock.innerHTML = items.map(function (item) {
    var active = (item[0] === 'home' && onHome) || (item[0] === 'read' && (path === readerPath || path.indexOf(root.pathname + 'quran-reader/') === 0)) || (item[0] === 'index' && path === indexPath);
    return '<a href="' + item[1] + '"' + (active ? ' aria-current="page"' : '') + '>' + svg(item[0]) + '<span>' + item[2] + '</span></a>';
  }).join('') + '<button type="button" class="uqns-menu-toggle" aria-expanded="false" aria-controls="uqns-sheet">' + svg('menu') + '<span>' + labels.menu + '</span></button>';

  var overlay = document.createElement('div');
  overlay.className = 'uqns-overlay';
  overlay.innerHTML = '<div class="uqns-shade" data-uqns-close></div><section class="uqns-sheet" id="uqns-sheet" role="dialog" aria-modal="true" aria-labelledby="uqns-menu-title"><div class="uqns-sheet-head"><h2 id="uqns-menu-title"></h2><button type="button" data-uqns-close></button></div><div class="uqns-sheet-grid"></div></section>';
  var menuLinks = [
    ['index.html', labels.home], ['quran-reader/', labels.read], ['universal-index.html', labels.index],
    ['reader.html#s1', labels.surah], ['reader.html#j1', labels.juz], ['reader.html#h1', labels.hizb],
    ['reader.html#p1', labels.page], ['mushaf.html', labels.mushaf], ['index.html#search', labels.searchLink],
    ['mushaf.html', labels.audio], ['index.html#research', labels.study]
  ];
  overlay.querySelector('h2').textContent = labels.menuTitle;
  overlay.querySelector('[data-uqns-close]:not(.uqns-shade)').textContent = labels.close;
  overlay.querySelector('.uqns-sheet-grid').innerHTML = menuLinks.map(function (link) {
    return '<a href="' + new URL(link[0], root).href + '">' + link[1] + '</a>';
  }).join('');
  document.body.appendChild(overlay);
  document.body.appendChild(dock);

  var toggle = dock.querySelector('.uqns-menu-toggle');
  function closeMenu(returnFocus) {
    document.body.classList.remove('uqns-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', function () {
    var open = !document.body.classList.contains('uqns-open');
    document.body.classList.toggle('uqns-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) overlay.querySelector('.uqns-sheet-grid a').focus();
  });
  overlay.querySelectorAll('[data-uqns-close]').forEach(function (element) {
    element.addEventListener('click', function () { closeMenu(true); });
  });
  overlay.querySelector('.uqns-sheet-grid').addEventListener('click', function () { closeMenu(false); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.body.classList.contains('uqns-open')) closeMenu(true);
  });
  document.addEventListener('uqns:lang', function (event) {
    var next = copy[event.detail && event.detail.lang] || copy.en;
    // Rebuild labels while preserving the original navigation behavior.
    dock.querySelectorAll('a span').forEach(function (el, index) { el.textContent = [next.home, next.read, next.index, next.search][index]; });
    dock.querySelector('.uqns-menu-toggle span').textContent = next.menu;
    overlay.querySelector('h2').textContent = next.menuTitle;
    overlay.querySelector('[data-uqns-close]:not(.uqns-shade)').textContent = next.close;
    var grid = overlay.querySelector('.uqns-sheet-grid');
    grid.querySelectorAll('a').forEach(function (el, index) { el.textContent = menuLinks[index][1]; });
  });
})();
