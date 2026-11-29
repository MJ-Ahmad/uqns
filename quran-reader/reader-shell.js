/* UQNS page-reader controller: page rendering, cross-structure index, responsive navigation. */
(function () {
  'use strict';
  var Q = window.QuranData;
  var $ = function (id) { return document.getElementById(id); };
  var stage = $('main'), spread = $('spread'), rightPage = $('page-right'), leftPage = $('page-left');
  var slider = $('slider'), pageInput = $('pageno'), pageForm = $('page-form'), where = $('where'), status = $('status');
  var list = $('suras'), filter = $('filter'), tabs = $('index-tabs'), aside = $('index');
  if (!Q || !stage || !rightPage || !slider) { if (status) status.textContent = 'Reader could not initialize: Quran metadata is unavailable.'; return; }

  var LAYOUTS = { '1441H':'Madina-1441H', '1405H':'Madina-1405H', 'IndoPak':'IndoPak-15' };
  var params = new URLSearchParams(location.search);
  var layout = params.get('layout') || '1441H';
  if (!LAYOUTS[layout]) layout = '1441H';
  $('layout').value = layout;
  var manifest = null, totalPages = 604, currentPage = 1, single = false, currentKind = 'surah', allRows = {};
  var S = Q.Sura, DATA_PAGE = Q.Page;
  var STORAGE = 'uqns.reader.page.' + layout;
  var ROOT = new URL('../', location.href);
  var esc = function (value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  function language() { return document.documentElement.lang || 'en'; }
  function surahLabel(n) { return language() === 'ar' ? S[n][4] : S[n][5]; }
  function pageFor(surah, ayah) {
    var target = Number(S[surah][0]) + Number(ayah);
    var lo = 1, hi = totalPages;
    while (lo < hi) {
      var mid = Math.ceil((lo + hi) / 2), row = manifest.pages[mid - 1];
      var start = Number(S[Number(row[0]) + 1][0]) + Number(row[1] || 1);
      if (start <= target) lo = mid; else hi = mid - 1;
    }
    return lo;
  }
  function setPage(value, writeHash) {
    var page = Math.max(1, Math.min(totalPages, parseInt(value, 10) || 1));
    currentPage = page;
    var spreadPages = single ? [page] : (page % 2 ? [page, page + 1] : [page - 1, page]);
    spreadPages = spreadPages.filter(function (n) { return n >= 1 && n <= totalPages; });
    rightPage.setAttribute('page', spreadPages[0]);
    $('folio-right').textContent = arabicDigits(spreadPages[0]);
    var leftSlot = leftPage.parentElement;
    if (spreadPages[1]) { leftPage.setAttribute('page', spreadPages[1]); $('folio-left').textContent = arabicDigits(spreadPages[1]); leftSlot.hidden = false; }
    else leftSlot.hidden = true;
    slider.value = page; pageInput.value = page; pageInput.max = totalPages; slider.max = totalPages;
    $('prev').disabled = page <= 1; $('next').disabled = page >= totalPages;
    var row = manifest.pages[page - 1] || [0, 1], surah = Number(row[0]) + 1;
    where.textContent = surahLabel(surah) + ' · ' + (language() === 'bn' ? 'পৃষ্ঠা ' : language() === 'ar' ? 'صفحة ' : 'Page ') + page;
    $('dock-audio').href = '../mushaf.html#p' + page;
    document.title = surahLabel(surah) + ' · Page ' + page + ' · Quran Reader';
    if (writeHash !== false) history.replaceState(null, '', location.pathname + location.search + '#p' + page);
    try { localStorage.setItem(STORAGE, String(page)); } catch (e) {}
    renderRows(); fit();
  }
  function arabicDigits(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function step(direction) { var next = currentPage + direction; if (next >= 1 && next <= totalPages) setPage(next); }
  function closeIndex() { document.body.classList.remove('index-open'); $('toggle-index').setAttribute('aria-expanded', 'false'); $('dock-index').setAttribute('aria-expanded', 'false'); }
  function toggleIndex(force) { var open = typeof force === 'boolean' ? force : !document.body.classList.contains('index-open'); document.body.classList.toggle('index-open', open); $('toggle-index').setAttribute('aria-expanded', String(open)); $('dock-index').setAttribute('aria-expanded', String(open)); if (open) filter.focus({preventScroll:true}); }
  function makeRows() {
    allRows.surah = S.slice(1, 115).map(function (row, i) { var n = i + 1; return { n:n, label:surahLabel(n), sub:row[4] + ' · ' + row[1] + ' ayahs', page:pageFor(n,1), search:row[4] + ' ' + row[5] + ' ' + row[6] }; });
    allRows.juz = Q.Juz.slice(1,31).map(function (row,i) { var n=i+1; return {n:n,label:'Juz '+n,sub:surahLabel(row[0])+' '+row[0]+':'+row[1],page:pageFor(row[0],row[1])}; });
    allRows.hizb = Array.from({length:60},function(_,i){ var q=Q.HizbQaurter[(i*4)+1]; return {n:i+1,label:'Hizb '+(i+1),sub:surahLabel(q[0])+' '+q[0]+':'+q[1],page:pageFor(q[0],q[1])}; });
    allRows.ruku = Q.Ruku.slice(1).map(function(row,i){return {n:i+1,label:'Ruku '+(i+1),sub:surahLabel(row[0])+' '+row[0]+':'+row[1],page:pageFor(row[0],row[1])};});
    allRows.sajdah = Q.Sajda.slice(1).map(function(row,i){return {n:i+1,label:'Sajdah '+(i+1),sub:surahLabel(row[0])+' '+row[0]+':'+row[1],page:pageFor(row[0],row[1])};});
    allRows.manzil = Q.Manzil.slice(1).map(function(row,i){return {n:i+1,label:'Manzil '+(i+1),sub:surahLabel(row[0])+' '+row[0]+':'+row[1],page:pageFor(row[0],row[1])};});
    allRows.page = Array.from({length:totalPages},function(_,i){var row=manifest.pages[i]||[0,1], s=Number(row[0])+1;return {n:i+1,label:'Page '+(i+1),sub:surahLabel(s)+' · '+s+':'+row[1],page:i+1};});
    allRows.ayah = [];
  }
  function renderRows() {
    if (!allRows[currentKind]) return;
    var query = (filter.value || '').trim().toLocaleLowerCase();
    var rows = allRows[currentKind].filter(function(row){return !query || String(row.n) === query || String(row.label).toLocaleLowerCase().includes(query) || String(row.sub).toLocaleLowerCase().includes(query) || String(row.search || '').toLocaleLowerCase().includes(query);});
    if (currentKind === 'ayah') {
      var ref = /^(\d{1,3})\s*[:.-]\s*(\d{1,3})$/.exec(query);
      if (ref) { var s=Number(ref[1]), a=Number(ref[2]); if (s>=1&&s<=114&&a>=1&&a<=S[s][1]) rows=[{n:a,label:surahLabel(s)+' · '+s+':'+a,sub:'Open exact ayah in text reader',page:pageFor(s,a),ayah:s+':'+a}]; }
      else rows = [];
    }
    list.innerHTML = rows.slice(0,300).map(function(row){return '<button class="index-row'+(row.page===currentPage?' is-current':'')+'" type="button" data-page="'+row.page+'"'+(row.ayah?' data-ayah="'+row.ayah+'"':'')+'><span class="index-number">'+row.n+'</span><span><span class="index-title">'+esc(row.label)+'</span><span class="index-detail">'+esc(row.sub)+'</span></span><span class="index-arrow" aria-hidden="true">›</span></button>';}).join('');
    $('index-count').textContent = currentKind === 'ayah' && !query ? 'Enter a reference such as 2:255' : rows.length + ' ' + currentKind + (rows.length === 1 ? '' : ' entries');
  }
  function fit() {
    single = window.innerWidth < 760 || window.innerWidth < window.innerHeight;
    spread.classList.toggle('single', single);
    spread.style.transform = 'none';
    var width=spread.offsetWidth, height=spread.offsetHeight;
    if (!width || !height) return;
    var scale=Math.min((stage.clientWidth-24)/width,(stage.clientHeight-24)/height);
    spread.style.transform='scale('+Math.max(.18,Math.min(scale,2.4))+')';
  }
  function init() {
    var lib = document.createElement('script');
    lib.src='./dist/quran-madina-html.js'; lib.setAttribute('data-cdn','./'); lib.setAttribute('data-layout',layout); lib.setAttribute('data-font-size','20');
    lib.onload = function(){ loadManifest(); };
    lib.onerror = function(){ status.textContent='Reader library could not load. Check quran-reader/dist files.'; };
    document.head.appendChild(lib);
  }
  function loadManifest() {
    fetch('./assets/db/'+LAYOUTS[layout]+'/manifest.json').then(function(response){if(!response.ok)throw new Error('Manifest HTTP '+response.status);return response.json();}).then(function(data){
      manifest=data; totalPages=Number(data.n_pages)||604; makeRows();
      var hash=location.hash.replace(/^#/,''); var requested=/^p?(\d+)$/.exec(hash);
      var initial=requested?Number(requested[1]):parseInt(params.get('page'),10);
      if(!initial){try{initial=Number(localStorage.getItem(STORAGE));}catch(e){}}
      setPage(initial||1,false); status.textContent='';
    }).catch(function(error){console.error(error);status.textContent='Unable to load the Mushaf page index. Check assets/db/'+LAYOUTS[layout]+'/manifest.json.';});
  }
  $('layout').addEventListener('change',function(){var next=new URL(location.href);next.searchParams.set('layout',this.value);next.searchParams.set('page',String(currentPage));location.href=next.href;});
  $('prev').addEventListener('click',function(){step(-1);}); $('next').addEventListener('click',function(){step(1);});
  $('dock-prev').addEventListener('click',function(){step(-1);}); $('dock-next').addEventListener('click',function(){step(1);});
  $('toggle-index').addEventListener('click',function(){toggleIndex();}); $('dock-index').addEventListener('click',function(){toggleIndex();});
  $('close-index').addEventListener('click',closeIndex); $('index-scrim').addEventListener('click',closeIndex);
  slider.addEventListener('input',function(){pageInput.value=this.value;}); slider.addEventListener('change',function(){setPage(this.value);});
  pageForm.addEventListener('submit',function(e){e.preventDefault();setPage(pageInput.value);});
  filter.addEventListener('input',renderRows);
  tabs.addEventListener('click',function(e){var tab=e.target.closest('[data-kind]');if(!tab)return;currentKind=tab.dataset.kind;tabs.querySelectorAll('[data-kind]').forEach(function(item){item.setAttribute('aria-selected',String(item===tab));});filter.value='';filter.placeholder='Search '+currentKind+' or number';renderRows();});
  list.addEventListener('click',function(e){var item=e.target.closest('[data-page]');if(!item)return;var ayah=item.dataset.ayah;closeIndex();if(ayah){location.href='../reader.html#s'+ayah.replace(':','-');return;}setPage(item.dataset.page);});
  stage.addEventListener('touchstart',function(e){stage.dataset.touchX=e.touches[0].clientX;stage.dataset.touchY=e.touches[0].clientY;},{passive:true});
  stage.addEventListener('touchend',function(e){var x=Number(stage.dataset.touchX);if(!x)return;var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-Number(stage.dataset.touchY);delete stage.dataset.touchX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1);},{passive:true});
  window.addEventListener('resize',fit); window.addEventListener('hashchange',function(){var match=/^#p?(\d+)$/.exec(location.hash);if(match&&Number(match[1])!==currentPage)setPage(match[1],false);});
  document.addEventListener('uqns:lang',function(){if(manifest){makeRows();renderRows();setPage(currentPage,false);}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeIndex();if(e.target.matches('input,select,textarea'))return;if(e.key==='ArrowLeft')step(1);if(e.key==='ArrowRight')step(-1);});
  window.addEventListener('load',fit); init();
})();
