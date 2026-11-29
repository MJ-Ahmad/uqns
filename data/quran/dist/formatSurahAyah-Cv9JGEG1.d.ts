import { A as RangeMode, B as SurahInfo, C as Manzil, D as PageMeta, E as Page, F as RukuMeta, G as ThumunAlHizb, H as SurahListType, I as Surah, K as ThumunAlHizbId, L as SurahAyah, M as RubAlHizbId, N as RubAlHizbMeta, O as QuranMeta, P as Ruku, U as SurahMeta, V as SurahJuzMeta, _ as AyahRange, a as RiwayaData, b as JuzAndShift, d as ThumunRiwayaName, g as AyahNo, h as AyahMeta, i as PartType, j as RubAlHizb, l as Riwayas, m as AyahId, q as ThumunAlHizbMeta, s as RiwayaName, v as HizbId, w as ManzilMeta, x as JuzMeta, y as Juz, z as SurahAyahSegment } from "./types-lM7S_eMD.js";
//#region src/lists/getList.d.ts
/**
 * Represents a block or section of the Quran with its starting ayah and length
 * startAyahId - The identifier of the first ayah in the block
 * ayahCount - The number of ayahs contained in this block
 */
interface PartBlock {
  startAyahId: AyahId;
  ayahCount: AyahId;
}
/**
 * Retrieves a formatted list of Quran parts based on the specified type.
 * @param name - The type of parts to retrieve (e.g., juz, hizb, rub)
 * @param data - The Lists object for the riwaya.
 * @returns An array of formatted part blocks, excluding the first and last elements
 *
 * @category Riwaya Data
 */
declare function generatePartBlocks(name: PartType, data: RiwayaData): PartBlock[] | null;
/**
 * Returns the raw boundary list for a kind of part, e.g. the PageList for `"page"`.
 *
 * @param name - The kind of part
 * @param lists - The Lists object for the riwaya
 * @returns The list: ayah ids of each part's first ayah, or SurahInfo tuples for `"surah"`
 * @throws Error If the part type is unknown or the riwaya has no data for it
 *
 * @category Riwaya Data
 */
declare function getList(name: PartType, lists: RiwayaData): AyahId[] | SurahListType;
/**
 * Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks.
 *
 * @param name - The kind of part
 * @param lists - The Lists object for the riwaya
 * @returns One block per part
 *
 * @category Riwaya Data
 */
declare function getListNormalised(name: PartType, lists: RiwayaData): PartBlock[];
//#endregion
//#region src/nextAyah.d.ts
/**
 * Options for {@link nextAyah} and {@link prevAyah}.
 */
interface AyahStepOptions {
  /**
   * When `true` (default) stepping past the last ayah of the Quran wraps around to 1:1
   * (and stepping back from 1:1 wraps to the last ayah). When `false` the functions
   * return `undefined` at the edges instead.
   */
  wrap?: boolean;
}
/**
 * Get the next ayah for the given surah and ayah number.
 *
 * @param surah - The surah number.
 * @param ayah - The ayah number within the surah.
 * @param data - The Lists object containing SurahList.
 * @param options - Behaviour at the end of the Quran, see {@link AyahStepOptions}.
 * @returns The surah and ayah number of the next ayah, or `undefined` when `wrap` is `false` and there is no next ayah.
 *
 * @example
 * ```ts
 * nextAyah(1, 7, HafsLists) // [2, 1]
 * nextAyah(114, 6, HafsLists) // [1, 1]
 * nextAyah(114, 6, HafsLists, { wrap: false }) // undefined
 * ```
 *
 * @category Navigation
 */
