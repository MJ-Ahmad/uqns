import { i as languages, n as SurahNames, t as Lang } from "../types-BQYy3HA6.js";
//#region src/i18n/async.d.ts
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
export declare function getSurahNamesAsync(lang: Lang): Promise<SurahNames>;
//#endregion
export { type Lang, type SurahNames, languages };