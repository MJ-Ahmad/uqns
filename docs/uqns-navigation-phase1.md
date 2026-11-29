# UQNS Phase 1 Navigation Manifest

## Purpose

This document describes the canonical navigation mapping used by UQNS.

## Canonical entities

- Surah: 1–114
- Ayah: `surah:ayah`
- Juz: 1–30
- Hizb: 1–60
- Rub al-Hizb: 1–240
- Ruku: source metadata entries
- Sajdah: source metadata entries
- Manzil: 1–7
- Page: 1–604

## Canonical URLs

```text
reader.html#s{surah}
reader.html#s{surah}-{ayah}
reader.html#j{juz}
reader.html#h{hizb}
reader.html#p{page}
mushaf.html?page={page}
quran-reader/#/ ?page={page}
```

## Compatibility rules

1. Existing hashes remain valid.
2. Existing Reader and Mushaf pages remain operational.
3. Page-based navigation continues to use the 604-page Madinah Mushaf model.
4. Resolution is derived from `data/quran-metadata/quran-data.js` and Mushaf manifests.
5. The manifest must not duplicate the Qur'anic text.

## Implementation files

- `data/navigation-manifest.json`
- `assets/js/navigation-resolver.js`
- `tools/build_navigation_manifest.py`
