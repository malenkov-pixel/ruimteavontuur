(function () {
    const dec16Texts = {
        ru: "16 декабря — С Днём независимости Казахстана!",
        kk: "16 желтоқсан — Қазақстанның Тәуелсіздік күні құтты болсын!",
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

    function isDeviceDecember16() {
        const now = new Date();
        return now.getMonth() === 11 && now.getDate() === 16;
    }

    function detectLang() {
        const urlLang = new URLSearchParams(window.location.search).get("lang");
        const btn = document.getElementById("languageButton");
        const btnText = btn ? (btn.textContent || "").trim().toLowerCase() : "";
        const labelToCode = {
            "русский": "ru", "қазақша": "kk", "čeština": "cs", "english": "en",
            "deutsch": "de", "français": "fr", "español": "es", "italiano": "it",
            "polski": "pl", "nederlands": "nl", "українська": "uk", "български": "bg", "монгол": "mn"
        };
        const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
        const code = (window.currentLang || urlLang || labelToCode[btnText] || htmlLang || "ru").toLowerCase().slice(0, 2);
        return Object.prototype.hasOwnProperty.call(dec16Texts, code) ? code : "ru";
    }

    function injectStyles() {
        if (document.getElementById("indDec16GlobalStyle")) return;
        const style = document.createElement("style");
        style.id = "indDec16GlobalStyle";
        style.textContent = `
            body.ind-dec16-active {
                background-image:
                    radial-gradient(circle at 18% 15%, rgba(0, 175, 202, 0.25), transparent 42%),
                    radial-gradient(circle at 82% 20%, rgba(255, 213, 0, 0.22), transparent 45%),
                    linear-gradient(180deg, #07233b 0%, #093554 52%, #051829 100%) !important;
            }
            body.ind-dec16-active header {
                border-bottom: 2px solid rgba(255, 213, 0, 0.72) !important;
                box-shadow: 0 8px 28px rgba(0, 175, 202, 0.22) !important;
            }
            body.ind-dec16-active h1,
            body.ind-dec16-active #siteTitle {
                color: #ffe866 !important;
                text-shadow: 0 0 18px rgba(255, 213, 0, 0.35), 0 2px 8px rgba(0, 0, 0, 0.65) !important;
            }
            body.ind-dec16-active .planet-card,
            body.ind-dec16-active .moon-card,
            body.ind-dec16-active .card,
            body.ind-dec16-active .object-card,
            body.ind-dec16-active .constellation-card,
            body.ind-dec16-active .dwarf-card {
                border-color: rgba(255, 213, 0, 0.55) !important;
                box-shadow: 0 8px 22px rgba(0, 175, 202, 0.18), inset 0 1px 0 rgba(255, 232, 102, 0.25) !important;
            }
            body.ind-dec16-active .planet-card:hover,
            body.ind-dec16-active .moon-card:hover,
            body.ind-dec16-active .card:hover,
            body.ind-dec16-active .object-card:hover,
            body.ind-dec16-active .constellation-card:hover,
            body.ind-dec16-active .dwarf-card:hover {
                border-color: #ffd500 !important;
                box-shadow: 0 12px 28px rgba(0, 175, 202, 0.3), 0 0 18px rgba(255, 213, 0, 0.34) !important;
            }
            body.ind-dec16-active .modal-content,
            body.ind-dec16-active .moon-modal-content,
            body.ind-dec16-active .updates-content,
            body.ind-dec16-active .author-vacation-card {
                border-color: rgba(255, 213, 0, 0.8) !important;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65), 0 0 26px rgba(0, 175, 202, 0.3) !important;
            }
            .ind-dec16-ribbon {
                display: none;
                align-items: center;
                justify-content: center;
                gap: 10px;
                margin: 12px auto 0;
                padding: 8px 18px;
                max-width: 780px;
                border-radius: 999px;
                border: 1.5px solid rgba(255, 213, 0, 0.85);
                background: linear-gradient(90deg, rgba(0, 175, 202, 0.28), rgba(255, 213, 0, 0.2), rgba(0, 175, 202, 0.28));
                color: #fff3a1;
                font-size: 0.95rem;
                font-weight: 700;
                text-shadow: 0 1px 6px rgba(0, 0, 0, 0.65);
            }
            body.ind-dec16-active .ind-dec16-ribbon {
                display: inline-flex;
            }
            .ind-dec16-stars-layer {
                display: none;
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 5;
                overflow: hidden;
            }
            body.ind-dec16-active .ind-dec16-stars-layer {
                display: block;
            }
            .ind-dec16-spark {
                position: absolute;
                color: #ffd500;
                font-size: 17px;
                opacity: 0.8;
                text-shadow: 0 0 10px rgba(255, 213, 0, 0.85);
                animation: indDec16Pulse 2.8s ease-in-out infinite alternate;
            }
            @keyframes indDec16Pulse {
                0% { transform: scale(0.88) rotate(-8deg); opacity: 0.45; }
                100% { transform: scale(1.12) rotate(8deg); opacity: 0.92; }
            }
        `;
        document.head.appendChild(style);
    }

    function ensureElements() {
        if (!document.getElementById("indDec16StarsLayer")) {
            const layer = document.createElement("div");
            layer.className = "ind-dec16-stars-layer";
            layer.id = "indDec16StarsLayer";
            layer.setAttribute("aria-hidden", "true");
            layer.innerHTML = `
                <span class="ind-dec16-spark" style="top: 12%; left: 7%; animation-delay: 0s;">✦</span>
                <span class="ind-dec16-spark" style="top: 18%; right: 9%; animation-delay: 0.6s;">☀</span>
                <span class="ind-dec16-spark" style="top: 46%; left: 4%; animation-delay: 1.1s;">✦</span>
                <span class="ind-dec16-spark" style="top: 64%; right: 6%; animation-delay: 1.6s;">✦</span>
                <span class="ind-dec16-spark" style="top: 82%; left: 11%; animation-delay: 0.9s;">☀</span>
            `;
            document.body.prepend(layer);
        }

        if (!document.getElementById("indDec16Ribbon")) {
            const ribbon = document.createElement("div");
            ribbon.className = "ind-dec16-ribbon";
            ribbon.id = "indDec16Ribbon";
            ribbon.setAttribute("role", "status");
            ribbon.innerHTML = `
                <span aria-hidden="true">☀</span>
                <span id="indDec16RibbonText"></span>
                <span aria-hidden="true">✦</span>
            `;
            const header = document.querySelector("header");
            if (header) {
                header.appendChild(ribbon);
            } else {
                document.body.prepend(ribbon);
            }
        }
    }

    function updateText() {
        const el = document.getElementById("indDec16RibbonText");
        if (!el) return;
        const lang = detectLang();
        el.textContent = dec16Texts[lang] || dec16Texts.ru;
    }

    function init() {
        if (!isDeviceDecember16()) return;
        injectStyles();
        ensureElements();
        document.body.classList.add("ind-dec16-active");
        updateText();

        const obsTarget = document.getElementById("languageButton") || document.documentElement;
        new MutationObserver(updateText).observe(obsTarget, {
            attributes: true,
            childList: true,
            subtree: true,
            attributeFilter: ["lang"]
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();