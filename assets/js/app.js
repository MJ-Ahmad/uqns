/*
 * UQNS — language toggle (EN | BN | AR), RTL handling, dark/light theme, splash,
 * and working search entry points. Copy lives in assets/js/i18n.js.
 */
(function () {
  var SUPPORTED_LANGS = ['en', 'bn', 'ar'];
  var THEMES = ['dark', 'light'];
  var LANG_KEY = 'uqns.lang';
  var THEME_KEY = 'uqns.theme';
  var dict = window.UQNS_I18N;
  var currentLang = 'en';
  var currentTheme = 'dark';

  function store(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function t(key, lang) {
    var d = dict[lang] || dict.en;
    return d[key] !== undefined ? d[key] : (dict.en[key] || '');
  }
  function systemTheme() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'; }
  function updateThemeButton() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var label = t(currentTheme === 'dark' ? 'theme.toLight' : 'theme.toDark', currentLang);
    btn.setAttribute('aria-label', label); btn.setAttribute('title', label);
  }
  function applyTheme(theme) {
    if (THEMES.indexOf(theme) === -1) theme = 'dark';
    currentTheme = theme; document.documentElement.setAttribute('data-theme', theme); updateThemeButton();
  }
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', function () { var next = currentTheme === 'dark' ? 'light' : 'dark'; applyTheme(next); save(THEME_KEY, next); });
  function apply(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    var root = document.documentElement; root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var text = t(el.getAttribute('data-i18n'), lang); el.textContent = text; el.hidden = text === ''; });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) { el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) { var parts = pair.split(':'); if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim(), lang)); }); });
    document.querySelectorAll('[data-i18n-list]').forEach(function (el) { var items = t(el.getAttribute('data-i18n-list'), lang).split(/[,،]\s*/); el.innerHTML = ''; items.forEach(function (item) { if (!item) return; var b = document.createElement('button'); b.type = 'button'; b.textContent = item; el.appendChild(b); }); });
    var titleKey = document.body.getAttribute('data-title-key') || 'meta.title';
    var descKey = document.body.getAttribute('data-desc-key') || 'meta.description';
    document.title = t(titleKey, lang);
    var meta = document.querySelector('meta[name="description"]'); if (meta) meta.setAttribute('content', t(descKey, lang));
    document.querySelectorAll('[data-lang]').forEach(function (btn) { var active = btn.getAttribute('data-lang') === lang; btn.setAttribute('aria-pressed', active ? 'true' : 'false'); btn.classList.toggle('active', active); });
    updateThemeButton(); save(LANG_KEY, lang);
    document.dispatchEvent(new CustomEvent('uqns:lang', { detail: { lang: lang } }));
  }
  document.querySelectorAll('[data-lang]').forEach(function (btn) { btn.addEventListener('click', function () { apply(btn.getAttribute('data-lang')); }); });
  var splash = document.getElementById('splash');
  function hideSplash() { if (!splash || splash.classList.contains('hide')) return; splash.classList.add('hide'); splash.setAttribute('aria-hidden', 'true'); }
  var skip = document.getElementById('splashSkip'); if (skip) skip.addEventListener('click', hideSplash); if (splash) splash.addEventListener('click', hideSplash); setTimeout(hideSplash, 3000);
  applyTheme(THEMES.indexOf(store(THEME_KEY)) !== -1 ? store(THEME_KEY) : systemTheme());
  var initial = store(LANG_KEY); if (!initial || SUPPORTED_LANGS.indexOf(initial) === -1) { var navLang = (navigator.language || 'en').slice(0, 2).toLowerCase(); initial = SUPPORTED_LANGS.indexOf(navLang) !== -1 ? navLang : 'en'; }
  apply(initial);
  // The shared shell is loaded only on pages already using the site's app bootstrap.
  var appScript = document.currentScript;
  if (appScript) { var nav = document.createElement('script'); nav.src = new URL('universal-nav.js', appScript.src).href; nav.defer = true; document.head.appendChild(nav); }
})();