declare function nextAyah(surah: Surah, ayah: AyahNo, data: RiwayaData, options?: {
  wrap?: true;
}): SurahAyah;
declare function nextAyah(surah: Surah, ayah: AyahNo, data: RiwayaData, options: AyahStepOptions): SurahAyah | undefined;
//#endregion
//#region src/QuranRiwaya.d.ts
/**
 * QuranRiwaya class provides a clean API for Quran metadata operations
 * with a specific riwaya (recitation tradition) context.
 *
 * It covers the whole functional API (surahs, ayahs, juz, pages, manzils, rukus,
 * rub' al-hizb and thumun al-hizb, validation and parsing) bound to one riwaya's data.
 *
 * @example
 * **Basic Usage with Hafs**
 * ```typescript
 * import { quran } from 'quran-meta/hafs'
 *
 * const surahMeta = quran.getSurahMeta(2)  // Get Al-Baqarah metadata
 * const ayahCount = quran.getAyahCountInSurah(2)  // 286 ayahs
 * const [surah, ayah] = quran.findSurahAyahByAyahId(100)  // [2, 93]
 * ```
 *
 * @example
 * **Working with Qalun**
 * ```typescript
 * import { quran } from 'quran-meta/qalun'
 *
 * const meta = quran.meta
 * console.log(meta.numAyahs)  // 6214 (Qalun has fewer ayahs than Hafs)
 * ```
 *
 * @example
 * **Creating a custom instance**
 *
 * `QuranRiwaya.create()` takes a Lists object (SurahList, JuzList, PageList, etc.
 * plus meta) shaped like the built-in data. The easiest way to build one is
 * `customizeRiwaya`, which starts from a built-in riwaya and replaces some lists:
 * ```typescript
 * import { QuranRiwaya, customizeRiwaya, getListsOfRiwaya } from 'quran-meta'
 *
 * const custom = QuranRiwaya.create(customizeRiwaya(getListsOfRiwaya("Hafs"), { PageList: myPages }))
 * ```
 *
 * @category Class API
 */
