import { $ as findJuzByAyahId$1, A as getRubAlHizbByAyahId$1, B as findRangeAroundAyah$1, C as getRubAlHizbMetaByAyahId$1, Ct as checkValidSurahAyahPair$1, D as getJuzMeta$1, E as getManzilMeta$1, F as findThumunAlHizb$1, G as findManzil$1, H as findPageByAyahId$1, I as findThumunAlHizbByAyahId$1, J as findJuzAndShift$1, K as findManzilByAyahId$1, L as findRubAlHizb$1, M as generatePartBlocks$1, N as getList$1, O as getAyahMetasForSurah$1, P as getListNormalised$1, Q as findJuz$1, R as findRubAlHizbByAyahId$1, S as getRukuMeta$1, St as checkValidSurahAyah$1, T as getPageMeta$1, V as findRukuByAyahId$1, W as findPage$1, X as findSurahByAyahId$1, Y as findJuzAndShiftByAyahId$1, Z as findSurahAyahByAyahId$1, _ as prevAyah$1, _t as checkValidJuz$1, a as formatSurahAyah, at as isValidAyahNo, b as getThumunAlHizb, bt as checkValidRuku$1, c as ayahsInPart$1, ct as isValidManzil$1, d as getThumunAlHizbMetaByAyahId$1, dt as isValidRuku$1, et as findAyahIdBySurah$1, f as isSurahAyahPageFirst$1, ft as isValidSurah$1, g as nextAyah$1, gt as checkValidAyahId$1, h as isAyahJuzFirst$1, ht as getSurahInfo$1, i as formatAyahId$1, it as isValidAyahId$1, j as getRubAlHizb, k as getAyahMeta$1, l as getPartRange$1, lt as isValidPage$1, m as isAyahPageFirst$1, mt as getAyahCountInSurah$1, n as convertAyahSpan, nt as string2NumberSplitter, o as ayahsInJuz$1, ot as isValidHizb$1, p as isSurahAyahJuzFirst$1, pt as isValidSurahAyah$1, q as findJuzMetaBySurah$1, r as QuranRiwaya, rt as string2NumberSplitterStrict, s as ayahsInPage$1, st as isValidJuz$1, t as convertAyah, tt as ayahStringSplitter$1, u as surahStringParser$1, ut as isValidRubAlHizb$1, v as getThumunAlHizbMeta$1, vt as checkValidManzil$1, w as getRubAlHizbMeta$1, x as getSurahMeta$1, xt as checkValidSurah$1, y as getThumunAlHizbByAyahId$1, yt as checkValidPage$1, z as findRangeAroundSurahAyah$1 } from "./convertAyah-BhAP94RG.js";
import { t as QalunLists } from "./QalunLists-CTNXMwqf.js";
//#region src/qalun.ts
/**
* Qalun (from Nafi') entry point.
*
* The functional API with the Qalun data already bound, so there is no `lists`
* argument to pass. Everything is tree-shakeable.
*
* @example
* ```typescript
* import { meta, findJuz, getAyahMeta, quran } from "quran-meta/qalun"
*
* meta.numAyahs // 6214
* findJuz(2, 142)
* getAyahMeta(1)
* quran.getSurahMeta(2) // class-based API
* ```
*
* @module
*/
/** Qalun metadata: number of ayahs, pages, juzs, ... */
const meta = QalunLists.meta;
const HizbQuarterList = QalunLists.HizbQuarterList;
const HizbEighthList = QalunLists.HizbEighthList;
const JuzList = QalunLists.JuzList;
const ManzilList = QalunLists.ManzilList;
const PageList = QalunLists.PageList;
const RukuList = QalunLists.RukuList;
const SajdaList = QalunLists.SajdaList;
const SurahList = QalunLists.SurahList;
/** Returns the raw boundary list for a kind of part */
function getList(listName) {
	return getList$1(listName, QalunLists);
}
/** Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks */
function getListNormalised(listName) {
	return getListNormalised$1(listName, QalunLists);
}
/** Like getListNormalised, but returns `null` when the riwaya has no such data */
function generatePartBlocks(part) {
	return generatePartBlocks$1(part, QalunLists);
}
/** Parses `"2:255"` or `"1:1-7"` into `[surah, ayah]` or `[surah, [from, to]]` */
function ayahStringSplitter(str, isStrict = true) {
	return ayahStringSplitter$1(str, isStrict, QalunLists);
}
/** Parses a surah number from a string like `"2"` */
function surahStringParser(str, isStrict = false) {
	return surahStringParser$1(str, isStrict, meta);
}
/** Formats an ayah id as `"surah:ayah"` */
function formatAyahId(ayahId) {
	return formatAyahId$1(ayahId, QalunLists);
}
/** Throws unless surah and ayah form a valid reference */
function checkValidSurahAyah(surah, ayah) {
	checkValidSurahAyah$1(surah, ayah, QalunLists);
}
/** Throws unless `[surah, ayah]` is a valid reference */
function checkValidSurahAyahPair(pair) {
	checkValidSurahAyahPair$1(pair, QalunLists);
}
/** Throws unless the value is a valid surah number */
function checkValidSurah(surah) {
	checkValidSurah$1(surah, meta);
}
/** Throws unless the value is a valid ayah id */
function checkValidAyahId(ayahId) {
	checkValidAyahId$1(ayahId, meta);
}
/** Throws unless the value is a valid page number */
function checkValidPage(page) {
	checkValidPage$1(page, meta);
}
/** Throws unless the value is a valid juz number */
function checkValidJuz(juz) {
	checkValidJuz$1(juz, meta);
}
/** Throws unless the value is a valid ruku number */
function checkValidRuku(ruku) {
	checkValidRuku$1(ruku, meta);
}
/** Throws unless the value is a valid manzil number */
function checkValidManzil(manzil) {
	checkValidManzil$1(manzil, meta);
}
/** Checks whether the value is a valid surah number */
function isValidSurah(x) {
	return isValidSurah$1(x, meta);
}
/** Checks whether the value is a valid ayah id */
function isValidAyahId(x) {
	return isValidAyahId$1(x, meta);
}
/** Checks whether `[surah, ayah]` is a valid reference */
function isValidSurahAyah(x) {
	return isValidSurahAyah$1(x, QalunLists);
}
/** Checks whether the value is a valid page number */
function isValidPage(x) {
	return isValidPage$1(x, meta);
}
/** Checks whether the value is a valid juz number */
function isValidJuz(x) {
	return isValidJuz$1(x, meta);
}
/** Checks whether the value is a valid manzil number */
function isValidManzil(x) {
	return isValidManzil$1(x, meta);
}
/** Checks whether the value is a valid ruku number */
function isValidRuku(x) {
	return isValidRuku$1(x, meta);
}
/** Checks whether the value is a valid hizb number */
function isValidHizb(x) {
	return isValidHizb$1(x, meta);
}
/** Checks whether the value is a valid rub' al-hizb number */
function isValidRubAlHizb(x) {
	return isValidRubAlHizb$1(x, QalunLists);
}
/** Returns the metadata of a surah */
function getSurahMeta(surah) {
	return getSurahMeta$1(surah, QalunLists);
}
/** Returns `[firstAyahId, ayahCount, surahOrder, rukuCount, name, isMeccan]` for a surah */
function getSurahInfo(surah) {
	return getSurahInfo$1(surah, QalunLists);
}
/** Returns the number of ayahs in a surah */
function getAyahCountInSurah(surah) {
	return getAyahCountInSurah$1(surah, QalunLists);
}
/** Converts `surah:ayah` to an ayah id */
function findAyahIdBySurah(surah, ayah = 1) {
	return findAyahIdBySurah$1(surah, ayah, QalunLists);
}
/** Returns the surah an ayah id belongs to */
function findSurahByAyahId(ayahId) {
	return findSurahByAyahId$1(ayahId, QalunLists);
}
/** Converts an ayah id to `[surah, ayah]` */
function findSurahAyahByAyahId(ayahId) {
	return findSurahAyahByAyahId$1(ayahId, QalunLists);
}
/** Returns everything known about an ayah: juz, page, ruku, sajdah, ... */
function getAyahMeta(ayahId) {
	return getAyahMeta$1(ayahId, QalunLists);
}
/** Returns getAyahMeta for every ayah of a surah */
function getAyahMetasForSurah(surah) {
	return getAyahMetasForSurah$1(surah, QalunLists);
}
/** Returns the juz of `surah:ayah` */
function findJuz(surah, ayah = 1) {
	return findJuz$1(surah, ayah, QalunLists);
}
/** Returns the juz of an ayah id */
function findJuzByAyahId(ayahId) {
	return findJuzByAyahId$1(ayahId, QalunLists);
}
/** Returns the first and last ayah of a juz */
function getJuzMeta(juz) {
	return getJuzMeta$1(juz, QalunLists);
}
/** Returns the juz boundaries around `surah:ayah` */
function findJuzMetaBySurah(surah, ayah = 1) {
	return findJuzMetaBySurah$1(surah, ayah, QalunLists);
}
/** Returns the juz of `surah:ayah` and the distance from the juz start to the surah start */
function findJuzAndShift(surah, ayah = 1) {
	return findJuzAndShift$1(surah, ayah, QalunLists);
}
/** Like findJuzAndShift, for an ayah id */
function findJuzAndShiftByAyahId(ayahId) {
	return findJuzAndShiftByAyahId$1(ayahId, QalunLists);
}
/** Returns the mushaf page of `surah:ayah` */
function findPage(surah, ayah = 1) {
	return findPage$1(surah, ayah, QalunLists);
}
/** Returns the mushaf page of an ayah id */
function findPageByAyahId(ayahId) {
	return findPageByAyahId$1(ayahId, QalunLists);
}
/** @deprecated Use {@link findPageByAyahId}, the same function */
function findPagebyAyahId(ayahId) {
	return findPageByAyahId$1(ayahId, QalunLists);
}
/** Returns the first and last ayah of a page */
function getPageMeta(page) {
	return getPageMeta$1(page, QalunLists);
}
/** Returns the manzil of `surah:ayah` */
function findManzil(surah, ayah = 1) {
	return findManzil$1(surah, ayah, QalunLists);
}
/** Returns the manzil of an ayah id */
function findManzilByAyahId(ayahId) {
	return findManzilByAyahId$1(ayahId, QalunLists);
}
/** Returns the first and last ayah of a manzil */
function getManzilMeta(manzil) {
	return getManzilMeta$1(manzil, QalunLists);
}
/** Returns the ruku of an ayah id */
function findRukuByAyahId(ayahId) {
	return findRukuByAyahId$1(ayahId, QalunLists);
}
/** Returns the first and last ayah of a ruku */
function getRukuMeta(ruku) {
	return getRukuMeta$1(ruku, QalunLists);
}
/** Returns the rub' al-hizb (quarter) of `surah:ayah` */
function findRubAlHizb(surah, ayah = 1) {
	return findRubAlHizb$1(surah, ayah, QalunLists);
}
/** Returns the rub' al-hizb (quarter) of an ayah id */
function findRubAlHizbByAyahId(ayahId) {
	return findRubAlHizbByAyahId$1(ayahId, QalunLists);
}
/** Returns juz, hizb and quarter numbers of an ayah id */
function getRubAlHizbByAyahId(ayahId) {
	return getRubAlHizbByAyahId$1(ayahId, QalunLists);
}
/** Returns the first and last ayah of a rub' al-hizb */
function getRubAlHizbMeta(quarterIndex) {
	return getRubAlHizbMeta$1(quarterIndex, QalunLists);
}
/** Returns the rub' al-hizb containing an ayah id, with its first and last ayah */
function getRubAlHizbMetaByAyahId(ayahId) {
	return getRubAlHizbMetaByAyahId$1(ayahId, QalunLists);
}
/** Returns the thumun al-hizb (eighth) of `surah:ayah` */
function findThumunAlHizb(surah, ayah = 1) {
	return findThumunAlHizb$1(surah, ayah, QalunLists);
}
/** Returns the thumun al-hizb (eighth) of an ayah id */
function findThumunAlHizbByAyahId(ayahId) {
	return findThumunAlHizbByAyahId$1(ayahId, QalunLists);
}
/** Returns juz, hizb, quarter and eighth numbers of an ayah id */
function getThumunAlHizbByAyahId(ayahId) {
	return getThumunAlHizbByAyahId$1(ayahId, QalunLists);
}
/** Returns the first and last ayah of a thumun al-hizb */
function getThumunAlHizbMeta(eighthIndex) {
	return getThumunAlHizbMeta$1(eighthIndex, QalunLists);
}
/** Returns the thumun al-hizb containing an ayah id, with its first and last ayah */
function getThumunAlHizbMetaByAyahId(ayahId) {
	return getThumunAlHizbMetaByAyahId$1(ayahId, QalunLists);
}
/** Returns the ayah range of the juz/page/surah/... around an ayah id */
function findRangeAroundAyah(ayahId, mode) {
	return findRangeAroundAyah$1(ayahId, mode, QalunLists);
}
/** Returns the ayah range of the juz/page/surah/... around `surah:ayah` */
function findRangeAroundSurahAyah(surah, ayah, mode) {
	return findRangeAroundSurahAyah$1(surah, ayah, mode, QalunLists);
}
/** Returns `[firstAyahId, lastAyahId]` of a surah, juz, page, manzil, ruku or hizb part */
function getPartRange(type, num) {
	return getPartRange$1(type, num, QalunLists);
}
/** Iterates over every `[surah, ayah]` in a part of the Quran */
function ayahsInPart(type, num) {
	return ayahsInPart$1(type, num, QalunLists);
}
/** Iterates over every `[surah, ayah]` on a page */
function ayahsInPage(page) {
	return ayahsInPage$1(page, QalunLists);
}
/** Iterates over every `[surah, ayah]` in a juz */
function ayahsInJuz(juz) {
	return ayahsInJuz$1(juz, QalunLists);
}
/** Returns the juz number if the ayah id starts a juz, a negative number otherwise */
function isAyahJuzFirst(ayahId) {
	return isAyahJuzFirst$1(ayahId, QalunLists);
}
/** Returns the page number if the ayah id starts a page, a negative number otherwise */
function isAyahPageFirst(ayahId) {
	return isAyahPageFirst$1(ayahId, QalunLists);
}
/** Returns the juz number if `surah:ayah` starts a juz, a negative number otherwise */
function isSurahAyahJuzFirst(surah, ayah) {
	return isSurahAyahJuzFirst$1(surah, ayah, QalunLists);
}
/** Returns the page number if `surah:ayah` starts a page, a negative number otherwise */
function isSurahAyahPageFirst(surah, ayah) {
	return isSurahAyahPageFirst$1(surah, ayah, QalunLists);
}
function nextAyah(surah, ayah, options = {}) {
	return nextAyah$1(surah, ayah, QalunLists, options);
}
function prevAyah(surah, ayah, options = {}) {
	return prevAyah$1(surah, ayah, QalunLists, options);
}
/** Converts a Qalun `surah:ayah` to the numbering of another riwaya */
function convertAyahTo(surah, ayah, to) {
	return convertAyah(surah, ayah, "Qalun", to);
}
/** Converts a Qalun `surah:ayah` to every ayah of another riwaya that shares its text */
function convertAyahSpanTo(surah, ayah, to) {
	return convertAyahSpan(surah, ayah, "Qalun", to);
}
/**
* Creates a QuranRiwaya instance for Qalun
*/
function createQalun() {
	return QuranRiwaya.create(QalunLists);
}
/**
* Pre-initialized QuranRiwaya instance for Qalun
*
* @example
* ```typescript
* import { quran } from "quran-meta/qalun"
*
* quran.getAyahMeta(1)
* quran.findJuz(2, 142)
* ```
*/
const quran = /* @__PURE__ */ createQalun();
//#endregion
export { HizbEighthList, HizbQuarterList, JuzList, ManzilList, PageList, QalunLists, RukuList, SajdaList, SurahList, ayahStringSplitter, ayahsInJuz, ayahsInPage, ayahsInPart, checkValidAyahId, checkValidJuz, checkValidManzil, checkValidPage, checkValidRuku, checkValidSurah, checkValidSurahAyah, checkValidSurahAyahPair, convertAyahSpanTo, convertAyahTo, createQalun, findAyahIdBySurah, findJuz, findJuzAndShift, findJuzAndShiftByAyahId, findJuzByAyahId, findJuzMetaBySurah, findManzil, findManzilByAyahId, findPage, findPageByAyahId, findPagebyAyahId, findRangeAroundAyah, findRangeAroundSurahAyah, findRubAlHizb, findRubAlHizbByAyahId, findRukuByAyahId, findSurahAyahByAyahId, findSurahByAyahId, findThumunAlHizb, findThumunAlHizbByAyahId, formatAyahId, formatSurahAyah, generatePartBlocks, getAyahCountInSurah, getAyahMeta, getAyahMetasForSurah, getJuzMeta, getList, getListNormalised, getManzilMeta, getPageMeta, getPartRange, getRubAlHizb, getRubAlHizbByAyahId, getRubAlHizbMeta, getRubAlHizbMetaByAyahId, getRukuMeta, getSurahInfo, getSurahMeta, getThumunAlHizb, getThumunAlHizbByAyahId, getThumunAlHizbMeta, getThumunAlHizbMetaByAyahId, isAyahJuzFirst, isAyahPageFirst, isSurahAyahJuzFirst, isSurahAyahPageFirst, isValidAyahId, isValidAyahNo, isValidHizb, isValidJuz, isValidManzil, isValidPage, isValidRubAlHizb, isValidRuku, isValidSurah, isValidSurahAyah, meta, nextAyah, prevAyah, quran, string2NumberSplitter, string2NumberSplitterStrict, surahStringParser };
