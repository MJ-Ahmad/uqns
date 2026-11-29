import { $ as findJuzByAyahId, A as getRubAlHizbByAyahId, B as findRangeAroundAyah, C as getRubAlHizbMetaByAyahId, Ct as checkValidSurahAyahPair, D as getJuzMeta, Dt as numSurahs, E as getManzilMeta, Et as numRubsInJuz, F as findThumunAlHizb, G as findManzil, H as findPageByAyahId, I as findThumunAlHizbByAyahId, J as findJuzAndShift, K as findManzilByAyahId, L as findRubAlHizb, M as generatePartBlocks, N as getList, O as getAyahMetasForSurah, P as getListNormalised, Q as findJuz, R as findRubAlHizbByAyahId, S as getRukuMeta, St as checkValidSurahAyah, T as getPageMeta, Tt as maxAyahsInSurah, U as findPagebyAyahId, V as findRukuByAyahId, W as findPage, X as findSurahByAyahId, Y as findJuzAndShiftByAyahId, Z as findSurahAyahByAyahId, _ as prevAyah, _t as checkValidJuz, a as formatSurahAyah, at as isValidAyahNo, b as getThumunAlHizb, bt as checkValidRuku, c as ayahsInPart, ct as isValidManzil, d as getThumunAlHizbMetaByAyahId, dt as isValidRuku, et as findAyahIdBySurah, f as isSurahAyahPageFirst, ft as isValidSurah, g as nextAyah, gt as checkValidAyahId, h as isAyahJuzFirst, ht as getSurahInfo, i as formatAyahId, it as isValidAyahId, j as getRubAlHizb, k as getAyahMeta, l as getPartRange, lt as isValidPage, m as isAyahPageFirst, mt as getAyahCountInSurah, n as convertAyahSpan, nt as string2NumberSplitter, o as ayahsInJuz, ot as isValidHizb, p as isSurahAyahJuzFirst, pt as isValidSurahAyah, q as findJuzMetaBySurah, r as QuranRiwaya, rt as string2NumberSplitterStrict, s as ayahsInPage, st as isValidJuz, t as convertAyah, tt as ayahStringSplitter, u as surahStringParser, ut as isValidRubAlHizb, v as getThumunAlHizbMeta, vt as checkValidManzil, w as getRubAlHizbMeta, wt as partNames, x as getSurahMeta, xt as checkValidSurah, y as getThumunAlHizbByAyahId, yt as checkValidPage, z as findRangeAroundSurahAyah } from "./convertAyah-BhAP94RG.js";
import { t as BazziLists } from "./BazziLists-Ddfpnu5n.js";
import { t as DouriLists } from "./DouriLists-BXwbeRGf.js";
import { t as HafsLists } from "./HafsLists-DF8skTd1.js";
import { t as WarshLists } from "./WarshLists-CP2y__QO.js";
import { t as QalunLists } from "./QalunLists-CTNXMwqf.js";
import { t as QunbulLists } from "./QunbulLists-CFOrTjQq.js";
import { t as ShubaLists } from "./ShubaLists-DTSmSYiD.js";
import { t as SousiLists } from "./SousiLists-4QQ1thSS.js";
import { t as surahNamesEn } from "./surah.en-DFBLO2Ng.js";
import { t as getSurahName } from "./getSurahName-Dw43Vf_I.js";
import { t as surahNamesAr } from "./surah.ar-DUmVXNEV.js";
//#region src/lists/index.ts
/**
* Retrieves the lists associated with a specific Riwaya.
* Uses switch statement to enable tree-shaking.
*
* @example
* ```typescript
* const hafsLists = getListsOfRiwaya('Hafs');
* ```
*
* @category Riwaya Data
*/
function getListsOfRiwaya(riwaya) {
	switch (riwaya) {
		case "Bazzi": return BazziLists;
		case "Douri": return DouriLists;
		case "Hafs": return HafsLists;
		case "Qalun": return QalunLists;
		case "Qunbul": return QunbulLists;
		case "Shuba": return ShubaLists;
		case "Sousi": return SousiLists;
		case "Warsh": return WarshLists;
		default: throw new Error(`Unknown riwaya: ${riwaya}`);
	}
}
/**
* Returns one list (e.g. `"PageList"`) of a riwaya, Hafs by default.
*
* @example
* ```typescript
* const warshPages = getListOfRiwaya("PageList", "Warsh")
* ```
*
* @category Riwaya Data
*/
const getListOfRiwaya = (listName, riwaya) => {
	const actualRiwaya = riwaya ?? "Hafs";
	const lists = getListsOfRiwaya(actualRiwaya);
	if (listName in lists) return lists[listName];
	throw new Error(`List ${String(listName)} not found in ${actualRiwaya} riwaya`);
};
//#endregion
//#region src/customizeRiwaya.ts
/** Number of parts in a boundary list, which has a leading 0 and a trailing sentinel */
const partCount = (list) => list ? list.length - 2 : 0;
/**
* Checks a riwaya data object for structural problems: boundary lists that are not
* ascending, do not start at ayah 1, do not end right after the last ayah, or whose
* length does not match the counts in `meta`.
*
* Use it to check your own data before passing it to `QuranRiwaya.create` or the
* functional API.
*
* @param data - Riwaya data to check
* @returns A list of problems, empty when the data is consistent
*
* @example
* ```ts
* validateRiwayaData(HafsLists) // []
* ```
*
* @category Riwaya Data
*/
function validateRiwayaData(data) {
	const { meta } = data;
	const problems = [];
	const sentinel = meta.numAyahs + 1;
	const { SurahList } = data;
	if (SurahList.length !== meta.numSurahs + 2) problems.push(`SurahList has ${SurahList.length - 2} surahs, meta.numSurahs is ${meta.numSurahs}`);
	for (let s = 1; s < SurahList.length - 1; s++) {
		const [start, count] = SurahList[s];
		if (SurahList[s + 1][0] !== start + count) problems.push(`SurahList: surah ${s + 1} does not start right after surah ${s}`);
	}
	const checkBoundaries = (name, list, count) => {
		if (!list) {
			if (count > 0) problems.push(`${name} is missing but meta expects ${count} entries`);
			return;
		}
		if (list.length !== count + 2) problems.push(`${name} has ${list.length - 2} entries, meta expects ${count}`);
		if (list[0] !== 0 || list[1] !== 1) problems.push(`${name} must start with [0, 1, ...]`);
		if (list.at(-1) !== sentinel) problems.push(`${name} must end with numAyahs + 1 (${sentinel})`);
		for (let i = 2; i < list.length; i++) if (list[i] <= list[i - 1]) {
			problems.push(`${name} is not ascending at index ${i}`);
			break;
		}
	};
	checkBoundaries("JuzList", data.JuzList, meta.numJuzs);
	checkBoundaries("ManzilList", data.ManzilList, meta.numManzils);
	checkBoundaries("PageList", data.PageList, meta.numPages);
	checkBoundaries("HizbQuarterList", data.HizbQuarterList, meta.numRubAlHizbs);
	checkBoundaries("RukuList", data.RukuList, meta.numRukus);
	checkBoundaries("HizbEighthList", "HizbEighthList" in data ? data.HizbEighthList : void 0, meta.numThumunAlHizbs);
	if (data.SajdaList.length !== meta.numSajdas) problems.push(`SajdaList has ${data.SajdaList.length} entries, meta.numSajdas is ${meta.numSajdas}`);
	if (data.SajdaList.some((id, i) => id < 1 || id > meta.numAyahs || i > 0 && id <= data.SajdaList[i - 1])) problems.push("SajdaList must be ascending ayah ids within range");
	return problems;
}
/**
* Creates riwaya data that reuses a built-in riwaya but replaces some of its lists,
* for example a different mushaf page layout (15-line Indo-Pak, Madinah 1405, ...).
*
* The counts in `meta` (numPages, numJuzs, ...) are recalculated from the new lists
* and the result is checked with {@link validateRiwayaData}.
*
* Boundary lists use the same layout as the built-in ones:
* `[0, firstAyahIdOfPart1, firstAyahIdOfPart2, ..., numAyahs + 1]`.
*
* @param base - Built-in riwaya data to start from, e.g. `HafsLists`
* @param overrides - Lists to replace
* @returns New riwaya data, usable with `QuranRiwaya.create` and the functional API
* @throws Error If the resulting data is inconsistent, listing every problem found
*
* @example
* ```ts
* import { QuranRiwaya, customizeRiwaya, getListsOfRiwaya } from "quran-meta"
*
* const indoPak = customizeRiwaya(getListsOfRiwaya("Hafs"), { PageList: myIndoPakPageList })
* const quran = QuranRiwaya.create(indoPak)
* quran.meta.numPages // length of your page list
* quran.findPage(2, 255)
* ```
*
* @category Riwaya Data
*/
function customizeRiwaya(base, overrides) {
	const merged = {
		...base,
		...overrides
	};
	const meta = {
		...base.meta,
		numJuzs: partCount(merged.JuzList),
		numManzils: partCount(merged.ManzilList),
		numPages: partCount(merged.PageList),
		numRubAlHizbs: partCount(merged.HizbQuarterList),
		numHizbs: partCount(merged.HizbQuarterList) / 4,
		numRukus: partCount(merged.RukuList),
		numSajdas: merged.SajdaList.length,
		numThumunAlHizbs: partCount(merged.HizbEighthList)
	};
	const result = {
		...merged,
		meta
	};
	const problems = validateRiwayaData(result);
	if (problems.length > 0) throw new Error(`Invalid riwaya data:\n- ${problems.join("\n- ")}`);
	return result;
}
//#endregion
//#region src/index.ts
/**
* Create a QuranRiwaya instance with Hafs riwaya (default)
*
* @category Class API
*/
const createHafs = () => QuranRiwaya.create(HafsLists);
/**
* Create a QuranRiwaya instance with Qalun riwaya
*
* @category Class API
*/
const createQalun = () => QuranRiwaya.create(QalunLists);
/**
* Create a QuranRiwaya instance with Warsh riwaya
*
* @category Class API
*/
const createWarsh = () => QuranRiwaya.create(WarshLists);
/**
* Create a QuranRiwaya instance with Bazzi riwaya
*
* @category Class API
*/
const createBazzi = () => QuranRiwaya.create(BazziLists);
/**
* Create a QuranRiwaya instance with Douri riwaya
*
* @category Class API
*/
const createDouri = () => QuranRiwaya.create(DouriLists);
/**
* Create a QuranRiwaya instance with Qunbul riwaya
*
* @category Class API
*/
const createQunbul = () => QuranRiwaya.create(QunbulLists);
/**
* Create a QuranRiwaya instance with Shuba riwaya
*
* @category Class API
*/
const createShuba = () => QuranRiwaya.create(ShubaLists);
/**
* Create a QuranRiwaya instance with Sousi riwaya
*
* @category Class API
*/
const createSousi = () => QuranRiwaya.create(SousiLists);
/**
* Pre-initialized QuranRiwaya instance for Hafs (for convenience)
*
* @category Class API
*/
const quran = /* @__PURE__ */ createHafs();
/**
* Default Quran metadata (Hafs riwaya).
* For other riwayas, use `quran-meta/qalun`, `quran-meta/warsh`, etc.
*
* @category Riwaya Data
*/
const meta = HafsLists.meta;
//#endregion
export { QuranRiwaya, ayahStringSplitter, ayahsInJuz, ayahsInPage, ayahsInPart, checkValidAyahId, checkValidJuz, checkValidManzil, checkValidPage, checkValidRuku, checkValidSurah, checkValidSurahAyah, checkValidSurahAyahPair, convertAyah, convertAyahSpan, createBazzi, createDouri, createHafs, createQalun, createQunbul, createShuba, createSousi, createWarsh, customizeRiwaya, findAyahIdBySurah, findJuz, findJuzAndShift, findJuzAndShiftByAyahId, findJuzByAyahId, findJuzMetaBySurah, findManzil, findManzilByAyahId, findPage, findPageByAyahId, findPagebyAyahId, findRangeAroundAyah, findRangeAroundSurahAyah, findRubAlHizb, findRubAlHizbByAyahId, findRukuByAyahId, findSurahAyahByAyahId, findSurahByAyahId, findThumunAlHizb, findThumunAlHizbByAyahId, formatAyahId, formatSurahAyah, generatePartBlocks, getAyahCountInSurah, getAyahMeta, getAyahMetasForSurah, getJuzMeta, getList, getListNormalised, getListOfRiwaya, getListsOfRiwaya, getManzilMeta, getPageMeta, getPartRange, getRubAlHizb, getRubAlHizbByAyahId, getRubAlHizbMeta, getRubAlHizbMetaByAyahId, getRukuMeta, getSurahInfo, getSurahMeta, getSurahName, getThumunAlHizb, getThumunAlHizbByAyahId, getThumunAlHizbMeta, getThumunAlHizbMetaByAyahId, isAyahJuzFirst, isAyahPageFirst, isSurahAyahJuzFirst, isSurahAyahPageFirst, isValidAyahId, isValidAyahNo, isValidHizb, isValidJuz, isValidManzil, isValidPage, isValidRubAlHizb, isValidRuku, isValidSurah, isValidSurahAyah, maxAyahsInSurah, meta, nextAyah, numRubsInJuz, numSurahs, partNames, prevAyah, quran, string2NumberSplitter, string2NumberSplitterStrict, surahNamesAr, surahNamesEn, surahStringParser, validateRiwayaData };
