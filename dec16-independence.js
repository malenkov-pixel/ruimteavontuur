(function () {
    if (window.__dec16IndependenceInitialized) return;
    window.__dec16IndependenceInitialized = true;

    const dec16Texts = {
        ru: "16 декабря — С Днём независимости Казахстана!",
        kk: "16 желтоқсан — Тәуелсіздік күні құтты болсын!",
        cs: "16. prosince — Šťastný Den nezávislosti Kazachstánu!",
        en: "December 16 — Happy Independence Day of Kazakhstan!",
        de: "16. Dezember — Alles Gute zum Unabhängigkeitstag Kasachstans!",
        fr: "16 décembre — Joyeux Jour de l'Indépendance du Kazakhstan !",
        es: "16 de diciembre — ¡Feliz Día de la Independencia de Kazajistán!",
        it: "16 dicembre — Buona Festa dell'Indipendenza del Kazakistan!",
        pl: "16 grudnia — Szczęśliwego Dnia Niepodległości Kazachstanu!",
        nl: "16 december — Fijne Onafhankelijkheidsdag van Kazachstan!",
        uk: "16 грудня — З Днем незалежності Казахстану!",
        bg: "16 декември — Честит Ден на независимостта на Казахстан!",
        mn: "12-р сарын 16 — Казахстаны Тусгаар тогтнолын өдрийн мэнд!"
    };

    function isDec16() {
        const now = new Date();
        return now.getMonth() === 11 && now.getDate() === 16;
    }

    function getLang() {
        const urlLang = new URLSearchParams(window.location.search).get("lang");
        const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
        const code = (window.currentLang || urlLang || htmlLang || "ru").toLowerCase().slice(0, 2);
        return Object.prototype.hasOwnProperty.call(dec16Texts, code) ? code : "ru";
    }

    function renderRibbonAndOrnament() {
        const header = document.querySelector("header");
        if (!header) return;

        let textEl = document.getElementById("indDec16RibbonText");
        if (!textEl) {
            const ribbon = document.createElement("div");
            ribbon.className = "ind-dec16-ribbon";
            ribbon.id = "indDec16Ribbon";
            ribbon.setAttribute("role", "status");
            ribbon.setAttribute("aria-live", "polite");

            const leftSun = document.createElement("span");
            leftSun.setAttribute("aria-hidden", "true");
            leftSun.textContent = "☀";

            textEl = document.createElement("span");
            textEl.id = "indDec16RibbonText";

            const rightOrn = document.createElement("span");
            rightOrn.setAttribute("aria-hidden", "true");
            rightOrn.textContent = "❖ ✦";

            ribbon.append(leftSun, textEl, rightOrn);
            header.appendChild(ribbon);
        }

        const nextText = dec16Texts[getLang()] || dec16Texts.ru;
        if (textEl.textContent !== nextText) {
            textEl.textContent = nextText;
        }

        const main = document.querySelector("main");
        if (main && !document.getElementById("indDec16OrnamentBar")) {
            const bar = document.createElement("div");
            bar.className = "ind-dec16-ornament-bar";
            bar.id = "indDec16OrnamentBar";
            bar.setAttribute("aria-hidden", "true");
            bar.textContent = "❖ ☀ ❖ ✦ ❖ ☀ ❖ ✦ ❖ ☀ ❖";
            main.prepend(bar);
        }
    }

    function renderSparksAndSun() {
        if (!document.getElementById("indDec16SunEmblem")) {
            const sunBadge = document.createElement("div");
            sunBadge.className = "ind-dec16-sun-emblem";
            sunBadge.id = "indDec16SunEmblem";
            sunBadge.setAttribute("aria-hidden", "true");
            sunBadge.textContent = "☀";
            document.body.appendChild(sunBadge);
        }

        if (document.getElementById("indDec16StarsLayer")) return;
        const layer = document.createElement("div");
        layer.className = "ind-dec16-stars-layer";
        layer.id = "indDec16StarsLayer";
        layer.setAttribute("aria-hidden", "true");

        const spots = [
            ["10%", "5%", "✦", "20px", "0s"],
            ["16%", "7%", "❖", "18px", "0.5s"],
            ["34%", "3%", "☀", "22px", "1.0s"],
            ["52%", "5%", "✦", "17px", "1.4s"],
            ["71%", "4%", "❖", "19px", "0.8s"],
            ["86%", "8%", "✦", "21px", "1.8s"]
        ];

        spots.forEach(([top, side, glyph, size, delay], idx) => {
            const span = document.createElement("span");
            span.className = "ind-dec16-spark";
            span.style.top = top;
            if (idx % 2 === 0) span.style.left = side;
            else span.style.right = side;
            span.style.fontSize = size;
            span.style.animationDelay = delay;
            span.textContent = glyph;
            layer.appendChild(span);
        });

        document.body.prepend(layer);
    }

    function applyDec16() {
        const active = isDec16();
        document.documentElement.classList.toggle("ind-dec16-active", active);
        document.body.classList.toggle("ind-dec16-active", active);
        if (!active) return;
        renderSparksAndSun();
        renderRibbonAndOrnament();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyDec16, { once: true });
    } else {
        applyDec16();
    }

    document.addEventListener("click", function (e) {
        if (!isDec16()) return;
        if (e.target.closest("#languageButton, #languageDropdown, .lang-btn, .kain-languages, #gardenLangSelect")) {
            setTimeout(renderRibbonAndOrnament, 50);
        }
    }, { passive: true });
})();