declare class QuranRiwaya<R extends RiwayaName = "Hafs"> {
  #private;
  private constructor();
  /**
   * Create a QuranRiwaya instance with the specified riwaya, metadata, and lists
   * @param rData - The Lists object for this riwaya
   */
  static create<R extends RiwayaName>(rData: Riwayas[R]): QuranRiwaya<R>;
  /**
   * Gets the metadata for the specified Surah
   */
  getSurahMeta(surahNum: Surah): SurahMeta;
  ayahStringSplitter(str: string, isStrict?: boolean): SurahAyahSegment;
  /**
   * Gets the surah info array [firstAyahId, ayahCount, surahOrder, rukuCount, name, isMeccan]
   */
  getSurahInfo(surah: Surah): SurahInfo;
  /**
   * Gets the count of ayahs in a surah
   */
  getAyahCountInSurah(surah: Surah): number;
  /**
   * Finds the surah number for a given ayah ID
   */
  findSurahByAyahId(ayahId: AyahId): Surah;
  /**
   * Finds the [surah, ayah] tuple for a given ayah ID
   */
  findSurahAyahByAyahId(ayahId: AyahId): SurahAyah;
  /**
   * Finds the ayah ID for a given surah and ayah number
   */
  findAyahIdBySurah(surah: Surah, ayah: AyahNo): AyahId;
  /**
   * Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks, or `null` when the riwaya has no such data
   */
  generatePartBlocks(type: PartType): PartBlock[] | null;
  /**
   * Returns the raw boundary list for a kind of part
   */
  getList(type: PartType): AyahId[] | SurahListType;
  /**
   * Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks
   */
  getListNormalised(type: PartType): PartBlock[];
  /**
   * Gets the next ayah after the given surah and ayah.
   * Wraps from the last ayah to 1:1 unless `{ wrap: false }` is passed, in which case it returns `undefined`.
   */
  nextAyah(surah: Surah, ayah: AyahNo, options?: {
    wrap?: true;
  }): SurahAyah;
  nextAyah(surah: Surah, ayah: AyahNo, options: AyahStepOptions): SurahAyah | undefined;
  /**
   * Gets the previous ayah before the given surah and ayah.
   * Wraps from 1:1 to the last ayah unless `{ wrap: false }` is passed, in which case it returns `undefined`.
   */
  prevAyah(surah: Surah, ayah: AyahNo, options?: {
    wrap?: true;
  }): SurahAyah;
  prevAyah(surah: Surah, ayah: AyahNo, options: AyahStepOptions): SurahAyah | undefined;
  /**
   * Formats an ayah id as a `"surah:ayah"` reference
   */
  formatAyahId(ayahId: AyahId): string;
  /**
   * Returns `[firstAyahId, lastAyahId]` of a surah, juz, page, manzil, ruku, rub' al-hizb or thumun al-hizb
   */
  getPartRange(type: PartType, num: number): AyahRange;
  /**
   * Iterates over every `[surah, ayah]` in a part of the Quran
   */
  ayahsInPart(type: PartType, num: number): Generator<SurahAyah, void, undefined>;
  /**
   * Iterates over every `[surah, ayah]` on a page
   */
  ayahsInPage(page: Page): Generator<SurahAyah, void, undefined>;
  /**
   * Iterates over every `[surah, ayah]` in a juz
   */
  ayahsInJuz(juz: Juz): Generator<SurahAyah, void, undefined>;
  /**
   * Finds the juz number for a given surah and ayah
   */
  findJuz(surah: Surah, ayah?: AyahNo): Juz;
  /**
   * Finds the juz number for a given ayah ID
   */
  findJuzByAyahId(ayahId: AyahId): Juz;
  /**
   * Finds the page number for a given surah and ayah
   */
  findPage(surah: Surah, ayah?: AyahNo): Page;
  /**
   * Finds the page number for a given ayah ID
   */
  findPageByAyahId(ayahId: AyahId): Page;
  /**
   * Old spelling of {@link QuranRiwaya.findPageByAyahId}.
   *
   * @deprecated Use {@link QuranRiwaya.findPageByAyahId}.
   */
  findPagebyAyahId(ayahId: AyahId): Page;
  /**
   * Gets metadata for a specific page
   */
  getPageMeta(pageNum: Page): PageMeta;
  /**
   * Finds the manzil number for a given surah and ayah
   */
  findManzil(surah: Surah, ayah?: AyahNo): Manzil;
  /**
   * Finds the manzil number for a given ayah ID
   */
  findManzilByAyahId(ayahId: AyahId): Manzil;
  /**
   * Gets metadata for a specific manzil
   */
  getManzilMeta(manzilNum: number): ManzilMeta;
  /**
   * Finds the ruku number for a given ayah ID
   */
  findRukuByAyahId(ayahId: AyahId): Ruku;
  /**
   * Gets metadata for a specific ruku
   */
  getRukuMeta(rukuNum: number): RukuMeta;
  /**
   * Gets metadata for a specific juz
   */
  getJuzMeta(juzNum: Juz): JuzMeta;
  /**
   * Finds juz metadata for a given surah and ayah
   */
  findJuzMetaBySurah(surah: Surah, ayah?: AyahNo): SurahJuzMeta;
  /**
   * Finds juz and calculates shift between juz start and surah start
   */
  findJuzAndShift(surah: Surah, ayah: AyahNo): JuzAndShift;
  /**
   * Finds juz and shift for a given ayah ID
   */
  findJuzAndShiftByAyahId(ayahId: AyahId): JuzAndShift;
  /**
   * Finds the RubAlHizb for a given surah and ayah
   */
  findRubAlHizb(surah: Surah, ayah?: AyahNo): RubAlHizbId;
  /**
   * Finds the RubAlHizb ID for a given ayah ID
   */
  findRubAlHizbByAyahId(ayahId: AyahId): RubAlHizbId;
  /**
   * Gets RubAlHizb data (juz, hizb, etc.) for a given ayah ID
   */
  getRubAlHizbByAyahId(ayahId: AyahId): RubAlHizb;
  /**
   * Gets RubAlHizb data (juz, hizb, etc.) for a given ayah ID
   */
  getRubAlHizb(quarterIndex: RubAlHizbId): RubAlHizb;
  /**
   * Gets complete RubAlHizb metadata for a given ayah ID
   */
  getRubAlHizbMetaByAyahId(ayahId: AyahId): RubAlHizbMeta;
  /**
   * Gets metadata for a specific RubAlHizb
   */
  getRubAlHizbMeta(quarterIndex: RubAlHizbId): RubAlHizbMeta;
  /**
   * Finds the ThumunAlHizb ID for a given ayah ID
   */
  findThumunAlHizbByAyahId(this: QuranRiwaya<ThumunRiwayaName>, ayahId: AyahId): ThumunAlHizbId;
  /**
   * Finds the ThumunAlHizb ID for a given surah and ayah
   */
  findThumunAlHizb(this: QuranRiwaya<ThumunRiwayaName>, surah: Surah, ayah?: AyahNo): ThumunAlHizbId;
  /**
   * Gets metadata for a specific ThumunAlHizb
   */
  getThumunAlHizbMeta(this: QuranRiwaya<ThumunRiwayaName>, eighthIndex: ThumunAlHizbId): ThumunAlHizbMeta;
  /**
   * Gets juz, hizb, quarter and eighth numbers for a given ayah ID
   */
  getThumunAlHizbByAyahId(this: QuranRiwaya<ThumunRiwayaName>, ayahId: AyahId): ThumunAlHizb;
  /**
   * Gets the ThumunAlHizb containing an ayah ID, with its first and last ayah
   */
  getThumunAlHizbMetaByAyahId(this: QuranRiwaya<ThumunRiwayaName>, ayahId: AyahId): ThumunAlHizbMeta;
  /**
   * Gets juz, hizb, quarter and eighth numbers for a ThumunAlHizb ID
   */
  getThumunAlHizb(eighthIndex: ThumunAlHizbId): ThumunAlHizb;
  /**
   * Gets comprehensive metadata for a specific ayah
   */
  getAyahMeta(ayahId: AyahId): AyahMeta;
  /**
   * Gets metadata for all ayahs in a surah
   */
  getAyahMetasForSurah(surahNumber: Surah): AyahMeta[];
  /**
   * Finds the range of ayahs around a given ayah
   */
  findRangeAroundAyah(ayahId: AyahId, mode: RangeMode): AyahRange;
  /**
   * Finds the range of ayahs around a given surah and ayah
   */
  findRangeAroundSurahAyah(surah: Surah, ayah: AyahNo, mode: RangeMode): AyahRange;
  /**
   * Checks if an ayah is the first ayah of a juz
   */
  isAyahJuzFirst(ayahId: AyahId): number;
  /**
   * Checks if an ayah is the first ayah of a page
   */
  isAyahPageFirst(ayahId: AyahId): number;
  /**
   * Checks if a surah-ayah combination is the first ayah of a juz
   */
  isSurahAyahJuzFirst(surah: Surah, ayah: AyahNo): number;
  /**
   * Checks if a surah-ayah combination is the first ayah of a page
   */
  isSurahAyahPageFirst(surah: Surah, ayah: AyahNo): number;
  isValidAyahId(x: unknown): x is AyahId;
  isValidPage(x: unknown): x is Page;
  isValidSurah(x: unknown): x is Surah;
  isValidJuz(x: unknown): x is Juz;
  isValidRuku(x: unknown): x is Ruku;
  isValidSurahAyah(x: [unknown, unknown]): x is SurahAyah;
  isValidManzil(x: unknown): x is Manzil;
  isValidHizb(x: unknown): x is HizbId;
  isValidRubAlHizb(x: unknown): x is RubAlHizbId;
  static isValidAyahNo(x: unknown): x is AyahNo;
  surahStringParser(str: string, isStrict?: boolean): Surah;
  static string2NumberSplitter(str: string): {
    ayah?: number;
    ayahTo?: number;
    surahOrAyah?: number;
  } | null;
  /**
   * Gets the riwaya name
   */
  get riwayaName(): R;
  /**
   * Gets the metadata for this riwaya
   */
  get meta(): QuranMeta;
  /**
   * Gets the raw lists (SurahList, JuzList, PageList, ...) for this riwaya
   */
  get lists(): Riwayas[R];
}
//#endregion
//#region src/getRubAlHizb.d.ts
/**
 * Retrieves the basic metadata for a specific quarter (rub' al-hizb) of the Quran.
 *
 * @param quarterIndex - The index of the quarter (rub' al-hizb) to retrieve metadata for, where 1 is the first quarter.
 * @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
 *
 * @category Hizb
 */
