/* UQNS Navigation Resolver
 * Lightweight shared resolver for Surah, Juz, Hizb, Page and Ayah routes.
 * It reads QuranData and keeps existing reader hashes backward compatible.
 */
(function (global) {
  'use strict';

  var MAX = {
    surah: 114,
    juz: 30,
    hizb: 60,
    rub: 240,
    manzil: 7,
    page: 604
  };

  function integer(value, minimum, maximum) {
    var number = Number.parseInt(value, 10);
    return Number.isInteger(number) && number >= minimum && number <= maximum ? number : null;
  }

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value));
  }

  function entity(value) {
    var aliases = {
      s: 'surah', surah: 'surah', sura: 'surah',
      j: 'juz', juz: 'juz',
      h: 'hizb', hizb: 'hizb',
      p: 'page', page: 'page'
    };
    return aliases[String(value || '').toLowerCase()] || null;
  }

  function surahCount(surah) {
    var metadata = global.QuranData && global.QuranData.Sura;
    return metadata && metadata[surah] ? Number(metadata[surah][1]) : null;
  }

  function resolve(entityName, unit, ayah) {
    entityName = entity(entityName);
    if (!entityName) return null;

    var number = integer(unit, 1, MAX[entityName]);
    if (!number) return null;

    var result = { entity: entityName, unit: number };

    if (entityName === 'surah') {
      var count = surahCount(number);
      if (!count) return null;

      if (ayah !== undefined && ayah !== null && ayah !== '') {
        var verse = integer(ayah, 1, count);
        if (!verse) return null;
        result.ayah = verse;
      }
    }

    return result;
  }

  function parseHash(hash) {
    var match = /^#([sjhp])(\d{1,3})(?:-(\d{1,3}))?$/.exec(String(hash || ''));
    if (!match) return null;

    var map = { s: 'surah', j: 'juz', h: 'hizb', p: 'page' };
    return resolve(map[match[1]], match[2], match[3] || null);
  }

  function readerUrl(entityName, unit, ayah) {
    var resolved = resolve(entityName, unit, ayah);
    if (!resolved) return null;

    var mode = { surah: 's', juz: 'j', hizb: 'h', page: 'p' }[resolved.entity];
    var hash = '#' + mode + resolved.unit;
    if (resolved.ayah) hash += '-' + resolved.ayah;
    return 'reader.html' + hash;
  }

  function mushafUrl(page) {
    var number = integer(page, 1, 604);
    return number ? 'mushaf.html?page=' + number : null;
  }

  function pageSpreads(page) {
    var number = integer(page, 1, 604);
    if (!number) return null;

    if (global.innerWidth && global.innerWidth < global.innerHeight) return [number];
    return number % 2 ? [number, clamp(number + 1, 1, 604)] : [clamp(number - 1, 1, 604), number];
  }

  global.UQNS_NAVIGATION = {
    resolve: resolve,
    parseHash: parseHash,
    readerUrl: readerUrl,
    mushafUrl: mushafUrl,
    pageSpreads: pageSpreads,
    surahCount: surahCount
  };
})(window);
