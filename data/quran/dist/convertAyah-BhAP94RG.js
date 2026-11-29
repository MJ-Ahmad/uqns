//#region src/types.ts
/**
* The maximum number of ayahs (verses) that can exist in any surah (chapter) of the Quran.
* This maximum occurs in Surah Al-Baqarah (2), which has 286 ayahs.
*/
const maxAyahsInSurah = 286;
/**
* Total number of surahs (chapters) in the Quran.
* This is constant across all riwayas.
*/
const numSurahs = 114;
/**
* Number of Rub al-Hizbs (quarters) in each Juz.
* This is constant across all riwayas.
*/
const numRubsInJuz = 8;
//#endregion
//#region src/lists/types.ts
const partNames = [
	"surah",
	"juz",
	"rubAlHizb",
	"thumunAlHizb",
	"page",
	"manzil",
	"ruku"
];
const parts = {
	juz: "JuzList",
	manzil: "ManzilList",
	page: "PageList",
	rubAlHizb: "HizbQuarterList",
	ruku: "RukuList",
	surah: "SurahList",
	thumunAlHizb: "HizbEighthList"
};
//#endregion
//#region src/validation.ts
/**
* Validates if the provided value is a valid Surah number.
*
* @param surah - The value to validate, can be a Surah object, number, or unknown type
* @throws TypeError When the provided value is not an integer
* @throws RangeError When the provided surah number is outside the valid range (1 to total number of surahs)
* @remarks This is a type assertion function that ensures the input is a valid Surah
*
* @category Validation
*/
function checkValidSurah(surah, meta) {
	if (typeof surah !== "number" || !Number.isInteger(surah)) throw new TypeError("Surah number must be an integer");
	if (!isValidSurah(surah, meta)) throw new RangeError("Surah must be between 1 and " + meta.numSurahs);
}
/**
* Validates if the given surah and ayah numbers form a valid combination.
* @param surah - The surah number or Surah object to validate
* @param ayah - The ayah number or AyahNo object to validate
* @throws Error If the surah-ayah combination is invalid
*
* @category Validation
*/
function checkValidSurahAyah(surah, ayah, data) {
	checkValidSurahAyahPair([surah, ayah], data);
}
/**
* Validates that a surah-ayah pair contains valid values
* @param surahAyah - A tuple containing surah number/object and ayah number
* @throws RangeError If ayah number is not between 1 and the maximum ayah count for the given surah
* @throws If surah is invalid (from checkValidSurah)
* @example
* ```ts
* checkValidSurahAyahPair([1, 7]) // Valid
* checkValidSurahAyahPair([1, 8]) // Throws RangeError
* ```
*
* @category Validation
*/
function checkValidSurahAyahPair(surahAyah, data) {
	const [surah, ayah] = surahAyah;
	checkValidSurah(surah, data.meta);
	if (typeof ayah !== "number" || !Number.isInteger(ayah) || ayah < 1 || ayah > getAyahCountInSurah(surah, data)) throw new RangeError("Ayah must be between 1 and " + getAyahCountInSurah(surah, data));
}
/**
* Validates and asserts that the given value is a valid Ayah ID.
* An Ayah ID must be an integer between 1 and the total number of Ayahs.
*
* @param ayahId - The value to check as an Ayah ID
* @throws TypeError If the value is not an integer
* @throws RangeError If the value is not within valid Ayah ID range
*
* @category Validation
*/
function checkValidAyahId(ayahId, meta) {
	if (typeof ayahId !== "number" || !Number.isInteger(ayahId)) throw new TypeError("Ayah ID must be an integer");
	if (!isValidAyahId(ayahId, meta)) throw new RangeError("Ayah ID must be between 1 and " + meta.numAyahs);
}
/**
* Checks if a value is a valid Page number.
* @param x - The value to check
* @throws TypeError When the value is not an integer
* @throws RangeError When the value is not within valid page range (1 to numPages)
* @remarks This is a type assertion function that ensures a value is a valid Page number
*
* @category Validation
*/
function checkValidPage(x, meta) {
	if (typeof x !== "number" || !Number.isInteger(x)) throw new TypeError("Page must be an integer");
	if (!isValidPage(x, meta)) throw new RangeError("Page must be between 1 and " + meta.numPages);
}
/**
* Type guard that checks if a value is a valid Juz number.
* Throws TypeError if value is not an integer.
* Throws RangeError if value is outside valid Juz range.
*
* @param x - Value to check
* @throws TypeError If value is not an integer
* @throws RangeError If value is not between 1 and the total number of Juz
*
* @category Validation
*/
function checkValidJuz(x, meta) {
	if (typeof x !== "number" || !Number.isInteger(x)) throw new TypeError("Juz must be an integer");
	if (!isValidJuz(x, meta)) throw new RangeError("Juz must be between 1 and " + meta.numJuzs);
}
/**
* Type guard that checks if a value is a valid Ruku number.
* @param x - The value to check
* @throws TypeError If the value is not an integer number
* @throws RangeError If the number is not within valid Ruku range
* @example
* ```ts
* checkValidRuku(5); // OK
* checkValidRuku("5"); // Throws TypeError
* checkValidRuku(999); // Throws RangeError
* ```
*
* @category Validation
*/
function checkValidRuku(x, meta) {
	if (typeof x !== "number" || !Number.isInteger(x)) throw new TypeError("Ruku must be an integer");
	if (!isValidRuku(x, meta)) throw new RangeError("Ruku must be between 1 and " + meta.numRukus);
}
/**
* Type guard that checks if a value is a valid Manzil number.
* @param x - The value to check
* @throws TypeError If the value is not an integer
* @throws RangeError If the value is not within valid Manzil range (1 to max manzils)
* @remarks This is an assertion function that ensures the input is a valid Manzil type
*
* @category Validation
*/
function checkValidManzil(x, meta) {
	if (typeof x !== "number" || !Number.isInteger(x)) throw new TypeError("Manzil must be an integer");
	if (!isValidManzil(x, meta)) throw new RangeError("Manzil must be between 1 and " + meta.numManzils);
}
//#endregion
//#region src/getSurahInfo.ts
/**
* Gets the metadata for the specified Surah.
*
* @param surah - The Surah to get the metadata for.
* @param data - The Lists object containing SurahList.
* @returns The metadata for the specified Surah.
*
* @category Surah & Ayah
*/
function getSurahInfo(surah, data) {
	checkValidSurah(surah, data.meta);
	return data.SurahList[surah];
}
//#endregion
//#region src/getAyahCountInSurah.ts
/**
* Get the number of ayahs (verses) in the specified surah.
* @param surah - The surah number.
* @param data - The Lists object containing SurahList.
* @returns The number of ayahs in the specified surah.
*
* @category Surah & Ayah
*/
function getAyahCountInSurah(surah, data) {
	return getSurahInfo(surah, data)[1];
}
//#endregion
//#region src/typeGuards.ts
/**
* Checks if the given value is a valid AyahId.
*
* @param x - The value to check.
* @returns True if the value is a valid AyahId, otherwise false.
*
* @category Validation
*/
function isValidAyahId(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numAyahs;
}
/**
* Checks if the given value is a valid Ayah number.
*
* @param x - The value to check.
* @returns True if the value is a valid Ayah number, otherwise false.
*
* @category Validation
*/
function isValidAyahNo(x) {
	return Number.isInteger(x) && x >= 1 && x <= 286;
}
/**
* Checks if the given value is a valid Surah number.
*
* @param x - The value to check.
* @returns `true` if the value is a valid Surah number, otherwise `false`.
*
* @category Validation
*/
function isValidSurah(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numSurahs;
}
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
function isValidSurahAyah(x, data) {
	const [surah, ayah] = x;
	if (!isValidSurah(surah, data.meta)) return false;
	return Number.isInteger(ayah) && ayah >= 1 && ayah <= getAyahCountInSurah(surah, data);
}
/**
* Type guard that checks if a number is a valid Juz number
* @param x - The number to check
* @returns True if the number is an integer between 1 and the total number of Juzs (inclusive)
*
* @category Validation
*/
function isValidJuz(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numJuzs;
}
/**
* Type guard to check if a number is a valid Hizb number
* @param x - The number to check
* @returns True if the number is an integer between 1 and the total number of Hizbs (inclusive)
*
* @category Validation
*/
function isValidHizb(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numHizbs;
}
/**
* Type guard to check if a number is a valid RubAlHizb number
* @param x - The number to check
* @returns True if the number is an integer between 1 and the total number of RubAlHizbs (inclusive)
*
* @category Validation
*/
function isValidRubAlHizb(x, lists) {
	return Number.isInteger(x) && x >= 1 && x <= lists.meta.numRubAlHizbs;
}
/**
* Type guard to check if a number is a valid Quran page number
* @param x - The number to check
* @returns True if the number is an integer between 1 and the total number of pages (inclusive)
*
* @category Validation
*/
function isValidPage(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numPages;
}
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
function isValidRuku(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numRukus;
}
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
function isValidManzil(x, meta) {
	return Number.isInteger(x) && x >= 1 && x <= meta.numManzils;
}
//#endregion
//#region src/ayahStringSplitter.ts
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
function ayahStringSplitter(str, isStrict = true, data) {
	const result = isStrict ? string2NumberSplitterStrict(str) : string2NumberSplitter(str);
	if (!result) throw new Error("Invalid string format: " + str);
	const { surahOrAyah: surahX, ayah, ayahTo } = result;
	const { meta } = data;
	if (!isValidSurah(surahX, meta)) throw new Error("Invalid surah number: " + str);
	const surah = surahX;
	let ayahs;
	if (ayahTo) {
		checkValidSurahAyah(surah, ayah, data);
		checkValidSurahAyah(surah, ayahTo, data);
		if (ayah > ayahTo) throw new Error("Invalid ayah range: " + str);
		ayahs = [ayah, ayahTo];
	} else {
		if (!isValidAyahNo(ayah)) throw new Error("Error in data " + str);
		checkValidSurahAyah(surah, ayah, data);
		ayahs = ayah;
	}
	return [surah, ayahs];
}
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
function string2NumberSplitter(str) {
	const sr = /(?<surah>\d{1,3})\D*(?<ayah>\d{0,3})\D*(?<ayahTo>\d{0,3})/.exec(str);
	if (sr?.groups && Number(sr.groups.surah) > 0) {
		const { ayah, ayahTo, surah } = sr.groups;
		return {
			ayah: +ayah,
			ayahTo: +ayahTo,
			surahOrAyah: +surah
		};
	}
	return null;
}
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
function string2NumberSplitterStrict(str) {
	let [surahStr, ayahsStr] = str.trim().split(":");
	if (ayahsStr === void 0) throw new Error("Expected surah:ayah format: " + str);
	surahStr = surahStr.trim();
	const surahX = Number.parseInt(surahStr.trim(), 10);
	if (isNaN(surahX)) throw new TypeError("Error in surah format " + str);
	ayahsStr = ayahsStr.trim();
	if (!ayahsStr) throw new Error("Error in data " + str);
	let ayahs;
	if (ayahsStr.includes("-")) ayahs = ayahsStr.split("-").map((a) => {
		const ayahX = Number.parseInt(a, 10);
		if (isNaN(ayahX)) throw new TypeError("Error in surah format " + str);
		return ayahX;
	});
	else {
		const ayahX = Number.parseInt(ayahsStr, 10);
		if (isNaN(ayahX)) throw new TypeError("Error in surah format " + str);
		ayahs = [ayahX, NaN];
	}
	return {
		ayah: ayahs[0],
		ayahTo: ayahs[1],
		surahOrAyah: surahX
	};
}
//#endregion
//#region src/findAyahIdBySurah.ts
/**
* Get the ayah ID for the given surah and ayah number.
* @param surah - The surah number.
* @param ayah - The ayah number within the surah.
* @param data - The Lists object containing SurahList.
* @returns The ayah ID for the given surah and ayah number.
*
* @category Surah & Ayah
*/
function findAyahIdBySurah(surah, ayah, data) {
	checkValidSurahAyah(surah, ayah, data);
	const [startAyahId] = data.SurahList[surah];
	return startAyahId + ayah - 1;
}
//#endregion
//#region src/utils.ts
/**
* Performs a binary search on the given array to find the index of the specified element.
*
* @param ar - The array to search.
* @param el - The element to search for.
* @param compare_fn - An optional comparison function to use for the search. Defaults to a simple numeric comparison.
* @returns The index of the element if found, or a negative value indicating the insertion point if not found.
*/
function binarySearch(ar, el, compare_fn = (a, b) => a - b) {
	let m = 0;
	let n = ar.length - 1;
	while (m <= n) {
		const k = n + m >> 1;
		const cmp = compare_fn(el, ar[k]);
		if (cmp > 0) m = k + 1;
		else if (cmp < 0) n = k - 1;
		else return k;
	}
	return -m - 1;
}
//#endregion
//#region src/findJuzByAyahId.ts
/**
* Finds the Juz (part) of the Quran that contains the given Ayah (verse) ID.
*
* @param ayahId - The ID of the Ayah (verse) to find the Juz for.
* @param data - The Lists object containing JuzList.
* @returns The Juz (part) of the Quran that contains the given Ayah ID.
*
* @category Juz
*/
function findJuzByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const jj = binarySearch(data.JuzList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
//#endregion
//#region src/findJuz.ts
/**
* Finds the Juz (part) of the Quran that the given Ayah (verse) belongs to.
*
* @param surah - The Surah (chapter) number.
* @param ayah - The Ayah (verse) number.
* @param lists - The Lists object containing JuzList and SurahList.
* @returns The Juz (part) number that the given Ayah belongs to.
*
* @category Juz
*/
function findJuz(surah, ayah, lists) {
	return findJuzByAyahId(findAyahIdBySurah(surah, ayah, lists), lists);
}
//#endregion
//#region src/findSurahAyahByAyahId.ts
/**
* Finds the Surah (chapter) and Ayah (verse) numbers that the given Ayah ID belongs to.
*
* @param ayahId - The Ayah ID to find the Surah and Ayah numbers for.
* @param data - The data for the riwaya.
* @returns An array containing the Surah number and the Ayah number within that Surah.
*
* @category Surah & Ayah
*/
function findSurahAyahByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { SurahList } = data;
	const ss = binarySearch(SurahList, ayahId, (aya, b) => aya - b[0]);
	const suraNum = ss < 0 ? -ss - 2 : ss;
	return [suraNum, ayahId - SurahList[suraNum][0] + 1];
}
//#endregion
//#region src/findSurahByAyahId.ts
/**
* Finds a Surah based on the provided Ayah ID.
*
* @param ayaId - The unique identifier of the Ayah
* @param data - The Lists object containing SurahList.
* @returns The Surah that contains the specified Ayah
*
* @example
* const surah = findSurahByAyahId(1234, data);
*
* @category Surah & Ayah
*/
function findSurahByAyahId(ayaId, data) {
	return findSurahAyahByAyahId(ayaId, data)[0];
}
//#endregion
//#region src/findJuzAndShift.ts
/**
* Finds the juz (section) that contains the specified ayah (verse) and calculates the number of ayahs between the start of the juz and the start of the surah (chapter) that contains the ayah.
*
* @param surah - The surah (chapter) that contains the ayah.
* @param ayah - The ayah (verse) number.
* @param lists - The Lists object for the riwaya.
* @returns An object containing the following properties:
*   - `juz`: The juz (section) that contains the ayah.
*   - `leftAyahId`: The ayah ID of the first ayah in the juz.
*   - `ayahsBetweenJuzSurah`: The number of ayahs between the start of the juz and the start of the surah (positive if the surah starts is in the juz, negative if the surah starts before the juz).
*
* @category Juz
*/
function findJuzAndShift(surah, ayah, lists) {
	const ayahId = findAyahIdBySurah(surah, ayah, lists);
	const { JuzList } = lists;
	const { SurahList } = lists;
	const juz = findJuzByAyahId(ayahId, lists);
	const juzLeftAyahId = JuzList[juz];
	const [surahStartAyahId] = SurahList[surah];
	return {
		ayahsBetweenJuzSurah: surahStartAyahId - juzLeftAyahId,
		juz,
		leftAyahId: juzLeftAyahId
	};
}
/**
* Finds the Juz number and calculates the shift between Juz start and Surah start for a given Ayah ID
*
* @param ayahId - The unique identifier of an Ayah (verse) in the Quran
* @param data - The Lists object for the riwaya.
* @returns An object containing:
* - juz: The Juz number where the Ayah is located
* - leftAyahId: The starting Ayah ID of the Juz
* - ayahsBetweenJuzSurah: The number of Ayahs between the Juz start and the Surah start
*
* @throws Error If the provided Ayah ID is invalid
*
* @category Juz
*/
function findJuzAndShiftByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { JuzList } = data;
	const { SurahList } = data;
	const juz = findJuzByAyahId(ayahId, data);
	const leftAyahId = JuzList[juz];
	const [surahStartAyahId] = SurahList[findSurahByAyahId(ayahId, data)];
	return {
		ayahsBetweenJuzSurah: surahStartAyahId - leftAyahId,
		juz,
		leftAyahId
	};
}
//#endregion
//#region src/findJuzMetaBySurah.ts
/**
* Finds the SurahJuzMeta for a given Surah and Ayah.
*
* @param surah - The Surah (chapter) number.
* @param ayah - The Ayah (verse) number.
* @param data - The Lists object for the riwaya.
* @returns The juz containing the ayah (`leftJuz`) and its first ayah id, the juz the surah ends in
*   (`rightJuz`) and the first ayah id after it, and the ayahs between the juz start and the surah start.
*
* @category Juz
*/
function findJuzMetaBySurah(surah, ayah, data) {
	const { juz: leftJuz, ayahsBetweenJuzSurah, leftAyahId } = findJuzAndShift(surah, ayah, data);
	const { JuzList } = data;
	let rightJuz = leftJuz;
	while (rightJuz < data.meta.numJuzs && findSurahByAyahId(JuzList[rightJuz + 1], data) === surah) rightJuz++;
	return {
		ayahsBetweenJuzSurah,
		leftAyahId,
		leftJuz,
		leftjuz: leftJuz,
		rightAyahId: JuzList[rightJuz + 1],
		rightJuz
	};
}
//#endregion
//#region src/findManzilByAyahId.ts
/**
* Finds the Manzil number for a given Ayah ID using binary search.
* A Manzil is one of seven approximately equal divisions of the Quran.
*
* @param ayahId - The ID of the Ayah to find the Manzil for
* @param data - The Lists object for the riwaya.
* @returns The Manzil number (1-7) containing the specified Ayah
* @throws Error If the provided Ayah ID is invalid
*
* @example
* ```typescript
* const manzil = findManzilByAyahId(2345, HafsLists); // Returns the Manzil containing Ayah 2345
* ```
*
* @category Manzil & Ruku
*/
function findManzilByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { ManzilList } = data;
	const jj = binarySearch(ManzilList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
//#endregion
//#region src/findManzil.ts
/**
* Finds the Manzil number for a given Surah and Ayah
* @param surah - The Surah number or object
* @param ayah - Optional Ayah number (defaults to 1)
* @param data - The Lists object for the riwaya.
* @returns The Manzil number (1-7) containing the specified Ayah
*
* @category Manzil & Ruku
*/
function findManzil(surah, ayah, data) {
	return findManzilByAyahId(findAyahIdBySurah(surah, ayah, data), data);
}
//#endregion
//#region src/findPage.ts
/**
* Finds the page number for the given Surah and Ayah number.
*
* @param surah - The Surah to find the page for.
* @param ayah - The Ayah number to find the page for.
* @param data - The Lists object for the riwaya.
* @returns The page number for the given Surah and Ayah.
*
* @category Page
*/
function findPage(surah, ayah, data) {
	checkValidSurah(surah, data.meta);
	const ayahId = findAyahIdBySurah(surah, ayah, data);
	const { PageList } = data;
	const jj = binarySearch(PageList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
//#endregion
//#region src/findPagebyAyahId.ts
/**
* Returns the page number for a given ayah ID in the Quran.
*
* @param ayahId - A numeric identifier representing a verse (ayah) in the Quran
* @param data - The Lists object for the riwaya.
* @returns The page number where the specified ayah can be found
* @throws Will throw an error if the ayahId is invalid
*
* @example
* ```ts
* const page = findPageByAyahId(142, HafsLists); // Returns the page number containing ayah 142
* ```
*
* @category Page
*/
function findPageByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { PageList } = data;
	const jj = binarySearch(PageList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
/**
* Old spelling of {@link findPageByAyahId}.
*
* @deprecated Use {@link findPageByAyahId}, which matches `findJuzByAyahId` and the other `By` functions.
*
* @category Page
*/
const findPagebyAyahId = findPageByAyahId;
//#endregion
//#region src/findRukuByAyahId.ts
/**
* Finds the Ruku number for a given Ayah ID using binary search.
*
* @param ayahId - The unique identifier of an Ayah in format: surah:ayah (e.g., "2:255")
* @param data - The Lists object for the riwaya.
* @returns The Ruku number corresponding to the given Ayah ID
* @throws Error If the provided Ayah ID is invalid
*
* @example
* ```ts
* const ruku = findRukuByAyahId("2:255", HafsLists);
* // Returns the Ruku number containing Ayah 255 of Surah 2
* ```
*
* @category Manzil & Ruku
*/
function findRukuByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { RukuList } = data;
	const jj = binarySearch(RukuList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
//#endregion
//#region src/findRangeAroundAyah.ts
/**
* Finds the range of ayahs surrounding a given ayah based on specified mode
* @param ayahId - The unique identifier of the ayah
* @param mode - The scope for finding the range:
*   - "juz": Returns range of ayahs in the same juz
*   - "surah": Returns range of ayahs in the same surah
*   - "ayah": Returns the single ayah as both start and end of range
*   - "page": Returns range of ayahs on the same page
*   - "ruku": Returns range of ayahs on the same ruku
*   - "all": Returns range covering all ayahs (1 to total number of ayahs)
* @param data - The Lists object for the riwaya.
* @returns An array of two numbers representing the start and end ayah IDs of the range [startAyahId, endAyahId]
*
* @category Ranges & Iteration
*/
function findRangeAroundAyah(ayahId, mode, data) {
	const { JuzList } = data;
	const { SurahList } = data;
	const { PageList } = data;
	const { RukuList } = data;
	switch (mode) {
		case "juz": {
			const juz = findJuzByAyahId(ayahId, data);
			return [JuzList[juz], JuzList[juz + 1] - 1];
		}
		case "surah": {
			const surah = findSurahByAyahId(ayahId, data);
			return [SurahList[surah][0], SurahList[surah + 1][0] - 1];
		}
		case "ayah": return [ayahId, ayahId];
		case "page": {
			const page = findPageByAyahId(ayahId, data);
			return [PageList[page], PageList[page + 1] - 1];
		}
		case "ruku": {
			const ruku = findRukuByAyahId(ayahId, data);
			return [RukuList[ruku], RukuList[ruku + 1] - 1];
		}
		default: return [1, data.meta.numAyahs];
	}
}
//#endregion
//#region src/findRangeAroundSurahAyah.ts
/**
* Finds a range of ayahs around a given ayah based on the specified mode.
*
* @param surah - The surah number (1-114)
* @param ayah - The ayah number within the surah
* @param mode - The range mode: "juz", "surah", "ayah", "page", "ruku" or "all"
* @param data - The data for the riwaya.
* @returns A tuple containing the start and end ayah IDs of the range
*
* @category Ranges & Iteration
*/
function findRangeAroundSurahAyah(surah, ayah, mode, data) {
	checkValidSurah(surah, data.meta);
	const { SurahList } = data;
	if (mode === "surah") return [SurahList[surah][0], SurahList[surah + 1][0] - 1];
	return findRangeAroundAyah(findAyahIdBySurah(surah, ayah, data), mode, data);
}
//#endregion
//#region src/findRubAlHizbByAyahId.ts
/**
* Finds the Maqra/Rub-al-Hizb  of the Quran that contains the given Ayah (verse) ID.
*
* @param ayahId - The ID of the Ayah (verse) to find the Juz for.
* @param data - The data for the riwaya.
* @returns The Maqra of the Quran that contains the given Ayah ID.
*
* @category Hizb
*/
function findRubAlHizbByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { HizbQuarterList } = data;
	const jj = binarySearch(HizbQuarterList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
//#endregion
//#region src/findRubAlHizb.ts
/**
* Finds the Juz (part) and Rub-ul-Hizb/Maqra (quarter section) of the Quran that the given Ayah (verse) belongs to.
*
* @param surah - The Surah (chapter) number.
* @param ayah - The Ayah (verse) number.
* @param data - The Lists object containing SurahList and HizbQuarterList.
* @returns An object containing the Juz (part) number, Hizb (section) number, and the index of the Hizb that the given Ayah belongs to.
*
* @category Hizb
*/
function findRubAlHizb(surah, ayah, data) {
	checkValidSurah(surah, data.meta);
	return findRubAlHizbByAyahId(findAyahIdBySurah(surah, ayah, data), data);
}
//#endregion
//#region src/findThumunAlHizbByAyahId.ts
/**
* Finds the Maqra/Rub-al-Hizb  of the Quran that contains the given Ayah (verse) ID.
*
* @param ayahId - The ID of the Ayah (verse) to find the Juz for.
* @param data - The Lists object for the riwaya.
* @returns The thumun of the Quran that contains the given Ayah ID.
*
* @category Hizb
*/
function findThumunAlHizbByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { HizbEighthList } = data;
	if (!HizbEighthList) throw new Error(`Riwaya ${data.meta.riwayaName} does not have Hizb Eighth List data.`);
	const jj = binarySearch(HizbEighthList, ayahId);
	return jj < 0 ? -jj - 2 : jj;
}
//#endregion
//#region src/findThumunAlHizb.ts
/**
* Finds the thumun al-hizb (eighth of a hizb) that the given ayah belongs to.
*
* @param surah - The Surah (chapter) number.
* @param ayah - The Ayah (verse) number.
* @param data - The Lists object of a riwaya that has thumun al-hizb data (Qalun).
* @returns The thumun al-hizb number, 1 to 480.
*
* @category Hizb
*/
function findThumunAlHizb(surah, ayah, data) {
	checkValidSurah(surah, data.meta);
	return findThumunAlHizbByAyahId(findAyahIdBySurah(surah, ayah, data), data);
}
//#endregion
//#region src/lists/getList.ts
function isSurahInfo(value) {
	return Array.isArray(value) && value.length >= 2 && typeof value[0] === "number" && typeof value[1] === "number";
}
function isAyahList(list) {
	return list.every((entry) => typeof entry === "number");
}
function isSurahList(list) {
	return list.every((entry) => isSurahInfo(entry));
}
function toPartFormatter(type, list) {
	if (type === "surah") {
		if (!isSurahList(list)) throw new TypeError("Expected a surah list when formatting surah blocks");
		return (value) => {
			if (!isSurahInfo(value)) throw new TypeError("Expected a surah info tuple");
			const [startAyahId, ayahCount] = value;
			return {
				ayahCount,
				startAyahId
			};
		};
	}
	if (!isAyahList(list)) throw new TypeError("Expected an ayah-id list when formatting part blocks");
	return (value, index) => {
		if (isSurahInfo(value)) throw new TypeError("Expected an ayah id value");
		const ayahId = value;
		return {
			ayahCount: list[index + 2] - ayahId,
			startAyahId: ayahId
		};
	};
}
/**
* Retrieves a formatted list of Quran parts based on the specified type.
* @param name - The type of parts to retrieve (e.g., juz, hizb, rub)
* @param data - The Lists object for the riwaya.
* @returns An array of formatted part blocks, excluding the first and last elements
*
* @category Riwaya Data
*/
function generatePartBlocks(name, data) {
	if (!parts[name]) throw new Error(`Invalid part type: ${name}`);
	const listName = parts[name];
	const list = data[listName];
	if (!list) return null;
	if (!Array.isArray(list)) throw new TypeError(`Expected array for ${listName}`);
	return list.slice(1, -1).map(toPartFormatter(name, list));
}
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
function getList(name, lists) {
	if (!parts[name]) throw new Error(`Invalid list name: ${name}`);
	const listName = parts[name];
	const list = lists[listName];
	if (list) return list;
	throw new Error(`List ${listName} not found in ${lists.meta.riwayaName} riwaya`);
}
/**
* Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks.
*
* @param name - The kind of part
* @param lists - The Lists object for the riwaya
* @returns One block per part
*
* @category Riwaya Data
*/
function getListNormalised(name, lists) {
	const list = getList(name, lists);
	return list.slice(1, -1).map(toPartFormatter(name, list));
}
//#endregion
//#region src/getRubAlHizb.ts
/**
* Retrieves the basic metadata for a specific quarter (rub' al-hizb) of the Quran.
*
* @param quarterIndex - The index of the quarter (rub' al-hizb) to retrieve metadata for, where 1 is the first quarter.
* @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
*
* @category Hizb
*/
function getRubAlHizb(quarterIndex) {
	const juz = Math.floor((quarterIndex - 1) / 8) + 1;
	return {
		hizbId: Math.floor((quarterIndex - 1) / 4) + 1,
		juz,
		juzPart: quarterIndex % 8 || 8,
		rubAlHizbId: quarterIndex
	};
}
//#endregion
//#region src/getRubAlHizbByAyahId.ts
/**
* Finds the Juz, Hizb, and Rub-el-Hizb id for the given Ayah ID.
*
* @param ayahId - The Ayah ID to find the Juz, Hizb, and Hizb ID for.
* @param data - The Lists object for the riwaya.
* @returns An object containing the Juz, Hizb, and Hizb ID for the given Ayah ID.
*
* @category Hizb
*/
function getRubAlHizbByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	return getRubAlHizb(findRubAlHizbByAyahId(ayahId, data));
}
//#endregion
//#region src/getAyahMeta.ts
/**
* Retrieves metadata for a specific ayah of the Quran.
*
* @param ayahId - The ayahId number to retrieve metadata for (1-6236)
* @param data - The Lists object for the riwaya.
* @returns An object containing the ayah related meta, including information about the surah, juz, and quarter the ayah is in.
* @throws RangeError If the ayahId number is not between 1 and 6236
*
* @category Surah & Ayah
*/
function getAyahMeta(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	const { SurahList, SajdaList, PageList, RukuList, JuzList, HizbQuarterList } = data;
	const getThumunData = () => {
		if ("HizbEighthList" in data && data.HizbEighthList) {
			const jj = binarySearch(data.HizbEighthList, ayahId);
			return { thumunAlHizbId: jj < 0 ? -jj - 2 : jj };
		}
		return {};
	};
	const quarterData = getRubAlHizbByAyahId(ayahId, data);
	const [surah, ayah] = findSurahAyahByAyahId(ayahId, data);
	const page = findPageByAyahId(ayahId, data);
	const isSajdahAyah = binarySearch(SajdaList, ayahId, (a, b) => a - b) >= 0;
	const rk = binarySearch(RukuList, ayahId);
	const isStartOfRuku = rk > 0;
	const ruku = isStartOfRuku ? rk : -rk - 2;
	const isStartOfSurah = SurahList[surah][0] === ayahId;
	const isStartOfPage = PageList[page] === ayahId;
	const isStartOfJuz = JuzList[quarterData.juz] === ayahId;
	const isStartOfQuarter = HizbQuarterList[quarterData.rubAlHizbId] === ayahId;
	const isEndOfSurah = SurahList[surah + 1][0] - 1 === ayahId;
	const isEndOfPage = PageList[page + 1] - 1 === ayahId;
	const isEndOfJuz = JuzList[quarterData.juz + 1] - 1 === ayahId;
	const isEndOfRuku = binarySearch(RukuList, ayahId + 1) > 0;
	const isEndOfQuarter = HizbQuarterList[quarterData.rubAlHizbId + 1] - 1 === ayahId;
	return {
		...quarterData,
		...getThumunData(),
		ayah,
		isEndOfJuz,
		isEndOfPage,
		isEndOfQuarter,
		isEndOfRuku,
		isEndOfSurah,
		isSajdahAyah,
		isStartOfJuz,
		isStartOfPage,
		isStartOfQuarter,
		isStartOfRuku,
		isStartOfSurah,
		page,
		ruku,
		surah
	};
}
//#endregion
//#region src/getAyahMetasForSurah.ts
/**
* Retrieves metadata for all ayahs in a specific surah.
*
* @param surahNumber - The surah number (1-114)
* @param data - The Lists object for the riwaya.
* @returns Array of AyahMeta objects for each ayah in the surah
* @throws RangeError If the surah number is not between 1 and 114
*
* @category Surah & Ayah
*/
function getAyahMetasForSurah(surahNumber, data) {
	checkValidSurah(surahNumber, data.meta);
	const { SurahList, SajdaList, PageList, RukuList, JuzList, HizbQuarterList } = data;
	const [startAyahId, ayahCount] = SurahList[surahNumber];
	const endAyahId = startAyahId + ayahCount - 1;
	const result = [];
	let meta = getAyahMeta(startAyahId, data);
	result.push(meta);
	for (let ayahId = startAyahId + 1; ayahId <= endAyahId; ayahId++) {
		meta = structuredClone(meta);
		meta.ayah += 1;
		meta.isStartOfSurah = false;
		meta.isEndOfSurah = endAyahId === ayahId;
		if (PageList[meta.page + 1] === ayahId) {
			meta.page += 1;
			meta.isStartOfPage = true;
		} else meta.isStartOfPage = false;
		meta.isEndOfPage = PageList[meta.page + 1] === ayahId + 1;
		if (RukuList[meta.ruku + 1] === ayahId) {
			meta.ruku += 1;
			meta.isStartOfRuku = true;
		} else meta.isStartOfRuku = false;
		meta.isEndOfRuku = RukuList[meta.ruku + 1] === ayahId + 1;
		meta.isEndOfJuz = JuzList[meta.juz + 1] === ayahId + 1;
		if (JuzList[meta.juz + 1] === ayahId) {
			meta.juz += 1;
			meta.hizbId += 1;
			meta.isStartOfJuz = true;
		} else meta.isStartOfJuz = false;
		meta.isEndOfQuarter = HizbQuarterList[meta.rubAlHizbId + 1] === ayahId + 1;
		if (HizbQuarterList[meta.rubAlHizbId + 1] === ayahId) {
			meta.rubAlHizbId += 1;
			meta.juzPart = meta.isStartOfJuz ? 1 : meta.juzPart + 1;
			meta.isStartOfQuarter = true;
			if (meta.juzPart === 5) meta.hizbId += 1;
		} else meta.isStartOfQuarter = false;
		meta.isSajdahAyah = SajdaList.includes(ayahId);
		result.push(meta);
	}
	return result;
}
//#endregion
//#region src/getJuzMeta.ts
/**
* Retrieves metadata for a specific Juz of the Quran.
*
* @param juzNum - The Juz number to retrieve metadata for (1-30)
* @param data - The Lists object for the riwaya.
* @returns An object containing the Juz number, first ayah, and last ayah in the Juz
* @throws RangeError If the Juz number is not between 1 and 30
*
* @category Juz
*/
function getJuzMeta(juzNum, data) {
	checkValidJuz(juzNum, data.meta);
	const { JuzList } = data;
	const [firstAyahId, nextJuzAyahId] = [JuzList[juzNum], JuzList[juzNum + 1]];
	const lastAyahId = nextJuzAyahId - 1;
	return {
		first: findSurahAyahByAyahId(firstAyahId, data),
		firstAyahId,
		juzNum,
		last: findSurahAyahByAyahId(lastAyahId, data),
		lastAyahId
	};
}
//#endregion
//#region src/getManzilMeta.ts
/**
* Retrieves metadata for a specific Manzil (section) of the Quran
*
* @param manzilNum - The number of the Manzil (1-7)
* @param data - The Lists object for the riwaya.
* @returns The metadata for the specified Manzil containing:
*  - manzilNum: The Manzil number
*  - firstAyahId: ID of the first ayah in the Manzil
*  - lastAyahId: ID of the last ayah in the Manzil
*  - first: Surah and ayah details of the first ayah
*  - last: Surah and ayah details of the last ayah
* @throws Will throw an error if manzilNum is invalid
*
* @category Manzil & Ruku
*/
function getManzilMeta(manzilNum, data) {
	checkValidManzil(manzilNum, data.meta);
	const { ManzilList } = data;
	const [firstAyahId, nextManzilAyahId] = [ManzilList[manzilNum], ManzilList[manzilNum + 1]];
	const lastAyahId = nextManzilAyahId - 1;
	return {
		first: findSurahAyahByAyahId(firstAyahId, data),
		firstAyahId,
		last: findSurahAyahByAyahId(lastAyahId, data),
		lastAyahId,
		manzilNum
	};
}
//#endregion
//#region src/getPageMeta.ts
/**
* Retrieves metadata for a specific page of the Quran.
*
* @param pageNum - The page number to retrieve metadata for (1-604)
* @param data - The Lists object for the riwaya.
* @returns {@link PageMeta} An object containing the page number, first ayah, and last ayah on the page
* @throws RangeError If the page number is not between 1 and 604
*
* @category Page
*/
function getPageMeta(pageNum, data) {
	checkValidPage(pageNum, data.meta);
	const { PageList } = data;
	const [firstAyahId, nextPage] = [PageList[pageNum], PageList[pageNum + 1]];
	const lastAyahId = nextPage - 1;
	return {
		first: findSurahAyahByAyahId(firstAyahId, data),
		firstAyahId,
		last: findSurahAyahByAyahId(lastAyahId, data),
		lastAyahId,
		pageNum
	};
}
//#endregion
//#region src/getRubAlHizbMeta.ts
/**
* Retrieves the metadata for a specific quarter (rub' al-hizb) of the Quran.
*
* @param quarterIndex - The index of the quarter (rub' al-hizb) to retrieve metadata for, where 1 is the first quarter.
* @param data - The Lists object for the riwaya.
* @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
*
* @category Hizb
*/
function getRubAlHizbMeta(quarterIndex, data) {
	const res = getRubAlHizb(quarterIndex);
	const { HizbQuarterList } = data;
	const [firstAyahId, nextJuzAyahId] = [HizbQuarterList[quarterIndex], HizbQuarterList[quarterIndex + 1]];
	const lastAyahId = nextJuzAyahId - 1;
	return {
		first: findSurahAyahByAyahId(firstAyahId, data),
		firstAyahId,
		last: findSurahAyahByAyahId(lastAyahId, data),
		lastAyahId,
		...res
	};
}
//#endregion
//#region src/getRubAlHizbMetaByAyahId.ts
/**
* Finds the Juz, Hizb, and Rub-el-Hizb id for the given Ayah ID.
*
* @param ayahId - The Ayah ID to find the Juz, Hizb, and Hizb ID for.
* @param data - The Lists object containing HizbQuarterList.
* @returns An object containing the Juz, Hizb, and Hizb ID for the given Ayah ID.
*
* @category Hizb
*/
function getRubAlHizbMetaByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	return getRubAlHizbMeta(findRubAlHizbByAyahId(ayahId, data), data);
}
//#endregion
//#region src/getRukuMeta.ts
/**
* Retrieves metadata for a specific Ruku (section) of the Quran.
* @param rukuNum - The number of the Ruku to retrieve metadata for
* @param data - The Lists object for the riwaya.
* @returns {@link RukuMeta} An object containing metadata about the Ruku including:
*  - rukuNum: The Ruku number
*  - firstAyahId: The global Ayah ID of the first verse in this Ruku
*  - lastAyahId: The global Ayah ID of the last verse in this Ruku
*  - first: The Surah and Ayah numbers for the first verse
*  - last: The Surah and Ayah numbers for the last verse
* @throws Will throw an error if the provided Ruku number is invalid
*
* @category Manzil & Ruku
*/
function getRukuMeta(rukuNum, data) {
	checkValidRuku(rukuNum, data.meta);
	const { RukuList } = data;
	const [firstAyahId, nextRukuAyahId] = [RukuList[rukuNum], RukuList[rukuNum + 1]];
	const lastAyahId = nextRukuAyahId - 1;
	return {
		first: findSurahAyahByAyahId(firstAyahId, data),
		firstAyahId,
		last: findSurahAyahByAyahId(lastAyahId, data),
		lastAyahId,
		rukuNum
	};
}
//#endregion
//#region src/getSurahMeta.ts
/**
* Gets the metadata for the specified Surah.
*
* @param surahNum - The Surah to get the metadata for.
* @param data - The Lists object containing SurahList.
* @returns The metadata for the specified Surah.
*
* @category Surah & Ayah
*/
function getSurahMeta(surahNum, data) {
	const [firstAyahId, ayahCount, surahOrder, rukuCount, name, isMeccan] = getSurahInfo(surahNum, data);
	const lastAyahId = firstAyahId + ayahCount - 1;
	return {
		ayahCount,
		first: [surahNum, 1],
		firstAyahId,
		isMeccan,
		last: [surahNum, ayahCount],
		lastAyahId,
		name,
		rukuCount,
		surahNum,
		surahOrder
	};
}
//#endregion
//#region src/getThumunAlHizb.ts
/**
* Retrieves the basic metadata for a specific Eighth (thumun' al-hizb) of the Quran.
*
* @param eighthIndex - The index of the Eighth (thumun' al-hizb) to retrieve metadata for, where 1 is the first quarter.
* @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
*
* @category Hizb
*/
function getThumunAlHizb(eighthIndex) {
	return {
		...getRubAlHizb(Math.floor((eighthIndex - 1) / 2) + 1),
		thumunAlHizbId: eighthIndex
	};
}
//#endregion
//#region src/getThumunAlHizbByAyahId.ts
/**
* Finds the Juz, Hizb, Rub-el-Hizb id and thuumun-el-Hizb id for the given Ayah ID.
*
* @param ayahId - The Ayah ID to find the Juz, Hizb, and Hizb ID for.
* @param data - The riwaya. Defaults to "Qalun" if not provided.
* @returns An object containing the Juz, Hizb, Hizb ID and thuumun-el-Hizb id for the given Ayah ID.
*
* @category Hizb
*/
function getThumunAlHizbByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	return getThumunAlHizb(findThumunAlHizbByAyahId(ayahId, data));
}
//#endregion
//#region src/getThumunAlHizbMeta.ts
/**
* Retrieves the metadata for a specific quarter (rub' al-hizb) of the Quran.
*
* @param eighthIndex - The index of the Eighth (thumun' al-hizb) to retrieve metadata for, where 1 is the first quarter.
* @param data - The Lists object for the riwaya.
* @returns An object containing the metadata for the specified quarter, including the juz' (part), hizb (section), and the quarter (rub' al-hizb) index.
*
* @category Hizb
*/
function getThumunAlHizbMeta(eighthIndex, data) {
	const res = getThumunAlHizb(eighthIndex);
	const { HizbEighthList } = data;
	if (!HizbEighthList) throw new Error(`Riwaya ${data.meta.riwayaName} does not have Hizb Eighth List data.`);
	const [firstAyahId, nextJuzAyahId] = [HizbEighthList[eighthIndex], HizbEighthList[eighthIndex + 1]];
	const lastAyahId = nextJuzAyahId - 1;
	return {
		first: findSurahAyahByAyahId(firstAyahId, data),
		firstAyahId,
		last: findSurahAyahByAyahId(lastAyahId, data),
		lastAyahId,
		...res
	};
}
//#endregion
//#region src/prevAyah.ts
function prevAyah(surah, ayah, data, { wrap = true } = {}) {
	checkValidSurah(surah, data.meta);
	const ayahId = findAyahIdBySurah(surah, ayah, data);
	if (ayahId === 1) return wrap ? findSurahAyahByAyahId(data.meta.numAyahs, data) : void 0;
	return findSurahAyahByAyahId(ayahId - 1, data);
}
//#endregion
//#region src/nextAyah.ts
function nextAyah(surah, ayah, data, { wrap = true } = {}) {
	checkValidSurah(surah, data.meta);
	const ayahId = findAyahIdBySurah(surah, ayah, data);
	if (ayahId === data.meta.numAyahs) return wrap ? findSurahAyahByAyahId(1, data) : void 0;
	return findSurahAyahByAyahId(ayahId + 1, data);
}
//#endregion
//#region src/isAyahJuzFirst.ts
/**
* Returns the Juz (part) number that the given Ayah (verse) belongs to.
*
*
* @param ayahId - The Ayah Id (verse) number.
* @param data - The Lists object for the riwaya.
* @returns The Juz (part) number that the given Ayah belongs to. Returns Positive number if ayah is first ayah of juz, number is juz number
*
* @category Juz
*/
function isAyahJuzFirst(ayahId, data) {
	const { JuzList, meta } = data;
	checkValidAyahId(ayahId, meta);
	return binarySearch(JuzList, ayahId);
}
//#endregion
//#region src/isAyahPageFirst.ts
/**
* Determines if the given ayah is the first ayah of a juz.
*
* @param ayahId - The ayah id .
* @param data - The Lists object for the riwaya.
* @returns The page number if the ayah is the first ayah of the page, otherwise -1.
*
* @category Page
*/
function isAyahPageFirst(ayahId, data) {
	const { PageList, meta } = data;
	checkValidAyahId(ayahId, meta);
	return binarySearch(PageList, ayahId);
}
//#endregion
//#region src/isSurahAyahJuzFirst.ts
/**
* Determines if a given Surah and Ayah combination marks the beginning of a Juz.
*
* @param surah - The Surah number to check
* @param ayah - The Ayah number within the Surah to check
* @param data - The Lists object for the riwaya.
* @returns The Juz number if the combination marks the start of a Juz, -1 otherwise
* @throws Error When the provided Surah number is invalid
*
* @example
* ```typescript
* isSurahAyahJuzFirst(2, 142, HafsLists) // Returns 2
* isSurahAyahJuzFirst(2, 143, HafsLists) // Returns -1
* ```
*
* @category Juz
*/
function isSurahAyahJuzFirst(surah, ayah, data) {
	const { JuzList, meta } = data;
	checkValidSurah(surah, meta);
	return binarySearch(JuzList, findAyahIdBySurah(surah, ayah, data));
}
//#endregion
//#region src/isSurahAyahPageFirst.ts
/**
* Determines if an ayah is the first ayah on its page in the Quran
* @param surah - The surah number (1-114)
* @param ayah - The ayah number within the surah
* @param data - The data for the riwaya.
* @returns The page number if the ayah is first on its page, -1 otherwise
* @throws Error If surah number is invalid
*
* @category Page
*/
function isSurahAyahPageFirst(surah, ayah, data) {
	const { PageList, meta } = data;
	checkValidSurah(surah, meta);
	return binarySearch(PageList, findAyahIdBySurah(surah, ayah, data));
}
//#endregion
//#region src/getThumunAlHizbMetaByAyahId.ts
/**
* Returns the thumun al-hizb containing the given ayah id, with its first and last ayah.
*
* @param ayahId - The ayah id.
* @param data - The Lists object of a riwaya that has thumun al-hizb data (Qalun).
* @returns Juz, hizb, rub' al-hizb and thumun al-hizb numbers plus the range of the thumun.
*
* @category Hizb
*/
function getThumunAlHizbMetaByAyahId(ayahId, data) {
	checkValidAyahId(ayahId, data.meta);
	return getThumunAlHizbMeta(findThumunAlHizbByAyahId(ayahId, data), data);
}
//#endregion
//#region src/surahStringParser.ts
/**
* Parses a string representation of a Surah number and converts it to a valid Surah type
* @param str - The string containing the Surah number to parse
* @returns The parsed Surah number as a Surah type
* @throws Error If the string cannot be parsed as a number or if the number is not a valid Surah number
*
* @category Parsing & Formatting
*/
function surahStringParser(str, isStrict = false, meta) {
	const surahX = isStrict ? Number(str.trim()) : Number.parseInt(str.trim(), 10);
	if (isNaN(surahX)) throw new TypeError("Error in surah format " + str);
	if (!isValidSurah(surahX, meta)) throw new Error("Error in surah number " + str);
	return surahX;
}
//#endregion
//#region src/ayahsInPart.ts
/** First ayah id of a list entry: SurahList entries are tuples, other lists hold ayah ids */
const start = (entry) => typeof entry === "number" ? entry : entry[0];
/**
* Returns the first and last ayah id of a part of the Quran (surah, juz, page, manzil, ruku,
* rub' al-hizb or thumun al-hizb).
*
* @param type - The kind of part
* @param num - The part number, starting at 1
* @param data - The Lists object for the riwaya
* @returns `[firstAyahId, lastAyahId]`
* @throws RangeError If `num` is outside the parts of that kind
* @throws Error If the riwaya has no data for that kind of part (e.g. thumun al-hizb in Hafs)
*
* @example
* ```ts
* getPartRange("juz", 30, HafsLists) // [5673, 6236]
* getPartRange("surah", 1, HafsLists) // [1, 7]
* ```
*
* @category Ranges & Iteration
*/
function getPartRange(type, num, data) {
	const listName = parts[type];
	if (!listName) throw new Error(`Invalid part type: ${type}`);
	const list = data[listName];
	if (!list) throw new Error(`${data.meta.riwayaName} has no ${type} data`);
	const count = list.length - 2;
	if (!Number.isInteger(num) || num < 1 || num > count) throw new RangeError(`${type} must be between 1 and ${count}`);
	return [start(list[num]), start(list[num + 1]) - 1];
}
/**
* Iterates over every ayah in a part of the Quran, in order.
*
* @param type - The kind of part
* @param num - The part number, starting at 1
* @param data - The Lists object for the riwaya
* @yields `[surah, ayah]` for every ayah of the part
* @throws RangeError If `num` is outside the parts of that kind
*
* @example
* ```ts
* for (const [surah, ayah] of ayahsInPart("page", 604, HafsLists)) {
*   console.log(`${surah}:${ayah}`) // 112:1 ... 114:6
* }
* const ayahs = [...ayahsInPart("ruku", 1, HafsLists)]
* ```
*
* @category Ranges & Iteration
*/
function* ayahsInPart(type, num, data) {
	const [first, last] = getPartRange(type, num, data);
	let [surah, ayah] = findSurahAyahByAyahId(first, data);
	let surahEnd = data.SurahList[surah + 1][0] - 1;
	for (let ayahId = first; ayahId <= last; ayahId++) {
		if (ayahId > surahEnd) {
			surah = surah + 1;
			ayah = 1;
			surahEnd = data.SurahList[surah + 1][0] - 1;
		}
		yield [surah, ayah];
		ayah = ayah + 1;
	}
}
/**
* Iterates over every ayah on a mushaf page.
*
* @param page - Page number
* @param data - The Lists object for the riwaya
* @returns A generator of `[surah, ayah]` pairs
*
* @example
* ```ts
* [...ayahsInPage(1, HafsLists)] // [[1, 1], [1, 2], ..., [1, 7]]
* ```
*
* @category Ranges & Iteration
*/
function ayahsInPage(page, data) {
	return ayahsInPart("page", page, data);
}
/**
* Iterates over every ayah in a juz.
*
* @param juz - Juz number
* @param data - The Lists object for the riwaya
* @returns A generator of `[surah, ayah]` pairs
*
* @example
* ```ts
* const count = [...ayahsInJuz(30, HafsLists)].length // 564
* ```
*
* @category Ranges & Iteration
*/
function ayahsInJuz(juz, data) {
	return ayahsInPart("juz", juz, data);
}
//#endregion
//#region src/formatSurahAyah.ts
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
function formatSurahAyah(ref, separator = ":") {
	const [surah, ayah] = ref;
	if (typeof ayah === "number") return `${surah}${separator}${ayah}`;
	const [from, to] = ayah;
	return from === to ? `${surah}${separator}${from}` : `${surah}${separator}${from}-${to}`;
}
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
function formatAyahId(ayahId, data) {
	return formatSurahAyah(findSurahAyahByAyahId(ayahId, data));
}
//#endregion
//#region src/QuranRiwaya.ts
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
var QuranRiwaya = class QuranRiwaya {
	#riwaya;
	#meta;
	#data;
	constructor(rData) {
		this.#riwaya = rData.meta.riwayaName;
		this.#meta = rData.meta;
		this.#data = rData;
	}
	/**
	* Create a QuranRiwaya instance with the specified riwaya, metadata, and lists
	* @param rData - The Lists object for this riwaya
	*/
	static create(rData) {
		return new QuranRiwaya(rData);
	}
	/**
	* Gets the metadata for the specified Surah
	*/
	getSurahMeta(surahNum) {
		return getSurahMeta(surahNum, this.#data);
	}
	ayahStringSplitter(str, isStrict = true) {
		return ayahStringSplitter(str, isStrict, this.#data);
	}
	/**
	* Gets the surah info array [firstAyahId, ayahCount, surahOrder, rukuCount, name, isMeccan]
	*/
	getSurahInfo(surah) {
		return getSurahInfo(surah, this.#data);
	}
	/**
	* Gets the count of ayahs in a surah
	*/
	getAyahCountInSurah(surah) {
		return getAyahCountInSurah(surah, this.#data);
	}
	/**
	* Finds the surah number for a given ayah ID
	*/
	findSurahByAyahId(ayahId) {
		return findSurahByAyahId(ayahId, this.#data);
	}
	/**
	* Finds the [surah, ayah] tuple for a given ayah ID
	*/
	findSurahAyahByAyahId(ayahId) {
		return findSurahAyahByAyahId(ayahId, this.#data);
	}
	/**
	* Finds the ayah ID for a given surah and ayah number
	*/
	findAyahIdBySurah(surah, ayah) {
		return findAyahIdBySurah(surah, ayah, this.#data);
	}
	/**
	* Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks, or `null` when the riwaya has no such data
	*/
	generatePartBlocks(type) {
		return generatePartBlocks(type, this.#data);
	}
	/**
	* Returns the raw boundary list for a kind of part
	*/
	getList(type) {
		return getList(type, this.#data);
	}
	/**
	* Returns the parts of a kind as `{ startAyahId, ayahCount }` blocks
	*/
	getListNormalised(type) {
		return getListNormalised(type, this.#data);
	}
	nextAyah(surah, ayah, options = {}) {
		return nextAyah(surah, ayah, this.#data, options);
	}
	prevAyah(surah, ayah, options = {}) {
		return prevAyah(surah, ayah, this.#data, options);
	}
	/**
	* Formats an ayah id as a `"surah:ayah"` reference
	*/
	formatAyahId(ayahId) {
		return formatAyahId(ayahId, this.#data);
	}
	/**
	* Returns `[firstAyahId, lastAyahId]` of a surah, juz, page, manzil, ruku, rub' al-hizb or thumun al-hizb
	*/
	getPartRange(type, num) {
		return getPartRange(type, num, this.#data);
	}
	/**
	* Iterates over every `[surah, ayah]` in a part of the Quran
	*/
	ayahsInPart(type, num) {
		return ayahsInPart(type, num, this.#data);
	}
	/**
	* Iterates over every `[surah, ayah]` on a page
	*/
	ayahsInPage(page) {
		return ayahsInPage(page, this.#data);
	}
	/**
	* Iterates over every `[surah, ayah]` in a juz
	*/
	ayahsInJuz(juz) {
		return ayahsInJuz(juz, this.#data);
	}
	/**
	* Finds the juz number for a given surah and ayah
	*/
	findJuz(surah, ayah = 1) {
		return findJuz(surah, ayah, this.#data);
	}
	/**
	* Finds the juz number for a given ayah ID
	*/
	findJuzByAyahId(ayahId) {
		return findJuzByAyahId(ayahId, this.#data);
	}
	/**
	* Finds the page number for a given surah and ayah
	*/
	findPage(surah, ayah = 1) {
		return findPage(surah, ayah, this.#data);
	}
	/**
	* Finds the page number for a given ayah ID
	*/
	findPageByAyahId(ayahId) {
		return findPageByAyahId(ayahId, this.#data);
	}
	/**
	* Old spelling of {@link QuranRiwaya.findPageByAyahId}.
	*
	* @deprecated Use {@link QuranRiwaya.findPageByAyahId}.
	*/
	findPagebyAyahId(ayahId) {
		return findPageByAyahId(ayahId, this.#data);
	}
	/**
	* Gets metadata for a specific page
	*/
	getPageMeta(pageNum) {
		return getPageMeta(pageNum, this.#data);
	}
	/**
	* Finds the manzil number for a given surah and ayah
	*/
	findManzil(surah, ayah = 1) {
		return findManzil(surah, ayah, this.#data);
	}
	/**
	* Finds the manzil number for a given ayah ID
	*/
	findManzilByAyahId(ayahId) {
		return findManzilByAyahId(ayahId, this.#data);
	}
	/**
	* Gets metadata for a specific manzil
	*/
	getManzilMeta(manzilNum) {
		return getManzilMeta(manzilNum, this.#data);
	}
	/**
	* Finds the ruku number for a given ayah ID
	*/
	findRukuByAyahId(ayahId) {
		return findRukuByAyahId(ayahId, this.#data);
	}
	/**
	* Gets metadata for a specific ruku
	*/
	getRukuMeta(rukuNum) {
		return getRukuMeta(rukuNum, this.#data);
	}
	/**
	* Gets metadata for a specific juz
	*/
	getJuzMeta(juzNum) {
		return getJuzMeta(juzNum, this.#data);
	}
	/**
	* Finds juz metadata for a given surah and ayah
	*/
	findJuzMetaBySurah(surah, ayah = 1) {
		return findJuzMetaBySurah(surah, ayah, this.#data);
	}
	/**
	* Finds juz and calculates shift between juz start and surah start
	*/
	findJuzAndShift(surah, ayah) {
		return findJuzAndShift(surah, ayah, this.#data);
	}
	/**
	* Finds juz and shift for a given ayah ID
	*/
	findJuzAndShiftByAyahId(ayahId) {
		return findJuzAndShiftByAyahId(ayahId, this.#data);
	}
	/**
	* Finds the RubAlHizb for a given surah and ayah
	*/
	findRubAlHizb(surah, ayah = 1) {
		return findRubAlHizb(surah, ayah, this.#data);
	}
	/**
	* Finds the RubAlHizb ID for a given ayah ID
	*/
	findRubAlHizbByAyahId(ayahId) {
		return findRubAlHizbByAyahId(ayahId, this.#data);
	}
	/**
	* Gets RubAlHizb data (juz, hizb, etc.) for a given ayah ID
	*/
	getRubAlHizbByAyahId(ayahId) {
		return getRubAlHizbByAyahId(ayahId, this.#data);
	}
	/**
	* Gets RubAlHizb data (juz, hizb, etc.) for a given ayah ID
	*/
	getRubAlHizb(quarterIndex) {
		return getRubAlHizb(quarterIndex);
	}
	/**
	* Gets complete RubAlHizb metadata for a given ayah ID
	*/
	getRubAlHizbMetaByAyahId(ayahId) {
		return getRubAlHizbMetaByAyahId(ayahId, this.#data);
	}
	/**
	* Gets metadata for a specific RubAlHizb
	*/
	getRubAlHizbMeta(quarterIndex) {
		return getRubAlHizbMeta(quarterIndex, this.#data);
	}
	/**
	* Finds the ThumunAlHizb ID for a given ayah ID
	*/
	findThumunAlHizbByAyahId(ayahId) {
		return findThumunAlHizbByAyahId(ayahId, this.#data);
	}
	/**
	* Finds the ThumunAlHizb ID for a given surah and ayah
	*/
	findThumunAlHizb(surah, ayah = 1) {
		return findThumunAlHizb(surah, ayah, this.#data);
	}
	/**
	* Gets metadata for a specific ThumunAlHizb
	*/
	getThumunAlHizbMeta(eighthIndex) {
		return getThumunAlHizbMeta(eighthIndex, this.#data);
	}
	/**
	* Gets juz, hizb, quarter and eighth numbers for a given ayah ID
	*/
	getThumunAlHizbByAyahId(ayahId) {
		return getThumunAlHizbByAyahId(ayahId, this.#data);
	}
	/**
	* Gets the ThumunAlHizb containing an ayah ID, with its first and last ayah
	*/
	getThumunAlHizbMetaByAyahId(ayahId) {
		return getThumunAlHizbMetaByAyahId(ayahId, this.#data);
	}
	/**
	* Gets juz, hizb, quarter and eighth numbers for a ThumunAlHizb ID
	*/
	getThumunAlHizb(eighthIndex) {
		return getThumunAlHizb(eighthIndex);
	}
	/**
	* Gets comprehensive metadata for a specific ayah
	*/
	getAyahMeta(ayahId) {
		return getAyahMeta(ayahId, this.#data);
	}
	/**
	* Gets metadata for all ayahs in a surah
	*/
	getAyahMetasForSurah(surahNumber) {
		return getAyahMetasForSurah(surahNumber, this.#data);
	}
	/**
	* Finds the range of ayahs around a given ayah
	*/
	findRangeAroundAyah(ayahId, mode) {
		return findRangeAroundAyah(ayahId, mode, this.#data);
	}
	/**
	* Finds the range of ayahs around a given surah and ayah
	*/
	findRangeAroundSurahAyah(surah, ayah, mode) {
		return findRangeAroundSurahAyah(surah, ayah, mode, this.#data);
	}
	/**
	* Checks if an ayah is the first ayah of a juz
	*/
	isAyahJuzFirst(ayahId) {
		return isAyahJuzFirst(ayahId, this.#data);
	}
	/**
	* Checks if an ayah is the first ayah of a page
	*/
	isAyahPageFirst(ayahId) {
		return isAyahPageFirst(ayahId, this.#data);
	}
	/**
	* Checks if a surah-ayah combination is the first ayah of a juz
	*/
	isSurahAyahJuzFirst(surah, ayah) {
		return isSurahAyahJuzFirst(surah, ayah, this.#data);
	}
	/**
	* Checks if a surah-ayah combination is the first ayah of a page
	*/
	isSurahAyahPageFirst(surah, ayah) {
		return isSurahAyahPageFirst(surah, ayah, this.#data);
	}
	isValidAyahId(x) {
		return isValidAyahId(x, this.#meta);
	}
	isValidPage(x) {
		return isValidPage(x, this.#meta);
	}
	isValidSurah(x) {
		return isValidSurah(x, this.#meta);
	}
	isValidJuz(x) {
		return isValidJuz(x, this.#meta);
	}
	isValidRuku(x) {
		return isValidRuku(x, this.#meta);
	}
	isValidSurahAyah(x) {
		return isValidSurahAyah(x, this.#data);
	}
	isValidManzil(x) {
		return isValidManzil(x, this.#meta);
	}
	isValidHizb(x) {
		return isValidHizb(x, this.#meta);
	}
	isValidRubAlHizb(x) {
		return isValidRubAlHizb(x, this.#data);
	}
	static isValidAyahNo(x) {
		return isValidAyahNo(x);
	}
	surahStringParser(str, isStrict = false) {
		return surahStringParser(str, isStrict, this.#meta);
	}
	static string2NumberSplitter(str) {
		return string2NumberSplitter(str);
	}
	/**
	* Gets the riwaya name
	*/
	get riwayaName() {
		return this.#riwaya;
	}
	/**
	* Gets the metadata for this riwaya
	*/
	get meta() {
		return this.#meta;
	}
	/**
	* Gets the raw lists (SurahList, JuzList, PageList, ...) for this riwaya
	*/
	get lists() {
		return this.#data;
	}
};
//#endregion
//#region src/convert/ayahMapData.ts
/** Number of ayahs in every surah in Hafs (index 0 unused) */
const hafsAyahCounts = [
	0,
	7,
	286,
	200,
	176,
	120,
	165,
	206,
	75,
	129,
	109,
	123,
	111,
	43,
	52,
	99,
	128,
	111,
	110,
	98,
	135,
	112,
	78,
	118,
	64,
	77,
	227,
	93,
	88,
	69,
	60,
	34,
	30,
	73,
	54,
	45,
	83,
	182,
	88,
	75,
	85,
	54,
	53,
	89,
	59,
	37,
	35,
	38,
	29,
	18,
	45,
	60,
	49,
	62,
	55,
	78,
	96,
	29,
	22,
	24,
	13,
	14,
	11,
	11,
	18,
	12,
	12,
	30,
	52,
	52,
	44,
	28,
	28,
	20,
	56,
	40,
	31,
	50,
	40,
	46,
	42,
	29,
	19,
	36,
	25,
	22,
	17,
	19,
	26,
	30,
	20,
	15,
	21,
	11,
	8,
	8,
	19,
	5,
	8,
	8,
	11,
	11,
	8,
	3,
	9,
	5,
	4,
	7,
	3,
	6,
	3,
	5,
	4,
	5,
	6
];
/**
* Per riwaya and surah: [removed Hafs ayah starts, added boundaries as [hafsAyah, hafsWordIndex]].
* Surahs that split exactly like Hafs are omitted.
*/
const ayahBoundaryDiffs = {
	Bazzi: {
		2: [[
			2,
			198,
			220
		], [[219, 17], [255, 7]]],
		3: [[2, 49], [[4, 6], [92, 7]]],
		4: [[45], []],
		5: [[], [[1, 5], [15, 16]]],
		6: [[67], [
			[1, 9],
			[73, 10],
			[161, 7]
		]],
		7: [[2, 30], [[38, 34], [137, 18]]],
		8: [[], [[42, 21]]],
		9: [[], [[70, 10]]],
		11: [[
			55,
			83,
			119,
			122
		], [[82, 11], [86, 7]]],
		13: [[24], [[5, 11], [16, 28]]],
		14: [[20], [
			[1, 10],
			[5, 11],
			[9, 10]
		]],
		17: [[108], []],
		18: [[
			33,
			85,
			86,
			90,
			93,
			104
		], [[86, 13]]],
		19: [[2], [[41, 4], [75, 9]]],
		20: [[
			2,
			42,
			79,
			89,
			93,
			107
		], [
			[39, 19],
			[86, 6],
			[88, 11],
			[123, 11],
			[131, 12]
		]],
		21: [[67], []],
		22: [[20, 21], [[78, 20]]],
		23: [[], [[45, 5]]],
		24: [[37, 44], []],
		26: [[2, 211], [[49, 14]]],
		27: [[], [[33, 7], [44, 17]]],
		28: [[2], [[23, 10]]],
		29: [[2], [[29, 5]]],
		30: [[2, 3], [[4, 3]]],
		31: [[2], []],
		32: [[2], [[10, 9]]],
		36: [[2], []],
		38: [[2, 85], []],
		39: [[
			12,
			15,
			18,
			37,
			40
		], [[3, 25], [20, 14]]],
		40: [[
			2,
			72,
			74
		], [[18, 8], [72, 2]]],
		41: [[2], []],
		42: [[
			2,
			3,
			33
		], []],
		43: [[2], [[52, 8]]],
		44: [[
			2,
			35,
			44
		], []],
		45: [[2], []],
		46: [[2], []],
		47: [[], [[4, 20]]],
		52: [[2, 14], []],
		53: [[29], []],
		55: [[2, 11], [[35, 5]]],
		56: [[
			23,
			26,
			43
		], [
			[8, 2],
			[9, 2],
			[18, 2],
			[27, 2],
			[41, 2],
			[47, 2]
		]],
		57: [[14], []],
		58: [[21], []],
		67: [[], [[9, 5]]],
		69: [[2], [[25, 5]]],
		71: [[24], [
			[23, 9],
			[24, 3],
			[25, 5]
		]],
		72: [[], [[22, 7]]],
		73: [[2], [[15, 4]]],
		74: [[42], []],
		75: [[17], []],
		78: [[], [[40, 4]]],
		79: [[38], []],
		89: [[30], [
			[15, 8],
			[16, 7],
			[23, 3]
		]],
		96: [[], [[15, 4]]],
		97: [[], [[3, 2]]],
		99: [[], [[6, 4]]],
		101: [[2], []],
		106: [[], [[4, 4]]],
		107: [[7], []],
		112: [[], [[3, 2]]],
		114: [[], [[4, 3]]]
	},
	Douri: {
		1: [[1], [[7, 4]]],
		2: [[
			2,
			198,
			220
		], [[219, 17], [257, 9]]],
		3: [[2, 49], [[4, 6], [92, 7]]],
		4: [[45], []],
		5: [[], [[1, 5], [15, 16]]],
		6: [[67], [
			[1, 9],
			[73, 10],
			[161, 7]
		]],
		7: [[2, 30], [[38, 34], [137, 18]]],
		8: [[], [[42, 21]]],
		9: [[], [[70, 10]]],
		11: [[55, 119], [[86, 7]]],
		13: [[24], [[5, 11], [16, 28]]],
		14: [[25], [
			[1, 10],
			[5, 11],
			[9, 10]
		]],
		17: [[108], []],
		18: [[
			33,
			85,
			86,
			90,
			93,
			104
		], [[86, 13]]],
		19: [[2], [[75, 9]]],
		20: [[
			2,
			42,
			79,
			89,
			93,
			107
		], [
			[39, 19],
			[86, 6],
			[88, 11],
			[123, 11],
			[131, 12]
		]],
		21: [[67], []],
		22: [[20, 21], []],
		23: [[], [[45, 5]]],
		24: [[37, 44], []],
		26: [[2], [[49, 14]]],
		27: [[], [[33, 7], [44, 17]]],
		28: [[2], [[23, 10]]],
		29: [[2], [[29, 5]]],
		30: [[2], [[55, 5]]],
		31: [[2], []],
		32: [[2], [[10, 9]]],
		36: [[2], []],
		38: [[2, 85], []],
		39: [[
			12,
			15,
			18,
			37,
			40
		], [[3, 25], [20, 14]]],
		40: [[
			2,
			72,
			74
		], [[18, 8], [72, 2]]],
		41: [[2], []],
		42: [[
			2,
			3,
			33
		], []],
		43: [[2], [[52, 8]]],
		44: [[
			2,
			35,
			46
		], []],
		45: [[2], []],
		46: [[2], []],
		47: [[], [[4, 20]]],
		52: [[2, 14], []],
		53: [[29], []],
		55: [[2, 4], [[35, 5]]],
		56: [[26], [
			[8, 2],
			[9, 2],
			[27, 2],
			[41, 2]
		]],
		57: [[14], []],
		65: [[3], [[10, 9]]],
		69: [[2], [[25, 5]]],
		71: [[24], [
			[23, 9],
			[24, 3],
			[25, 5]
		]],
		75: [[17], []],
		79: [[38], []],
		86: [[16], []],
		89: [[30], [
			[15, 8],
			[16, 7],
			[23, 3]
		]],
		91: [[], [[14, 2]]],
		96: [[], [[15, 4]]],
		101: [[2], []],
		106: [[], [[4, 4]]],
		107: [[7], []]
	},
	Qalun: {
		1: [[1], [[7, 4]]],
		2: [[2, 201], [[255, 7]]],
		3: [[2, 49], [[4, 6], [92, 7]]],
		4: [[45], []],
		5: [[], [[1, 5], [15, 16]]],
		6: [[67], [
			[1, 9],
			[73, 10],
			[161, 7]
		]],
		7: [[2, 30], [[38, 34], [137, 18]]],
		8: [[], [[42, 21]]],
		9: [[], [[70, 10]]],
		11: [[
			55,
			83,
			119,
			122
		], [[82, 11], [86, 7]]],
		13: [[24], [[5, 11], [16, 28]]],
		14: [[20], [
			[1, 10],
			[5, 11],
			[9, 10]
		]],
		17: [[108], []],
		18: [[
			24,
			36,
			86,
			90,
			93,
			104
		], [[22, 22]]],
		19: [[2], [[41, 4], [75, 9]]],
		20: [[
			2,
			42,
			79,
			88,
			93,
			107
		], [
			[39, 19],
			[86, 13],
			[89, 6],
			[123, 11],
			[131, 12]
		]],
		21: [[67], []],
		22: [[20, 21], []],
		23: [[], [[45, 5]]],
		24: [[37, 44], []],
		26: [[2, 211], [[49, 14]]],
		27: [[], [[33, 7], [44, 17]]],
		28: [[2], [[23, 10]]],
		29: [[2], [[29, 5]]],
		30: [[2, 3], [[4, 3]]],
		31: [[2], []],
		32: [[2], [[10, 9]]],
		35: [[], [[43, 21]]],
		36: [[2], []],
		38: [[2, 85], []],
		39: [[
			12,
			15,
			37,
			40
		], [[3, 25]]],
		40: [[
			2,
			54,
			74
		], [[18, 8], [58, 4]]],
		41: [[2], []],
		42: [[
			2,
			3,
			33
		], []],
		43: [[2], [[52, 8]]],
		44: [[
			2,
			35,
			44
		], []],
		45: [[2], []],
		46: [[2], []],
		47: [[], [[4, 20]]],
		52: [[2, 14], []],
		53: [[29], []],
		55: [[2, 4], [[35, 5]]],
		56: [[23, 50], [
			[8, 2],
			[9, 2],
			[18, 2],
			[41, 2],
			[50, 1]
		]],
		57: [[14], []],
		58: [[21], []],
		67: [[], [[9, 5]]],
		69: [[2], [[25, 5]]],
		71: [[], [[23, 9], [25, 5]]],
		73: [[2, 18], []],
		74: [[41], []],
		75: [[17], []],
		79: [[38], []],
		89: [[30], [
			[15, 8],
			[16, 7],
			[23, 3]
		]],
		96: [[], [[15, 4]]],
		99: [[], [[6, 4]]],
		101: [[2], []],
		103: [[2], [[3, 7]]],
		106: [[], [[4, 4]]],
		107: [[7], []]
	},
	Qunbul: {
		2: [[
			2,
			198,
			220
		], [[219, 17], [255, 7]]],
		3: [[2, 49], [[4, 6], [92, 7]]],
		4: [[45], []],
		5: [[], [[1, 5], [15, 16]]],
		6: [[67], [
			[1, 9],
			[73, 10],
			[161, 7]
		]],
		7: [[2, 30], [[38, 34], [137, 18]]],
		8: [[], [[42, 21]]],
		9: [[], [[70, 10]]],
		11: [[
			55,
			83,
			119,
			122
		], [[82, 11], [86, 7]]],
		13: [[24], [[5, 11], [16, 28]]],
		14: [[20], [
			[1, 10],
			[5, 11],
			[9, 10]
		]],
		17: [[108], []],
		18: [[
			33,
			85,
			86,
			90,
			93,
			104
		], [[86, 13]]],
		19: [[2], [[41, 4], [75, 9]]],
		20: [[
			2,
			42,
			79,
			89,
			93,
			107
		], [
			[39, 19],
			[86, 6],
			[88, 11],
			[123, 11],
			[131, 12]
		]],
		21: [[67], []],
		22: [[20, 21], [[78, 20]]],
		23: [[], [[45, 5]]],
		24: [[37, 44], []],
		26: [[2, 211], [[49, 14]]],
		27: [[], [[33, 7], [44, 17]]],
		28: [[2], [[23, 10]]],
		29: [[2], [[29, 5]]],
		30: [[2, 3], [[4, 3]]],
		31: [[2], []],
		32: [[2], [[10, 9]]],
		36: [[2], []],
		38: [[2, 85], []],
		39: [[
			12,
			15,
			18,
			37,
			40
		], [[3, 25], [20, 14]]],
		40: [[
			2,
			72,
			74
		], [[18, 8], [72, 2]]],
		41: [[2], []],
		42: [[
			2,
			3,
			33
		], []],
		43: [[2], [[52, 8]]],
		44: [[
			2,
			35,
			44
		], []],
		45: [[2], []],
		46: [[2], []],
		47: [[], [[4, 20]]],
		52: [[2, 14], []],
		53: [[29], []],
		55: [[2, 11], [[35, 5]]],
		56: [[
			23,
			26,
			43
		], [
			[8, 2],
			[9, 2],
			[18, 2],
			[27, 2],
			[41, 2],
			[47, 2]
		]],
		57: [[14], []],
		58: [[21], []],
		67: [[], [[9, 5]]],
		69: [[2], [[25, 5]]],
		71: [[24], [
			[23, 9],
			[24, 3],
			[25, 5]
		]],
		72: [[], [[22, 7]]],
		73: [[2], [[15, 4]]],
		74: [[42], []],
		75: [[17], []],
		78: [[], [[40, 4]]],
		79: [[38], []],
		89: [[30], [
			[15, 8],
			[16, 7],
			[23, 3]
		]],
		96: [[], [[15, 4]]],
		97: [[], [[3, 2]]],
		99: [[], [[6, 4]]],
		101: [[2], []],
		106: [[], [[4, 4]]],
		107: [[7], []],
		112: [[], [[3, 2]]],
		114: [[], [[4, 3]]]
	},
	Shuba: {},
	Sousi: {
		1: [[1], [[7, 4]]],
		2: [[
			2,
			198,
			220
		], [[219, 17], [257, 9]]],
		3: [[2, 49], [[4, 6], [92, 7]]],
		4: [[45], []],
		5: [[], [[1, 5], [15, 16]]],
		6: [[67], [
			[1, 9],
			[73, 10],
			[161, 7]
		]],
		7: [[2, 30], [[38, 34], [137, 18]]],
		8: [[], [[42, 21]]],
		9: [[], [[70, 10]]],
		11: [[55, 119], [[86, 7]]],
		13: [[24], [[5, 11], [16, 28]]],
		14: [[25], [
			[1, 10],
			[5, 11],
			[9, 10]
		]],
		17: [[108], []],
		18: [[
			33,
			85,
			86,
			90,
			93,
			104
		], [[86, 13]]],
		19: [[2], [[75, 9]]],
		20: [[
			2,
			42,
			79,
			89,
			93,
			107
		], [
			[39, 19],
			[86, 6],
			[88, 11],
			[123, 11],
			[131, 12]
		]],
		21: [[67], []],
		22: [[20, 21], []],
		23: [[], [[45, 5]]],
		24: [[37, 44], []],
		26: [[2], [[49, 14]]],
		27: [[], [[33, 7], [44, 17]]],
		28: [[2], [[23, 10]]],
		29: [[2], [[29, 5]]],
		30: [[2], [[55, 5]]],
		31: [[2], []],
		32: [[2], [[10, 9]]],
		36: [[2], []],
		38: [[2, 85], []],
		39: [[
			12,
			15,
			18,
			37,
			40
		], [[3, 25], [20, 14]]],
		40: [[
			2,
			72,
			74
		], [[18, 8], [72, 2]]],
		41: [[2], []],
		42: [[
			2,
			3,
			33
		], []],
		43: [[2], [[52, 8]]],
		44: [[
			2,
			35,
			46
		], []],
		45: [[2], []],
		46: [[2], []],
		47: [[], [[4, 20]]],
		52: [[2, 14], []],
		53: [[29], []],
		55: [[2, 4], [[35, 5]]],
		56: [[26], [
			[8, 2],
			[9, 2],
			[27, 2],
			[41, 2]
		]],
		57: [[14], []],
		65: [[3], [[10, 9]]],
		69: [[2], [[25, 5]]],
		71: [[24], [
			[23, 9],
			[24, 3],
			[25, 5]
		]],
		75: [[17], []],
		79: [[38], []],
		86: [[16], []],
		89: [[30], [
			[15, 8],
			[16, 7],
			[23, 3]
		]],
		91: [[], [[14, 2]]],
		96: [[], [[15, 4]]],
		101: [[2], []],
		106: [[], [[4, 4]]],
		107: [[7], []]
	},
	Warsh: {
		1: [[1], [[7, 4]]],
		2: [[2, 201], [[255, 7]]],
		3: [[2, 49], [[4, 6], [92, 7]]],
		4: [[45], []],
		5: [[], [[1, 5], [15, 16]]],
		6: [[67], [
			[1, 9],
			[73, 10],
			[161, 7]
		]],
		7: [[2, 30], [[38, 34], [137, 18]]],
		8: [[], [[42, 21]]],
		9: [[], [[70, 10]]],
		11: [[
			55,
			83,
			119,
			122
		], [[82, 11], [86, 7]]],
		13: [[24], [[5, 11], [16, 28]]],
		14: [[20], [
			[1, 10],
			[5, 11],
			[9, 10]
		]],
		17: [[108], []],
		18: [[
			24,
			36,
			86,
			90,
			93,
			104
		], [[22, 22]]],
		19: [[2], [[41, 4], [75, 9]]],
		20: [[
			2,
			42,
			79,
			88,
			93,
			107
		], [
			[39, 19],
			[86, 13],
			[89, 6],
			[123, 11],
			[131, 12]
		]],
		21: [[67], []],
		22: [[20, 21], []],
		23: [[], [[45, 5]]],
		24: [[37, 44], []],
		26: [[2, 211], [[49, 14]]],
		27: [[], [[33, 7], [44, 17]]],
		28: [[2], [[23, 10]]],
		29: [[2], [[29, 5]]],
		30: [[2, 3], [[4, 3]]],
		31: [[2], []],
		32: [[2], [[10, 9]]],
		35: [[], [[43, 21]]],
		36: [[2], []],
		38: [[2, 85], []],
		39: [[
			12,
			15,
			37,
			40
		], [[3, 25]]],
		40: [[
			2,
			54,
			74
		], [[18, 8], [58, 4]]],
		41: [[2], []],
		42: [[
			2,
			3,
			33
		], []],
		43: [[2], [[52, 8]]],
		44: [[
			2,
			35,
			44
		], []],
		45: [[2], []],
		46: [[2], []],
		47: [[], [[4, 20]]],
		52: [[2, 14], []],
		53: [[29], []],
		55: [[2, 4], [[35, 5]]],
		56: [[23, 50], [
			[8, 2],
			[9, 2],
			[18, 2],
			[41, 2],
			[50, 1]
		]],
		57: [[14], []],
		58: [[21], []],
		67: [[], [[9, 5]]],
		69: [[2], [[25, 5]]],
		71: [[], [[23, 9], [25, 5]]],
		73: [[2, 18], []],
		74: [[41], []],
		75: [[17], []],
		79: [[38], []],
		89: [[30], [
			[15, 8],
			[16, 7],
			[23, 3]
		]],
		96: [[], [[15, 4]]],
		99: [[], [[6, 4]]],
		101: [[2], []],
		103: [[2], [[3, 7]]],
		106: [[], [[4, 4]]],
		107: [[7], []]
	}
};
//#endregion
//#region src/convert/convertAyah.ts
const cache = /* @__PURE__ */ new Map();
const compare = (a, b) => a[0] - b[0] || a[1] - b[1];
/**
* Returns the ayah start positions of a surah in the given riwaya, in Hafs coordinates.
*/
function boundaries(riwaya, surah) {
	const key = `${riwaya}:${surah}`;
	const cached = cache.get(key);
	if (cached) return cached;
	const hafs = Array.from({ length: hafsAyahCounts[surah] }, (_, i) => [i + 1, 0]);
	const diff = riwaya === "Hafs" ? void 0 : ayahBoundaryDiffs[riwaya][surah];
	const result = diff ? [...hafs.filter(([a]) => !diff[0].includes(a)), ...diff[1]].sort(compare) : hafs;
	cache.set(key, result);
	return result;
}
/** Number of boundaries at or before `pos` (or strictly before it when `strict` is set) */
function countUpTo(list, pos, strict = false) {
	let lo = 0;
	let hi = list.length;
	while (lo < hi) {
		const mid = lo + hi >> 1;
		const cmp = compare(list[mid], pos);
		if (cmp < 0 || !strict && cmp === 0) lo = mid + 1;
		else hi = mid;
	}
	return lo;
}
function startOf(surah, ayah, from) {
	if (!Number.isInteger(surah) || surah < 1 || surah > 114) throw new RangeError(`Surah must be between 1 and 114`);
	const list = boundaries(from, surah);
	if (!Number.isInteger(ayah) || ayah < 1 || ayah > list.length) throw new RangeError(`Ayah must be between 1 and ${list.length} for surah ${surah} in ${from}`);
	return {
		index: ayah - 1,
		list
	};
}
/**
* Converts an ayah reference from one riwaya's numbering to another's.
*
* Riwayas follow different counting traditions (Kufi, Madani, Makki, Basri), so the same
* text can be numbered differently: `الم` is ayah 2:1 in Hafs but part of 2:1 together with
* Hafs 2:2 in Warsh. The result is the ayah in `to` that contains the first word of the
* given ayah. Surah numbers never change between riwayas.
*
* The basmala of Al-Fatiha, which only some riwayas count as an ayah, maps to the first ayah.
*
* @param surah - Surah number
* @param ayah - Ayah number in the `from` riwaya
* @param from - Riwaya the reference is written in
* @param to - Riwaya to convert to
* @returns The `[surah, ayah]` in the `to` riwaya
* @throws RangeError If the surah or ayah does not exist in the `from` riwaya
*
* @example
* ```ts
* convertAyah(2, 2, "Hafs", "Warsh") // [2, 1]
* convertAyah(2, 255, "Hafs", "Warsh") // [2, 253]
* convertAyah(1, 1, "Warsh", "Hafs") // [1, 2]
* ```
*
* @category Riwaya Conversion
*/
function convertAyah(surah, ayah, from, to) {
	const { list, index } = startOf(surah, ayah, from);
	if (from === to) return [surah, ayah];
	const n = countUpTo(boundaries(to, surah), list[index]);
	return [surah, Math.max(1, n)];
}
/**
* Converts an ayah to all ayahs of another riwaya that share any of its text.
*
* Where `to` splits the ayah into several, the result is a range; where both
* riwayas agree it is a single ayah, like {@link convertAyah}.
*
* @param surah - Surah number
* @param ayah - Ayah number in the `from` riwaya
* @param from - Riwaya the reference is written in
* @param to - Riwaya to convert to
* @returns `[surah, ayah]` or `[surah, [firstAyah, lastAyah]]` in the `to` riwaya
* @throws RangeError If the surah or ayah does not exist in the `from` riwaya
*
* @example
* ```ts
* convertAyahSpan(2, 1, "Warsh", "Hafs") // [2, [1, 2]]
* convertAyahSpan(1, 7, "Hafs", "Warsh") // [1, [6, 7]]
* convertAyahSpan(2, 3, "Hafs", "Warsh") // [2, 2]
* ```
*
* @category Riwaya Conversion
*/
function convertAyahSpan(surah, ayah, from, to) {
	const [, first] = convertAyah(surah, ayah, from, to);
	if (from === to) return [surah, first];
	const { list, index } = startOf(surah, ayah, from);
	const target = boundaries(to, surah);
	const last = index + 1 < list.length ? countUpTo(target, list[index + 1], true) : target.length;
	return last > first ? [surah, [first, last]] : [surah, first];
}
//#endregion
export { findJuzByAyahId as $, getRubAlHizbByAyahId as A, findRangeAroundAyah as B, getRubAlHizbMetaByAyahId as C, checkValidSurahAyahPair as Ct, getJuzMeta as D, numSurahs as Dt, getManzilMeta as E, numRubsInJuz as Et, findThumunAlHizb as F, findManzil as G, findPageByAyahId as H, findThumunAlHizbByAyahId as I, findJuzAndShift as J, findManzilByAyahId as K, findRubAlHizb as L, generatePartBlocks as M, getList as N, getAyahMetasForSurah as O, getListNormalised as P, findJuz as Q, findRubAlHizbByAyahId as R, getRukuMeta as S, checkValidSurahAyah as St, getPageMeta as T, maxAyahsInSurah as Tt, findPagebyAyahId as U, findRukuByAyahId as V, findPage as W, findSurahByAyahId as X, findJuzAndShiftByAyahId as Y, findSurahAyahByAyahId as Z, prevAyah as _, checkValidJuz as _t, formatSurahAyah as a, isValidAyahNo as at, getThumunAlHizb as b, checkValidRuku as bt, ayahsInPart as c, isValidManzil as ct, getThumunAlHizbMetaByAyahId as d, isValidRuku as dt, findAyahIdBySurah as et, isSurahAyahPageFirst as f, isValidSurah as ft, nextAyah as g, checkValidAyahId as gt, isAyahJuzFirst as h, getSurahInfo as ht, formatAyahId as i, isValidAyahId as it, getRubAlHizb as j, getAyahMeta as k, getPartRange as l, isValidPage as lt, isAyahPageFirst as m, getAyahCountInSurah as mt, convertAyahSpan as n, string2NumberSplitter as nt, ayahsInJuz as o, isValidHizb as ot, isSurahAyahJuzFirst as p, isValidSurahAyah as pt, findJuzMetaBySurah as q, QuranRiwaya as r, string2NumberSplitterStrict as rt, ayahsInPage as s, isValidJuz as st, convertAyah as t, ayahStringSplitter as tt, surahStringParser as u, isValidRubAlHizb as ut, getThumunAlHizbMeta as v, checkValidManzil as vt, getRubAlHizbMeta as w, partNames as wt, getSurahMeta as x, checkValidSurah as xt, getThumunAlHizbByAyahId as y, checkValidPage as yt, findRangeAroundSurahAyah as z };