declare function getRubAlHizb(quarterIndex: RubAlHizbId): RubAlHizb;
//#endregion
//#region src/typeGuards.d.ts
/**
 * Checks if the given value is a valid AyahId.
 *
 * @param x - The value to check.
 * @returns True if the value is a valid AyahId, otherwise false.
 *
 * @category Validation
 */
declare function isValidAyahId(x: unknown, meta: QuranMeta): x is AyahId;
/**
 * Checks if the given value is a valid Ayah number.
 *
 * @param x - The value to check.
 * @returns True if the value is a valid Ayah number, otherwise false.
 *
 * @category Validation
 */
declare function isValidAyahNo(x: unknown): x is AyahNo;
/**
 * Checks if the given value is a valid Surah number.
 *
 * @param x - The value to check.
 * @returns `true` if the value is a valid Surah number, otherwise `false`.
 *
 * @category Validation
 */
declare function isValidSurah(x: unknown, meta: QuranMeta): x is Surah;
/**
 * Type guard function that checks if a tuple of two numbers represents a valid Surah and Ayah combination.
 *
 * @param x - A tuple containing [surahNumber, ayahNumber]
 * @param data - The data for the riwaya
 * @returns True if the tuple represents a valid Surah-Ayah combination, false otherwise
 *
 * @example
 * ```ts
 * isValidSurahAyah([1, 7], HafsLists) // true - Al-Fatiha has 7 ayahs
 * isValidSurahAyah([1, 8], HafsLists) // false - Al-Fatiha only has 7 ayahs
 * isValidSurahAyah([115, 1], HafsLists) // false - there are only 114 surahs
 * ```
 *
 * @category Validation
 */
