import { H as SurahListType, W as SurahName, Z as ArrayOfSameLength } from "./types-lM7S_eMD.js";
//#region src/i18n/types.d.ts
type SurahNames = ArrayOfSameLength<SurahListType, SurahName | []>;
declare const languages: readonly ["en", "ar", "az", "ru", "tr", "uz", "kk", "fr", "lt", "tg", "ky", "bs", "bn", "es", "id", "it", "ml", "ms", "nl", "sv", "ur", "zh"];
type Lang = (typeof languages)[number];
type SurahNamesI18n = Record<Lang, SurahNames>;
//#endregion
export { languages as i, SurahNames as n, SurahNamesI18n as r, Lang as t };