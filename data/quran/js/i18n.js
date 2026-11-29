const translations = {
    bn: {
        appTitle: "Universal Quran Navigation System",
        surah: "সূরা",
        ayah: "আয়াত",
        page: "পৃষ্ঠা",
        juz: "পারা",
        hizb: "হিজব",
        rub: "রুব",
        ruku: "রুকু",
        manzil: "মঞ্জিল",
        search: "অনুসন্ধান",
        searchPlaceholder: "২:২৫৫ অথবা ৩৬ অথবা ৬০৪",
        searchButton: "অনুসন্ধান করুন",
        showAllSurahs: "সব সূরা",
        dashboard: "ড্যাশবোর্ড",
        invalidSurah: "অবৈধ সূরা নম্বর",
        invalidPage: "অবৈধ পৃষ্ঠা নম্বর",
        invalidJuz: "অবৈধ পারা নম্বর",
        invalidRuku: "অবৈধ রুকু নম্বর",
        noResult: "কোন ফলাফল পাওয়া যায়নি",
        error: "ত্রুটি",
        loading: "লোড হচ্ছে...",
        totalSurahs: "মোট সূরা",
        totalPages: "মোট পৃষ্ঠা",
        totalJuz: "মোট পারা",
        totalHizb: "মোট হিজব",
        totalRub: "মোট রুব",
        totalRiwaya: "মোট রিওয়ায়াত"
    },

    en: {
        appTitle: "Universal Quran Navigation System",
        surah: "Surah",
        ayah: "Ayah",
        page: "Page",
        juz: "Juz",
        hizb: "Hizb",
        rub: "Rub",
        ruku: "Ruku",
        manzil: "Manzil",
        search: "Search",
        searchPlaceholder: "2:255 or 36 or 604",
        searchButton: "Search",
        showAllSurahs: "All Surahs",
        dashboard: "Dashboard",
        invalidSurah: "Invalid Surah Number",
        invalidPage: "Invalid Page Number",
        invalidJuz: "Invalid Juz Number",
        invalidRuku: "Invalid Ruku Number",
        noResult: "No result found",
        error: "Error",
        loading: "Loading...",
        totalSurahs: "Total Surahs",
        totalPages: "Total Pages",
        totalJuz: "Total Juz",
        totalHizb: "Total Hizb",
        totalRub: "Total Rub",
        totalRiwaya: "Total Riwaya"
    }
};

let currentLanguage = localStorage.getItem("quran_lang") || "bn";

export function setLanguage(lang) {
    if (!translations[lang]) return;

    currentLanguage = lang;

    localStorage.setItem(
        "quran_lang",
        lang
    );

    document.documentElement.lang = lang;

    updateTexts();
}

export function t(key) {
    return (
        translations[currentLanguage]?.[key]
        || key
    );
}

export function getLanguage() {
    return currentLanguage;
}

export function updateTexts() {

    document
        .querySelectorAll("[data-i18n]")
        .forEach(el => {

            const key =
                el.dataset.i18n;

            el.textContent =
                t(key);

        });

    document
        .querySelectorAll(
            "[data-i18n-placeholder]"
        )
        .forEach(el => {

            const key =
                el.dataset.i18nPlaceholder;

            el.placeholder =
                t(key);

        });
}

export function availableLanguages() {
    return Object.keys(
        translations
    );
}
