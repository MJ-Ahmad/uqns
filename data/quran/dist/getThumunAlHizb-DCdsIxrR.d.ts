import { G as ThumunAlHizb, K as ThumunAlHizbId } from "./types-lM7S_eMD.js";
//#region src/getThumunAlHizb.d.ts
/**
 * Retrieves the basic metadata for a specific Eighth (thumun' al-hizb) of the Quran.
 *
 * @param eighthIndex - The index of the Eighth (thumun' al-hizb) to retrieve metadata for, where 1 is the first quarter.
 * @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
 *
 * @category Hizb
 */
declare function getThumunAlHizb(eighthIndex: ThumunAlHizbId): ThumunAlHizb;
//#endregion
export { getThumunAlHizb as t };