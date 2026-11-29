import * as Quran from "../dist/index.js";
import { t, updateTexts } from "./i18n.js";

const output = document.getElementById("output");

/* --------------------------
   Utility Functions
-------------------------- */

function showResult(title, data) {
    output.innerHTML = `
        <div class="result-card">
            <h2>${title}</h2>
            <pre>${JSON.stringify(data, null, 2)}</pre>
        </div>
    `;
}

function showError(message) {
    output.innerHTML = `
        <div class="result-card error">
            <h2>${t("error")}</h2>
            <p>${message}</p>
        </div>
    `;
}

/* --------------------------
   Surah Navigation
-------------------------- */

window.loadSurah = () => {
    try {
        const no = parseInt(
            document.getElementById("surahNo").value
        );

        if (!Quran.isValidSurah(no)) {
            showError(t("invalidSurah"));
            return;
        }

        const data = Quran.getSurahMeta(no);
        showResult(`Surah ${no}`, data);

    } catch (err) {
        showError(err.message);
    }
};

/* --------------------------
   Ayah Navigation
-------------------------- */

window.loadAyah = () => {
    try {

        const id = parseInt(
            document.getElementById("ayahId").value
        );

        const data = Quran.getAyahMeta(id);

        showResult(`Ayah #${id}`, data);

    } catch (err) {
        showError(err.message);
    }
};

/* --------------------------
   Page Navigation
-------------------------- */

window.loadPage = () => {
    try {

        const page = parseInt(
            document.getElementById("pageNo").value
        );

        if (!Quran.isValidPage(page)) {
            showError(t("invalidPage"));
            return;
        }

        const data = Quran.getPageMeta(page);

        showResult(`Page ${page}`, data);

    } catch (err) {
        showError(err.message);
    }
};

/* --------------------------
   Juz Navigation
-------------------------- */

window.loadJuz = () => {

    try {

        const juz = parseInt(
            document.getElementById("juzNo").value
        );

        if (!Quran.isValidJuz(juz)) {
            showError(t("invalidJuz"));
            return;
        }

        const data = Quran.getJuzMeta(juz);

        showResult(`Juz ${juz}`, data);

    } catch (err) {

        showError(err.message);

    }
};

/* --------------------------
   Ruku Navigation
-------------------------- */

window.loadRuku = () => {

    try {

        const ruku = parseInt(
            document.getElementById("rukuNo").value
        );

        if (!Quran.isValidRuku(ruku)) {
            showError(t("invalidRuku"));
            return;
        }

        const data = Quran.getRukuMeta(ruku);

        showResult(`Ruku ${ruku}`, data);

    } catch (err) {

        showError(err.message);

    }
};

/* --------------------------
   Rub Navigation
-------------------------- */

window.loadRub = () => {

    try {

        const rub = parseInt(
            document.getElementById("rubNo").value
        );

        const data =
            Quran.getRubAlHizbMeta(rub);

        showResult(
            `Rub Al Hizb ${rub}`,
            data
        );

    } catch (err) {

        showError(err.message);

    }
};

/* --------------------------
   Quick Search
-------------------------- */

window.quickSearch = () => {

    try {

        const value =
            document
                .getElementById("quickSearch")
                .value
                .trim();

        if (!value) {
            return;
        }

        /*
        Surah:Ayah
        */

        if (value.includes(":")) {

            const [surah, ayah] =
                value.split(":")
                    .map(Number);

            if (
                Quran.isValidSurahAyah(
                    surah,
                    ayah
                )
            ) {

                const ayahId =
                    Quran.findAyahIdBySurah(
                        surah,
                        ayah
                    );

                const meta =
                    Quran.getAyahMeta(
                        ayahId
                    );

                showResult(
                    `${surah}:${ayah}`,
                    meta
                );

                return;
            }
        }

        /*
        Numeric Search
        */

        const num = parseInt(value);

        if (!isNaN(num)) {

            if (
                Quran.isValidSurah(num)
            ) {

                showResult(
                    `Surah ${num}`,
                    Quran.getSurahMeta(num)
                );

                return;
            }

            if (
                Quran.isValidPage(num)
            ) {

                showResult(
                    `Page ${num}`,
                    Quran.getPageMeta(num)
                );

                return;
            }

            if (
                Quran.isValidJuz(num)
            ) {

                showResult(
                    `Juz ${num}`,
                    Quran.getJuzMeta(num)
                );

                return;
            }
        }

        showError(
            t("noResult")
        );

    } catch (err) {

        showError(err.message);

    }
};

/* --------------------------
   Show All Surahs
-------------------------- */

window.showAllSurahs = () => {

    let html = `
        <div class="result-card">
        <h2>All Surahs</h2>
        <ol>
    `;

    for (
        let i = 1;
        i <= 114;
        i++
    ) {

        try {

            const s =
                Quran.getSurahMeta(i);

            html += `
                <li>
                    ${i}
                </li>
            `;

        } catch {
            continue;
        }
    }

    html += `
        </ol>
        </div>
    `;

    output.innerHTML = html;
};

/* --------------------------
   Dashboard
-------------------------- */

function loadDashboard() {

    let riwayaCount = 0;

    try {

        riwayaCount =
            Quran.getListOfRiwaya().length;

    } catch {
        riwayaCount = 8;
    }

    output.innerHTML = `
        <div class="result-card">

            <h2>${t("dashboard")}</h2>

            <ul>
                <li>${t("totalSurahs")}: 114</li>
                <li>${t("totalPages")}: 604</li>
                <li>${t("totalJuz")}: 30</li>
                <li>${t("totalHizb")}: 60</li>
                <li>${t("totalRub")}: 240</li>
                <li>${t("totalRiwaya")}: ${riwayaCount}</li>
            </ul>

        </div>
    `;
}

/* --------------------------
   Initialization
-------------------------- */

window.addEventListener(
    "DOMContentLoaded",
    () => {

        updateTexts();

        console.log(
            "Quran Navigation System Ready"
        );

        console.log(Quran);

        loadDashboard();

    }
);
