import { i as languages, n as SurahNames, r as SurahNamesI18n, t as Lang } from "../types-BQYy3HA6.js";
import { n as surahNamesAr, r as surahNamesEn, t as getSurahName } from "../getSurahName-BC_YuwOF.js";
//#region src/i18n/surah.az.d.ts
export declare const surahNamesAz: SurahNames;
//#endregion
//#region src/i18n/surah.ru.d.ts
export declare const surahNamesRu: SurahNames;
//#endregion
//#region src/i18n/surah.tr.d.ts
export declare const surahNamesTr: SurahNames;
//#endregion
//#region src/i18n/surah.uz.d.ts
export declare const surahNamesUz: SurahNames;
//#endregion
//#region src/i18n/surah.kk.d.ts
export declare const surahNamesKk: SurahNames;
//#endregion
//#region src/i18n/surah.bs.d.ts
export declare const surahNamesBs: SurahNames;
//#endregion
//#region src/i18n/surah.fr.d.ts
export declare const surahNamesFr: SurahNames;
//#endregion
//#region src/i18n/surah.lt.d.ts
export declare const surahNamesLt: SurahNames;
//#endregion
//#region src/i18n/surah.ky.d.ts
export declare const surahNamesKy: SurahNames;
//#endregion
//#region src/i18n/surah.tg.d.ts
export declare const surahNamesTg: SurahNames;
//#endregion
//#region src/i18n/surah.bn.d.ts
export declare const surahNamesBn: SurahNames;
//#endregion
//#region src/i18n/surah.es.d.ts
export declare const surahNamesEs: SurahNames;
//#endregion
//#region src/i18n/surah.id.d.ts
export declare const surahNamesId: SurahNames;
//#endregion
//#region src/i18n/surah.it.d.ts
export declare const surahNamesIt: SurahNames;
//#endregion
//#region src/i18n/surah.ml.d.ts
/**
 * Surah names in Malayalam: [Latin transliteration, name in Malayalam script].
 */
export declare const surahNamesMl: SurahNames;
//#endregion
//#region src/i18n/surah.ms.d.ts
export declare const surahNamesMs: SurahNames;
//#endregion
//#region src/i18n/surah.nl.d.ts
export declare const surahNamesNl: SurahNames;
//#endregion
//#region src/i18n/surah.sv.d.ts
export declare const surahNamesSv: SurahNames;
//#endregion
//#region src/i18n/surah.ur.d.ts
export declare const surahNamesUr: SurahNames;
//#endregion
//#region src/i18n/surah.zh.d.ts
export declare const surahNamesZh: SurahNames;
//#endregion
//#region src/i18n/getSurahNames.d.ts
/**
 * Retrieves the list of Surah names in the specified language.
 *
 * This bundles every language. To ship only one, import its table (`surahNamesFr`) or
 * load it with `getSurahNamesAsync` from `quran-meta/i18n/async`.
 *
 * @param lang - The language code for which to retrieve the Surah names
 * @returns An array indexed by surah number of `[name, translation]` pairs
 *
 * @example
 * ```typescript
 * const arabicNames = getSurahNames("ar")
 * const englishNames = getSurahNames("en")
 * englishNames[2] // ["Al-Baqara", "The Cow"]
 * ```
 *
 * @category Surah Names
 */
export declare function getSurahNames(lang: Lang): SurahNames;
//#endregion
//#region src/i18n/index.d.ts
export declare const surahNames: SurahNamesI18n;
//#endregion
export { type Lang, type SurahNames, type SurahNamesI18n, getSurahName, languages, surahNamesAr, surahNamesEn };