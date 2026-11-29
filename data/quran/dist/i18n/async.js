import { t as languages } from "../types-DRuvgfkM.js";
//#region src/i18n/async.ts
/**
* Loads the Surah names for one language on demand, so only that language ends up in
* your bundle (bundlers split each language into its own chunk).
*
* @param lang - The language code, unknown codes fall back to English
* @returns The Surah names in that language, see {@link SurahNames}
*
* @example
* ```typescript
* const names = await getSurahNamesAsync("fr")
* names[1] // ["Al Fâtiha", "L'ouverture"]
* ```
*
* @category Surah Names
*/
async function getSurahNamesAsync(lang) {
	switch (lang) {
		case "ar": return (await import("../surah.ar-DUmVXNEV.js").then((n) => n.n)).surahNamesAr;
		case "ru": return (await import("../surah.ru-DCVVq1nL.js").then((n) => n.n)).surahNamesRu;
		case "uz": return (await import("../surah.uz-Dc1baoPS.js").then((n) => n.n)).surahNamesUz;
		case "tr": return (await import("../surah.tr-qOTkbum1.js").then((n) => n.n)).surahNamesTr;
		case "az": return (await import("../surah.az-CfQbNWIj.js").then((n) => n.n)).surahNamesAz;
		case "kk": return (await import("../surah.kk-vn5PCKC8.js").then((n) => n.n)).surahNamesKk;
		case "fr": return (await import("../surah.fr-CF_VrPer.js").then((n) => n.n)).surahNamesFr;
		case "lt": return (await import("../surah.lt-B3nUEbpT.js").then((n) => n.n)).surahNamesLt;
		case "tg": return (await import("../surah.tg-W7POeW9a.js").then((n) => n.n)).surahNamesTg;
		case "ky": return (await import("../surah.ky-CVxD_SAA.js").then((n) => n.n)).surahNamesKy;
		case "bs": return (await import("../surah.bs-B6naXuj5.js").then((n) => n.n)).surahNamesBs;
		case "bn": return (await import("../surah.bn-Bh1wErOs.js").then((n) => n.n)).surahNamesBn;
		case "es": return (await import("../surah.es-D7Zl61Th.js").then((n) => n.n)).surahNamesEs;
		case "id": return (await import("../surah.id-ChGphyD-.js").then((n) => n.n)).surahNamesId;
		case "it": return (await import("../surah.it-DOvESP8_.js").then((n) => n.n)).surahNamesIt;
		case "ml": return (await import("../surah.ml-CEQsAkS9.js").then((n) => n.n)).surahNamesMl;
		case "ms": return (await import("../surah.ms-9oaB4NoA.js").then((n) => n.n)).surahNamesMs;
		case "nl": return (await import("../surah.nl-D0c8XUxR.js").then((n) => n.n)).surahNamesNl;
		case "sv": return (await import("../surah.sv-BUMoRJe5.js").then((n) => n.n)).surahNamesSv;
		case "ur": return (await import("../surah.ur-A9sYeYif.js").then((n) => n.n)).surahNamesUr;
		case "zh": return (await import("../surah.zh-9k2roe9y.js").then((n) => n.n)).surahNamesZh;
		default: return (await import("../surah.en-DFBLO2Ng.js").then((n) => n.n)).surahNamesEn;
	}
}
//#endregion
export { getSurahNamesAsync, languages };
