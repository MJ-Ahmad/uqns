import { t as surahNamesEn } from "../surah.en-DFBLO2Ng.js";
import { t as getSurahName } from "../getSurahName-Dw43Vf_I.js";
import { t as surahNamesAr } from "../surah.ar-DUmVXNEV.js";
import { t as surahNamesAz } from "../surah.az-CfQbNWIj.js";
import { t as surahNamesRu } from "../surah.ru-DCVVq1nL.js";
import { t as surahNamesTr } from "../surah.tr-qOTkbum1.js";
import { t as surahNamesUz } from "../surah.uz-Dc1baoPS.js";
import { t as surahNamesKk } from "../surah.kk-vn5PCKC8.js";
import { t as surahNamesBs } from "../surah.bs-B6naXuj5.js";
import { t as surahNamesFr } from "../surah.fr-CF_VrPer.js";
import { t as surahNamesLt } from "../surah.lt-B3nUEbpT.js";
import { t as surahNamesKy } from "../surah.ky-CVxD_SAA.js";
import { t as surahNamesTg } from "../surah.tg-W7POeW9a.js";
import { t as surahNamesBn } from "../surah.bn-Bh1wErOs.js";
import { t as surahNamesEs } from "../surah.es-D7Zl61Th.js";
import { t as surahNamesId } from "../surah.id-ChGphyD-.js";
import { t as surahNamesIt } from "../surah.it-DOvESP8_.js";
import { t as surahNamesMl } from "../surah.ml-CEQsAkS9.js";
import { t as surahNamesMs } from "../surah.ms-9oaB4NoA.js";
import { t as surahNamesNl } from "../surah.nl-D0c8XUxR.js";
import { t as surahNamesSv } from "../surah.sv-BUMoRJe5.js";
import { t as surahNamesUr } from "../surah.ur-A9sYeYif.js";
import { t as surahNamesZh } from "../surah.zh-9k2roe9y.js";
import { t as languages } from "../types-DRuvgfkM.js";
//#region src/i18n/getSurahNames.ts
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
function getSurahNames(lang) {
	return surahNames[lang];
}
//#endregion
//#region src/i18n/index.ts
/**
* Surah names in every language: `import { surahNamesFr, getSurahName } from "quran-meta/i18n"`.
*
* Importing one table (`surahNamesFr`) bundles only that language. `surahNames` and
* `getSurahNames` pick the language at runtime, so they bundle all of them. English and
* Arabic are also exported from the main entry.
*
* @module
*/
const surahNames = {
	ar: surahNamesAr,
	az: surahNamesAz,
	bn: surahNamesBn,
	bs: surahNamesBs,
	en: surahNamesEn,
	es: surahNamesEs,
	fr: surahNamesFr,
	id: surahNamesId,
	it: surahNamesIt,
	kk: surahNamesKk,
	ky: surahNamesKy,
	lt: surahNamesLt,
	ml: surahNamesMl,
	ms: surahNamesMs,
	nl: surahNamesNl,
	ru: surahNamesRu,
	sv: surahNamesSv,
	tg: surahNamesTg,
	tr: surahNamesTr,
	ur: surahNamesUr,
	uz: surahNamesUz,
	zh: surahNamesZh
};
//#endregion
export { getSurahName, getSurahNames, languages, surahNames, surahNamesAr, surahNamesAz, surahNamesBn, surahNamesBs, surahNamesEn, surahNamesEs, surahNamesFr, surahNamesId, surahNamesIt, surahNamesKk, surahNamesKy, surahNamesLt, surahNamesMl, surahNamesMs, surahNamesNl, surahNamesRu, surahNamesSv, surahNamesTg, surahNamesTr, surahNamesUr, surahNamesUz, surahNamesZh };