declare function isValidSurahAyah(x: [unknown, unknown], data: RiwayaData): x is SurahAyah;
/**
 * Type guard that checks if a number is a valid Juz number
 * @param x - The number to check
 * @returns True if the number is an integer between 1 and the total number of Juzs (inclusive)
 *
 * @category Validation
 */
declare function isValidJuz(x: unknown, meta: QuranMeta): x is Juz;
/**
 * Type guard to check if a number is a valid Hizb number
 * @param x - The number to check
 * @returns True if the number is an integer between 1 and the total number of Hizbs (inclusive)
 *
 * @category Validation
 */
declare function isValidHizb(x: unknown, meta: QuranMeta): x is HizbId;
/**
 * Type guard to check if a number is a valid RubAlHizb number
 * @param x - The number to check
 * @returns True if the number is an integer between 1 and the total number of RubAlHizbs (inclusive)
 *
 * @category Validation
 */
declare function isValidRubAlHizb(x: unknown, lists: RiwayaData): x is RubAlHizbId;
/**
 * Type guard to check if a number is a valid Quran page number
 * @param x - The number to check
 * @returns True if the number is an integer between 1 and the total number of pages (inclusive)
 *
 * @category Validation
 */
declare function isValidPage(x: unknown, meta: QuranMeta): x is Page;
/**
 * Type guard that checks if a value is a valid Ruku number
 * @param x - The value to check
 * @returns True if x is an integer between 1 and the total number of Rukus
 * @example
 * ```ts
 * if (isValidRuku(5)) {
 *   // 5 is a valid Ruku number
 * }
 * ```
 *
 * @category Validation
 */
declare function isValidRuku(x: unknown, meta: QuranMeta): x is Ruku;
/**
 * Type guard to check if a value is a valid Manzil number
 *
 * @param x - The value to check
 * @returns True if the value is an integer between 1 and the total number of Manzils
 *
 * @example
 * ```ts
 * if (isValidManzil(3)) {
 *   // value is a valid Manzil number
 * }
 * ```
 *
 * @category Validation
 */
declare function isValidManzil(x: unknown, meta: QuranMeta): x is Manzil;
//#endregion
//#region src/ayahStringSplitter.d.ts
/**
 * Splits a string representation of Quran reference into surah and ayah components
 * @param str - The string to parse, expected format: "surah:ayah" or "surah:ayahStart-ayahEnd"
 * @param isStrict - If true, enforces strict format checking. Defaults to true. If false, allows for additional characters in the string
 * @returns A tuple containing surah number and either a single ayah number or a range [start, end]
 * @throws Error If the string format is invalid
 * @throws Error If surah number is invalid
 * @throws Error If ayah number(s) are invalid
 * @throws Error If ayah range is invalid (start should be less than end)
 * @example
 * ```ts
 * ayahStringSplitter("2:255") // returns [2, 255]
 * ayahStringSplitter("1:1-7") // returns [1, [1, 7]]
 * ```
 *
 * @category Parsing & Formatting
 */
