/* UQNS Universal Quran Index: links use existing reader hash routes. */
(function () {
  'use strict';
  var data = window.QuranData;
  var results = document.getElementById('indexResults');
  var tabs = document.getElementById('indexTabs');
  var form = document.getElementById('indexSearch');
  var input = document.getElementById('indexQuery');
  var status = document.getElementById('indexStatus');
  if (!data || !results || !tabs || !form) return;

  var names = data.Sura;
  var kinds = {
    surah: { title: 'Surah', rows: names.slice(1, 115).map(function (row, index) { return { n:index+1, label:row[5] || row[4], detail:row[4] + ' · ' + row[1] + ' ayahs', href:'reader.html#s' + (index+1) }; }) },
    juz: { title:'Juz', rows:data.Juz.slice(1,31).map(function (row,index) { return { n:index+1, label:'Juz ' + (index+1), detail:row[0] + ':' + row[1], href:'reader.html#j' + (index+1) }; }) },
    hizb: { title:'Hizb', rows:Array.from({length:60},function(_,index){ var row=data.HizbQaurter[(index*4)+1]; return {n:index+1,label:'Hizb '+(index+1),detail:row[0]+':'+row[1],href:'reader.html#h'+(index+1)}; }) },
    ruku: { title:'Ruku', rows:data.Ruku.slice(1).map(function(row,index){return {n:index+1,label:'Ruku '+(index+1),detail:row[0]+':'+row[1],href:'reader.html#s'+row[0]+'-'+row[1]};}) },
    manzil: { title:'Manzil', rows:data.Manzil.slice(1).map(function(row,index){return {n:index+1,label:'Manzil '+(index+1),detail:row[0]+':'+row[1],href:'reader.html#s'+row[0]+'-'+row[1]};}) },
    sajdah: { title:'Sajdah', rows:data.Sajda.slice(1).map(function(row,index){return {n:index+1,label:'Sajdah '+(index+1),detail:row[0]+':'+row[1],href:'reader.html#s'+row[0]+'-'+row[1]};}) },
    page: { title:'Page', rows:Array.from({length:604},function(_,index){return {n:index+1,label:'Page '+(index+1),detail:'Madinah Mushaf page',href:'reader.html#p'+(index+1)};}) }
  };
  var current = 'surah';
  function esc(value){return String(value).replace(/[&<>"']/g,function(char){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char];});}
  function render(){
    var query=(input.value||'').trim().toLocaleLowerCase();
    var rows=kinds[current].rows.filter(function(row){return !query || (String(row.n)===query || row.label.toLocaleLowerCase().indexOf(query)!==-1 || row.detail.toLocaleLowerCase().indexOf(query)!==-1);});
    results.innerHTML=rows.slice(0,240).map(function(row){return '<a class="uq-index-card" href="'+esc(row.href)+'"><span class="uq-index-num">'+row.n+'</span><span><strong>'+esc(row.label)+'</strong><small>'+esc(row.detail)+'</small></span></a>';}).join('');
    status.textContent=rows.length>240 ? 'Showing first 240 of '+rows.length+' matches. Refine your search.' : rows.length ? rows.length+' '+kinds[current].title+' entries' : 'No matches found.';
  }
  tabs.addEventListener('click',function(event){var button=event.target.closest('button[data-kind]');if(!button)return;current=button.dataset.kind;tabs.querySelectorAll('button').forEach(function(item){item.setAttribute('aria-pressed',String(item===button));});render();});
  form.addEventListener('submit',function(event){event.preventDefault();render();});
  input.addEventListener('input',render);
  document.addEventListener('uqns:lang',function(event){var language=event.detail&&event.detail.lang||'en';document.documentElement.lang=language;render();});
  render();
})();