declare function ayahStringSplitter(str: string, isStrict: boolean | undefined, data: RiwayaData): SurahAyahSegment;
/**
 * Splits a string containing surah and ayah numbers into their numeric components.
 *
 * @param str - Input string containing numbers separated by non-digits (e.g., "2:255" or "2 255" or "2-255")
 * @returns An object containing the parsed numbers, or null if parsing fails
 *          - ayah: The ayah number if present
 *          - ayahTo: The ending ayah number if a range is specified
 *          - surahOrAyah: The surah number
 * @example
 * stringNumberSplitter("2:255") // returns \{ ayah: 255, ayahTo: 0, surahOrAyah: 2 \}
 * stringNumberSplitter("2:255-260") // returns \{ ayah: 255, ayahTo: 260, surahOrAyah: 2 \}
 * stringNumberSplitter("invalid") // returns null
 *
 * @category Parsing & Formatting
 */
declare function string2NumberSplitter(str: string): {
  ayah?: number;
  ayahTo?: number;
  surahOrAyah?: number;
} | null;
/**
 * Splits a string in the format "surah:ayah" or "surah:ayah-ayah" into its numeric components.
 *
 * @param str - The input string to parse in the format "surah:ayah" or "surah:ayah-ayah"
 * @returns An object containing the parsed numbers:
 *          - surahOrAyah: The surah number
 *          - ayah: The first or only ayah number
 *          - ayahTo: The ending ayah number (if range specified)
 * @throws Error When the input string format is invalid or contains non-numeric values
 *
 * @example
 * string2NumberSplitterStrict("2:255")    // returns \{ surahOrAyah: 2, ayah: 255, ayahTo: NaN \}
 * string2NumberSplitterStrict("2:255-260") // returns \{ surahOrAyah: 2, ayah: 255, ayahTo: 260 \}
 *
 * @category Parsing & Formatting
 */
declare function string2NumberSplitterStrict(str: string): {
  ayah?: number;
  ayahTo?: number;
  surahOrAyah?: number;
} | null;
//#endregion
//#region src/formatSurahAyah.d.ts
/**
 * Formats a surah/ayah reference as a string. This is the inverse of `ayahStringSplitter`.
 *
 * @param ref - `[surah, ayah]` or `[surah, [fromAyah, toAyah]]`
 * @param separator - Text between surah and ayah, `":"` by default
 * @returns The reference as `"surah:ayah"` or `"surah:from-to"`
 *
 * @example
 * ```ts
 * formatSurahAyah([2, 255]) // "2:255"
 * formatSurahAyah([1, [1, 7]]) // "1:1-7"
 * formatSurahAyah([2, 255], ".") // "2.255"
 * formatSurahAyah(ayahStringSplitter("18:1-10")) // "18:1-10"
 * ```
 *
 * @category Parsing & Formatting
 */
declare function formatSurahAyah(ref: SurahAyah | SurahAyahSegment, separator?: string): string;
/**
 * Formats an ayah id as a `"surah:ayah"` reference.
 *
 * @param ayahId - The ayah id
 * @param data - The Lists object for the riwaya
 * @returns The reference, e.g. `"2:255"`
 * @throws RangeError If the ayah id is out of range
 *
 * @example
 * ```ts
 * formatAyahId(262, HafsLists) // "2:255"
 * ```
 *
 * @category Parsing & Formatting
 */
declare function formatAyahId(ayahId: AyahId, data: RiwayaData): string;
//#endregion
export { getListNormalised as C, getList as S, QuranRiwaya as _, string2NumberSplitterStrict as a, PartBlock as b, isValidHizb as c, isValidPage as d, isValidRubAlHizb as f, getRubAlHizb as g, isValidSurahAyah as h, string2NumberSplitter as i, isValidJuz as l, isValidSurah as m, formatSurahAyah as n, isValidAyahId as o, isValidRuku as p, ayahStringSplitter as r, isValidAyahNo as s, formatAyahId as t, isValidManzil as u, AyahStepOptions as v, generatePartBlocks as x, nextAyah as y };