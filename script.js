/* =========================================================
   🌌 КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ — ОСНОВНОЙ SCRIPT (script.js)
   ========================================================= */

let currentLanguage = (() => {
    try {
        return (
            localStorage.getItem("siteLanguage") ||
            localStorage.getItem("site_lang") ||
            new URLSearchParams(window.location.search).get("lang") ||
            "ru"
        );
    } catch (_) {
        return "ru";
    }
})();
window.currentLanguage = currentLanguage;

/* =========================================================
   0. ЗАЩИТА ОТ БЛОКИРОВКИ ЗАПРОСОВ К index.html ПРИ file://
   ========================================================= */
if (window.location.protocol === "file:" && typeof window.fetch === "function") {
    const origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
        const url = typeof input === "string" ? input : (input && input.url) || "";
        if (url === "index.html" || url.endsWith("/index.html")) {
            return Promise.resolve(new Response("", {
                status: 200,
                headers: { "Content-Type": "text/html; charset=utf-8" }
            }));
        }
        return origFetch(input, init);
    };
}

/* =========================================================
   🎄 ПРОВЕРКА ДОСТИЖЕНИЙ АТЛАСА И НОВОГОДНЕЙ КНОПКИ
   ========================================================= */
(() => {
    function hasAllAtlasAchievements() {
        try {
            const rawKeys = [
                "atlasAchievements",
                "pomniAtlasAchievements",
                "spaceAtlasAchievements",
                "atlas_achievements",
                "achievements"
            ];

            for (const key of rawKeys) {
                const val = localStorage.getItem(key);
                if (!val) continue;
                if (val === "true" || val === "1" || val === "complete" || val === "completed") {
                    return true;
                }
                try {
                    const parsed = JSON.parse(val);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        if (typeof parsed[0] === "object") {
                            if (parsed.every(item => item && (item.unlocked || item.done || item.completed))) {
                                return true;
                            }
                        } else if (parsed.length >= 6) {
                            return true;
                        }
                    } else if (parsed && typeof parsed === "object") {
                        const values = Object.values(parsed);
                        if (values.length > 0 && values.every(Boolean)) {
                            return true;
                        }
                    }
                } catch (_) {}
            }

            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i) || "";
                const v = localStorage.getItem(k) || "";
                if (/atlas/i.test(k) && /(complete|all|done|100)/i.test(k + ":" + v)) {
                    return true;
                }
            }
        } catch (_) {}
        return false;
    }

    function syncNewYearCtaButton() {
        const wrap = document.getElementById("newYearCtaWrap");
        if (!wrap) return;

        const winterBtn = document.getElementById("winterThemeButton");
        const isWinter =
            document.body.classList.contains("winter-mode") ||
            document.body.classList.contains("winter-theme") ||
            document.documentElement.classList.contains("winter-mode") ||
            document.documentElement.classList.contains("winter-theme") ||
            winterBtn?.getAttribute("aria-pressed") === "true" ||
            winterBtn?.classList.contains("active");

        if (isWinter) {
            document.body.classList.add("winter-mode");
        }

        const completed = hasAllAtlasAchievements();
        wrap.classList.toggle("atlas-achievements-complete", completed);
        wrap.setAttribute("aria-hidden", String(!(isWinter && completed)));

        const link = document.getElementById("frozenNewYearLink");
        if (link) {
            const lang = window.currentLanguage || localStorage.getItem("siteLanguage") || "ru";
            link.href = `new-year.html?lang=${encodeURIComponent(lang)}`;
        }
    }

    window.syncNewYearCtaButton = syncNewYearCtaButton;

    document.addEventListener("DOMContentLoaded", () => {
        syncNewYearCtaButton();
        document.getElementById("winterThemeButton")?.addEventListener("click", () => {
            setTimeout(syncNewYearCtaButton, 0);
        });
    });

    window.addEventListener("storage", syncNewYearCtaButton);
    window.addEventListener("site:langchange", syncNewYearCtaButton);
})();

/* =========================================================
   1. СНЕГ И СУГРОБЫ В ЗИМНЕЙ ТЕМЕ
   ========================================================= */
(() => {
    if (!document.getElementById("customSnowdriftPhysicsStyle")) {
        const style = document.createElement("style");
        style.id = "customSnowdriftPhysicsStyle";
        style.textContent = `
            #customSnowLayer {
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 9998;
                overflow: hidden;
            }
            .custom-snowflake {
                position: fixed;
                top: 0;
                left: 0;
                border-radius: 50%;
                background: #ffffff;
                box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
                pointer-events: none;
                will-change: transform;
            }
            #customSnowdriftPile {
                position: fixed;
                left: 0;
                right: 0;
                bottom: 0;
                height: 26px;
                pointer-events: none;
                z-index: 9997;
                background:
                    radial-gradient(ellipse at 10% 100%, rgba(235, 248, 255, 0.96) 0%, rgba(210, 236, 255, 0.72) 55%, transparent 75%),
                    radial-gradient(ellipse at 32% 100%, rgba(245, 252, 255, 0.98) 0%, rgba(215, 238, 255, 0.75) 58%, transparent 78%),
                    radial-gradient(ellipse at 57% 100%, rgba(235, 248, 255, 0.96) 0%, rgba(210, 236, 255, 0.72) 55%, transparent 75%),
                    radial-gradient(ellipse at 82% 100%, rgba(245, 252, 255, 0.98) 0%, rgba(215, 238, 255, 0.75) 58%, transparent 78%);
                filter: drop-shadow(0 -2px 8px rgba(190, 228, 255, 0.55));
                transition: height 0.25s ease-out;
            }
        `;
        document.head.appendChild(style);
    }

    const flakes = [];
    const targetCount = 90;
    const basePileHeight = 26;
    const maxPileHeight = 68;
    let pileHeight = basePileHeight;
    let lastRenderedPileHeight = -1;

    function isWinterActive() {
        const btn = document.getElementById("winterThemeButton");
        return (
            document.body.classList.contains("winter-theme") ||
            document.body.classList.contains("winter-mode") ||
            document.documentElement.classList.contains("winter-theme") ||
            btn?.getAttribute("aria-pressed") === "true" ||
            btn?.classList.contains("active")
        );
    }

    function ensureSnowDom() {
        let layer = document.getElementById("customSnowLayer");
        if (!layer && document.body) {
            layer = document.createElement("div");
            layer.id = "customSnowLayer";
            document.body.appendChild(layer);
        }

        let pile = document.getElementById("customSnowdriftPile");
        if (!pile && document.body) {
            pile = document.createElement("div");
            pile.id = "customSnowdriftPile";
            document.body.appendChild(pile);
        }

        return { layer, pile };
    }

    function spawnFlake(layer, randomY = false) {
        const el = document.createElement("div");
        el.className = "custom-snowflake";
        const size = 3 + Math.random() * 4.5;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        layer.appendChild(el);

        return {
            el,
            x: Math.random() * window.innerWidth,
            y: randomY
                ? Math.random() * Math.max(40, window.innerHeight - pileHeight - 10)
                : -12 - Math.random() * 60,
            vx: (Math.random() - 0.5) * 0.8,
            vy: 1.1 + Math.random() * 1.7,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.015 + Math.random() * 0.02,
            swayAmp: 0.4 + Math.random() * 1.0
        };
    }

    function syncFlakes() {
        const { layer, pile } = ensureSnowDom();
        if (!layer || !pile) return;

        const active = isWinterActive();
        layer.style.display = active ? "" : "none";
        pile.style.display = active ? "" : "none";
        if (!active) return;

        while (flakes.length < targetCount) {
            flakes.push(spawnFlake(layer, true));
        }
    }

    let lastTime = performance.now();
    function tick(now) {
        const dt = Math.min(2, (now - lastTime) / 16.6667);
        lastTime = now;

        const { layer, pile } = ensureSnowDom();
        if (layer && pile) {
            if (isWinterActive()) {
                layer.style.display = "";
                pile.style.display = "";

                const roundedPile = Math.round(pileHeight * 10) / 10;
                if (roundedPile !== lastRenderedPileHeight) {
                    pile.style.height = `${roundedPile}px`;
                    lastRenderedPileHeight = roundedPile;
                }

                const floorY = window.innerHeight - pileHeight;

                for (let i = 0; i < flakes.length; i++) {
                    const f = flakes[i];
                    f.swayPhase += f.swaySpeed * dt;
                    f.x += (f.vx + Math.sin(f.swayPhase) * f.swayAmp) * dt;
                    f.y += f.vy * dt;

                    if (f.x < -10) f.x = window.innerWidth + 10;
                    if (f.x > window.innerWidth + 10) f.x = -10;

                    if (f.y >= floorY) {
                        pileHeight = Math.min(maxPileHeight, pileHeight + 0.03);
                        f.x = Math.random() * window.innerWidth;
                        f.y = -10 - Math.random() * 30;
                        f.vy = 1.1 + Math.random() * 1.7;
                    }

                    f.el.style.transform = `translate3d(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px, 0)`;
                }
            } else {
                layer.style.display = "none";
                pile.style.display = "none";
                pileHeight = basePileHeight;
            }
        }

        requestAnimationFrame(tick);
    }

    window.addEventListener("resize", syncFlakes, { passive: true });
    document.addEventListener("DOMContentLoaded", syncFlakes);
    requestAnimationFrame(tick);
})();

/* =========================================================
   🌍 ОСНОВНЫЕ ПЕРЕВОДЫ (13 ЯЗЫКОВ)
   ========================================================= */
const languages = {
    ru: {
        kingerGardenTitle: "♛ Сад Королёра ♛",
        siteTitle: "🌌 Космическое приключение имени Папайруса",
        siteSubtitle: "Исследуй Солнечную систему 🚀",
        welcomeTitle: "Добро пожаловать в космос!",
        welcomeText: "Отправляйся в путешествие по Солнечной системе, исследуй планеты и узнавай интересные факты о них.",
        startButton: "Начать путешествие 🚀",
        moonsButton: "🌙 Исследовать спутники",
        constellationButton: "✨ Мечты Чарли Морнингстар",
        spaceObjectsButton: "🌌 Космические объекты",
        kainButton: "🎪 Энциклопедия Кейна",
        atlasButton: "АТЛАС<br>ПОМНИ",
        daveLabButton: "Лаборатория<br>безумного<br>Дэйва",
        dwarfButton: "🪐 Карликовые планеты",
        planetsTitle: "🪐 Планеты",
        temperature: "Температура:",
        diameter: "Диаметр:",
        mass: "Масса:",
        distance: "Расстояние от Солнца:",
        day: "Длительность дня:",
        year: "Длительность года:",
        moons: "Спутники:",
        rings: "Кольца:",
        atmosphere: "Атмосфера:",
        moonPlanetLabel: "Планета:",
        moonFactTitle: "🔭 Интересный факт",
        fact: "🔭 Интересный факт",
        footer: "🌌 Космическое приключение имени Папайруса © 2026",
        close: "Закрыть",
        halloweenOn: "🎃 Хэллоуин",
        halloweenOff: "🌌 Обычная тема"
    },
    kk: {
        kingerGardenTitle: "♛ Патшашының бағы ♛",
        siteTitle: "🌌 Папайрустың ғарыштық шытырман оқиғасы",
        siteSubtitle: "Күн жүйесін зертте 🚀",
        welcomeTitle: "Ғарышқа қош келдің!",
        welcomeText: "Күн жүйесіне саяхат жасап, ғаламшарларды зертте және олар туралы қызықты деректерді біл.",
        startButton: "Саяхатты бастау 🚀",
        moonsButton: "🌙 Серіктерді зерттеу",
        constellationButton: "✨ Чарли Морнингстардың армандары",
        spaceObjectsButton: "🌌 Ғарыш объектілері",
        kainButton: "🎪 Кейн энциклопедиясы",
        atlasButton: "ПОМНИ<br>АТЛАСЫ",
        daveLabButton: "Есуас Дэйв<br>зертханасы",
        dwarfButton: "🪐 Ергежейлі ғаламшарлар",
        planetsTitle: "🪐 Ғаламшарлар",
        temperature: "Температурасы:",
        diameter: "Диаметрі:",
        mass: "Массасы:",
        distance: "Күннен қашықтығы:",
        day: "Күн ұзақтығы:",
        year: "Жыл ұзақтығы:",
        moons: "Серіктері:",
        rings: "Сақиналары:",
        atmosphere: "Атмосферасы:",
        moonPlanetLabel: "Ғаламшар:",
        moonFactTitle: "🔭 Қызықты дерек",
        fact: "🔭 Қызықты дерек",
        footer: "🌌 Папайрустың ғарыштық шытырман оқиғасы © 2026",
        close: "Жабу",
        halloweenOn: "🎃 Хэллоуин",
        halloweenOff: "🌌 Қалыпты тақырып"
    },
    cs: {
        kingerGardenTitle: "♛ Kingerova zahrada ♛",
        siteTitle: "🌌 Papyrusovo vesmírné dobrodružství",
        siteSubtitle: "Prozkoumej Sluneční soustavu 🚀",
        welcomeTitle: "Vítej ve vesmíru!",
        welcomeText: "Vydej se na cestu Sluneční soustavou, prozkoumej planety a objev zajímavá fakta.",
        startButton: "Začít cestu 🚀",
        moonsButton: "🌙 Prozkoumat měsíce",
        constellationButton: "✨ Sny Charlieho Morningstara",
        spaceObjectsButton: "🌌 Vesmírné objekty",
        kainButton: "🎪 Caineova encyklopedie",
        atlasButton: "ATLAS<br>POMNI",
        daveLabButton: "Laboratoř<br>šíleného<br>Davea",
        dwarfButton: "🪐 Trpasličí planety",
        planetsTitle: "🪐 Planety",
        temperature: "Teplota:",
        diameter: "Průměr:",
        mass: "Hmotnost:",
        distance: "Vzdálenost od Slunce:",
        day: "Délka dne:",
        year: "Délka roku:",
        moons: "Měsíce:",
        rings: "Prstence:",
        atmosphere: "Atmosféra:",
        moonPlanetLabel: "Planeta:",
        moonFactTitle: "🔭 Zajímavý fakt",
        fact: "🔭 Zajímavý fakt",
        footer: "🌌 Papyrusovo vesmírné dobrodružství © 2026",
        close: "Zavřít",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Běžný motiv"
    },
    en: {
        kingerGardenTitle: "♛ Kinger's Garden ♛",
        siteTitle: "🌌 Papyrus Space Adventure",
        siteSubtitle: "Explore the Solar System 🚀",
        welcomeTitle: "Welcome to space!",
        welcomeText: "Set off on a journey through the Solar System, explore the planets and discover interesting facts about them.",
        startButton: "Start the journey 🚀",
        moonsButton: "🌙 Explore moons",
        constellationButton: "✨ Charlie Morningstar's Dreams",
        spaceObjectsButton: "🌌 Space Objects",
        kainButton: "🎪 Caine's Encyclopedia",
        atlasButton: "POMNI<br>ATLAS",
        daveLabButton: "Mad Dave's<br>Laboratory",
        dwarfButton: "🪐 Dwarf Planets",
        planetsTitle: "🪐 Planets",
        temperature: "Temperature:",
        diameter: "Diameter:",
        mass: "Mass:",
        distance: "Distance from the Sun:",
        day: "Length of day:",
        year: "Length of year:",
        moons: "Moons:",
        rings: "Rings:",
        atmosphere: "Atmosphere:",
        moonPlanetLabel: "Planet:",
        moonFactTitle: "🔭 Interesting fact",
        fact: "🔭 Interesting fact",
        footer: "🌌 Papyrus Space Adventure © 2026",
        close: "Close",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Normal Theme"
    },
    de: {
        kingerGardenTitle: "♛ Kingers Garten ♛",
        siteTitle: "🌌 Weltraumabenteuer von Papyrus",
        siteSubtitle: "Erkunde das Sonnensystem 🚀",
        welcomeTitle: "Willkommen im Weltraum!",
        welcomeText: "Begib dich auf eine Reise durch das Sonnensystem, erkunde die Planeten und entdecke interessante Fakten.",
        startButton: "Reise beginnen 🚀",
        moonsButton: "🌙 Monde erkunden",
        constellationButton: "✨ Charlie Morningstars Träume",
        spaceObjectsButton: "🌌 Weltraumobjekte",
        kainButton: "🎪 Caines Enzyklopädie",
        atlasButton: "POMNI<br>ATLAS",
        daveLabButton: "Labor des<br>verrückten<br>Dave",
        dwarfButton: "🪐 Zwergplaneten",
        planetsTitle: "🪐 Planeten",
        temperature: "Temperatur:",
        diameter: "Durchmesser:",
        mass: "Masse:",
        distance: "Entfernung von der Sonne:",
        day: "Tageslänge:",
        year: "Jahreslänge:",
        moons: "Monde:",
        rings: "Ringe:",
        atmosphere: "Atmosphäre:",
        moonPlanetLabel: "Planet:",
        moonFactTitle: "🔭 Interessanter Fakt",
        fact: "🔭 Interessanter Fakt",
        footer: "🌌 Weltraumabenteuer von Papyrus © 2026",
        close: "Schließen",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Standardthema"
    },
    fr: {
        kingerGardenTitle: "♛ Le jardin de Kinger ♛",
        siteTitle: "🌌 Aventure spatiale de Papyrus",
        siteSubtitle: "Explore le Système solaire 🚀",
        welcomeTitle: "Bienvenue dans l'espace !",
        welcomeText: "Pars à la découverte du Système solaire, explore les planètes et découvre des faits intéressants.",
        startButton: "Commencer le voyage 🚀",
        moonsButton: "🌙 Explorer les lunes",
        constellationButton: "✨ Les rêves de Charlie Morningstar",
        spaceObjectsButton: "🌌 Objets spatiaux",
        kainButton: "🎪 Encyclopédie de Caine",
        atlasButton: "ATLAS<br>POMNI",
        daveLabButton: "Labo du<br>fou<br>Dave",
        dwarfButton: "🪐 Planètes naines",
        planetsTitle: "🪐 Planètes",
        temperature: "Température :",
        diameter: "Diamètre :",
        mass: "Masse :",
        distance: "Distance du Soleil :",
        day: "Durée du jour :",
        year: "Durée de l'année :",
        moons: "Lunes :",
        rings: "Anneaux :",
        atmosphere: "Atmosphère :",
        moonPlanetLabel: "Planète :",
        moonFactTitle: "🔭 Fait intéressant",
        fact: "🔭 Fait intéressant",
        footer: "🌌 Aventure spatiale de Papyrus © 2026",
        close: "Fermer",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Thème normal"
    },
    es: {
        kingerGardenTitle: "♛ El jardín de Kinger ♛",
        siteTitle: "🌌 Aventura espacial de Papyrus",
        siteSubtitle: "Explora el Sistema Solar 🚀",
        welcomeTitle: "¡Bienvenido al espacio!",
        welcomeText: "Emprende un viaje por el Sistema Solar, explora los planetas y descubre datos interesantes sobre ellos.",
        startButton: "Iniciar el viaje 🚀",
        moonsButton: "🌙 Explorar las lunas",
        constellationButton: "✨ Los sueños de Charlie Morningstar",
        spaceObjectsButton: "🌌 Objetos espaciales",
        kainButton: "🎪 Enciclopedia de Caine",
        atlasButton: "ATLAS<br>POMNI",
        daveLabButton: "Laboratorio<br>del loco<br>Dave",
        dwarfButton: "🪐 Planetas enanos",
        planetsTitle: "🪐 Planetas",
        temperature: "Temperatura:",
        diameter: "Diámetro:",
        mass: "Masa:",
        distance: "Distancia al Sol:",
        day: "Duración del día:",
        year: "Duración del año:",
        moons: "Lunas:",
        rings: "Anillos:",
        atmosphere: "Atmósfera:",
        moonPlanetLabel: "Planeta:",
        moonFactTitle: "🔭 Dato interesante",
        fact: "🔭 Dato interesante",
        footer: "🌌 Aventura espacial de Papyrus © 2026",
        close: "Cerrar",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Tema normal"
    },
    it: {
        kingerGardenTitle: "♛ Il giardino di Kinger ♛",
        siteTitle: "🌌 Avventura spaziale di Papyrus",
        siteSubtitle: "Esplora il Sistema Solare 🚀",
        welcomeTitle: "Benvenuto nello spazio!",
        welcomeText: "Parti per un viaggio nel Sistema Solare, esplora i pianeti e scopri fatti interessanti su di essi.",
        startButton: "Inizia il viaggio 🚀",
        moonsButton: "🌙 Esplora le lune",
        constellationButton: "✨ I sogni di Charlie Morningstar",
        spaceObjectsButton: "🌌 Oggetti spaziali",
        kainButton: "🎪 Enciclopedia di Caine",
        atlasButton: "ATLAS<br>POMNI",
        daveLabButton: "Laboratorio<br>del pazzo<br>Dave",
        dwarfButton: "🪐 Pianeti nani",
        planetsTitle: "🪐 Pianeti",
        temperature: "Temperatura:",
        diameter: "Diametro:",
        mass: "Massa:",
        distance: "Distanza dal Sole:",
        day: "Durata del giorno:",
        year: "Durata dell'anno:",
        moons: "Lune:",
        rings: "Anelli:",
        atmosphere: "Atmosfera:",
        moonPlanetLabel: "Pianeta:",
        moonFactTitle: "🔭 Curiosità",
        fact: "🔭 Curiosità",
        footer: "🌌 Avventura spaziale di Papyrus © 2026",
        close: "Chiudi",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Tema normale"
    },
    pl: {
        kingerGardenTitle: "♛ Ogród Kingera ♛",
        siteTitle: "🌌 Kosmiczna przygoda Papyrusa",
        siteSubtitle: "Odkrywaj Układ Słoneczny 🚀",
        welcomeTitle: "Witaj w kosmosie!",
        welcomeText: "Wyrusz w podróż po Układzie Słonecznym, odkrywaj planety i poznawaj ciekawe fakty.",
        startButton: "Rozpocznij podróż 🚀",
        moonsButton: "🌙 Odkrywaj księżyce",
        constellationButton: "✨ Marzenia Charlie Morningstar",
        spaceObjectsButton: "🌌 Obiekty kosmiczne",
        kainButton: "🎪 Encyklopedia Caine'a",
        atlasButton: "ATLAS<br>POMNI",
        daveLabButton: "Laboratorium<br>szalonego<br>Dave'a",
        dwarfButton: "🪐 Planety karłowate",
        planetsTitle: "🪐 Planety",
        temperature: "Temperatura:",
        diameter: "Średnica:",
        mass: "Masa:",
        distance: "Odległość od Słońca:",
        day: "Długość doby:",
        year: "Długość roku:",
        moons: "Księżyce:",
        rings: "Pierścienie:",
        atmosphere: "Atmosfera:",
        moonPlanetLabel: "Planeta:",
        moonFactTitle: "🔭 Ciekawostka",
        fact: "🔭 Ciekawostka",
        footer: "🌌 Kosmiczna przygoda Papyrusa © 2026",
        close: "Zamknij",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Motyw zwykły"
    },
    nl: {
        kingerGardenTitle: "♛ Kingers tuin ♛",
        siteTitle: "🌌 Papyrus' ruimteavontuur",
        siteSubtitle: "Verken het zonnestelsel 🚀",
        welcomeTitle: "Welkom in de ruimte!",
        welcomeText: "Ga op reis door het zonnestelsel, verken de planeten en ontdek interessante feiten.",
        startButton: "Begin de reis 🚀",
        moonsButton: "🌙 Verken de manen",
        constellationButton: "✨ Charlie Morningstars dromen",
        spaceObjectsButton: "🌌 Ruimteobjecten",
        kainButton: "🎪 Caines encyclopedie",
        atlasButton: "POMNI<br>ATLAS",
        daveLabButton: "Lab van<br>gekke<br>Dave",
        dwarfButton: "🪐 Dwergplaneten",
        planetsTitle: "🪐 Planeten",
        temperature: "Temperatuur:",
        diameter: "Diameter:",
        mass: "Massa:",
        distance: "Afstand tot de zon:",
        day: "Lengte van de dag:",
        year: "Lengte van het jaar:",
        moons: "Manen:",
        rings: "Ringen:",
        atmosphere: "Atmosfeer:",
        moonPlanetLabel: "Planeet:",
        moonFactTitle: "🔭 Interessant weetje",
        fact: "🔭 Interessant weetje",
        footer: "🌌 Papyrus' ruimteavontuur © 2026",
        close: "Sluiten",
        halloweenOn: "🎃 Halloween",
        halloweenOff: "🌌 Normaal thema"
    },
    uk: {
        kingerGardenTitle: "♛ Сад Корольора ♛",
        siteTitle: "🌌 Космічна пригода Папайруса",
        siteSubtitle: "Досліджуй Сонячну систему 🚀",
        welcomeTitle: "Ласкаво просимо в космос!",
        welcomeText: "Відправляйся в подорож Сонячною системою, досліджуй планети та відкривай цікаві факти.",
        startButton: "Розпочати подорож 🚀",
        moonsButton: "🌙 Досліджувати супутники",
        constellationButton: "✨ Мрії Чарлі Морнінгстар",
        spaceObjectsButton: "🌌 Космічні об'єкти",
        kainButton: "🎪 Енциклопедія Кейна",
        atlasButton: "АТЛАС<br>ПОМНІ",
        daveLabButton: "Лабораторія<br>божевільного<br>Дейва",
        dwarfButton: "🪐 Карликові планети",
        planetsTitle: "🪐 Планети",
        temperature: "Температура:",
        diameter: "Діаметр:",
        mass: "Маса:",
        distance: "Відстань від Сонця:",
        day: "Тривалість дня:",
        year: "Тривалість року:",
        moons: "Супутники:",
        rings: "Кільця:",
        atmosphere: "Атмосфера:",
        moonPlanetLabel: "Планета:",
        moonFactTitle: "🔭 Цікава інформація",
        fact: "🔭 Цікава інформація",
        footer: "🌌 Космічна пригода Папайруса © 2026",
        close: "Закрити",
        halloweenOn: "🎃 Гелловін",
        halloweenOff: "🌌 Звичайна тема"
    },
    bg: {
        kingerGardenTitle: "♛ Градината на Кингър ♛",
        siteTitle: "🌌 Космическото приключение на Папирус",
        siteSubtitle: "Разгледай Слънчевата система 🚀",
        welcomeTitle: "Добре дошъл в космоса!",
        welcomeText: "Пътувай из Слънчевата система, изследвай планетите и открий интересни факти.",
        startButton: "Започни пътуването 🚀",
        moonsButton: "🌙 Изследвай луните",
        constellationButton: "✨ Мечтите на Чарли Морнингстар",
        spaceObjectsButton: "🌌 Космически обекти",
        kainButton: "🎪 Енциклопедия на Кейн",
        atlasButton: "АТЛАСЪТ<br>НА ПОМНИ",
        daveLabButton: "Лабораторията<br>на лудия<br>Дейв",
        dwarfButton: "🪐 Джудже планети",
        planetsTitle: "🪐 Планети",
        temperature: "Температура:",
        diameter: "Диаметър:",
        mass: "Маса:",
        distance: "Разстояние от Слънцето:",
        day: "Продължителност на деня:",
        year: "Продължителност на годината:",
        moons: "Спътници:",
        rings: "Пръстени:",
        atmosphere: "Атмосфера:",
        moonPlanetLabel: "Планета:",
        moonFactTitle: "🔭 Интересен факт",
        fact: "🔭 Интересен факт",
        footer: "🌌 Космическото приключение на Папирус © 2026",
        close: "Затвори",
        halloweenOn: "🎃 Хелоуин",
        halloweenOff: "🌌 Обикновена тема"
    },
    mn: {
        kingerGardenTitle: "♛ Кингерийн цэцэрлэг ♛",
        siteTitle: "🌌 Папирусын сансрын адал явдал",
        siteSubtitle: "Нарны системийг судлаарай 🚀",
        welcomeTitle: "Сансарт тавтай морил!",
        welcomeText: "Нарны системээр аялж, гаригуудыг судалж сонирхолтой баримтуудыг нээ.",
        startButton: "Аяллыг эхлүүлэх 🚀",
        moonsButton: "🌙 Сансар огторгуйн дагуулууд",
        constellationButton: "✨ Чарли Морнингстарын мөрөөдөл",
        spaceObjectsButton: "🌌 Сансар огторгуйн объектууд",
        kainButton: "🎪 Кейн нэвтэрхий толь",
        atlasButton: "ПОМНИНЫ<br>АТЛАС",
        daveLabButton: "Тэнэг Дэйвийн<br>туршилтын лаборатори",
        dwarfButton: "🪐 Одой гаригууд",
        planetsTitle: "🪐 Гаригууд",
        temperature: "Температур:",
        diameter: "Диаметр:",
        mass: "Жин:",
        distance: "Нарнаас тээш зай:",
        day: "Өдрийн урт:",
        year: "Жилийн урт:",
        moons: "Дагуулууд:",
        rings: "Бөгж:",
        atmosphere: "Агаар мандал:",
        moonPlanetLabel: "Гариг:",
        moonFactTitle: "🔭 Сонирхолтой баримт",
        fact: "🔭 Сонирхолтой баримт",
        footer: "🌌 Папирусын сансрын адал явдал © 2026",
        close: "Хаах",
        halloweenOn: "🎃 Хэллоуин",
        halloweenOff: "🌌 Энгийн загвар"
    }
};
window.languages = languages;

/* =========================================================
   🪐 ПЛАНЕТЫ (С ПОЛНОЙ ПОДДЕРЖКОЙ ВСЕХ 13 ЯЗЫКОВ)
   ========================================================= */
const planets = {
    "Меркурий": {
        icon: "☿",
        ru: { name: "Меркурий", description: "Ближайшая к Солнцу планета.", temperature: "от −180°C до +430°C", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57,9 млн км", day: "58,6 земных суток", year: "88 земных суток", moons: "0", rings: "Нет", atmosphere: "Практически отсутствует", fact: "Меркурий — самая маленькая планета Солнечной системы." },
        kk: { name: "Меркурий", description: "Күнге ең жақын ғаламшар.", temperature: "−180°C-тан +430°C-қа дейін", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57,9 млн км", day: "58,6 Жер тәулігі", year: "88 Жер тәулігі", moons: "0", rings: "Жоқ", atmosphere: "Іс жүзінде жоқ", fact: "Меркурий — Күн жүйесіндегі ең кішкентай ғаламшар." },
        cs: { name: "Merkur", description: "Planeta nejbližší Slunci.", temperature: "od −180 °C do +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 mil. km", day: "58,6 pozemského dne", year: "88 pozemských dní", moons: "0", rings: "Ne", atmosphere: "Téměř žádná", fact: "Merkur je nejmenší planeta Sluneční soustavy." },
        en: { name: "Mercury", description: "The planet closest to the Sun.", temperature: "−180°C to +430°C", diameter: "4,879 km", mass: "3.30 × 10²³ kg", distance: "57.9 million km", day: "58.6 Earth days", year: "88 Earth days", moons: "0", rings: "No", atmosphere: "Almost none", fact: "Mercury is the smallest planet in the Solar System." },
        de: { name: "Merkur", description: "Der sonnennächste Planet.", temperature: "−180 °C bis +430 °C", diameter: "4.879 km", mass: "3,30 × 10²³ kg", distance: "57,9 Mio. km", day: "58,6 Erdtage", year: "88 Erdtage", moons: "0", rings: "Nein", atmosphere: "Fast keine", fact: "Merkur ist der kleinste Planet des Sonnensystems." },
        fr: { name: "Mercure", description: "La planète la plus proche du Soleil.", temperature: "de −180 °C à +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 millions de km", day: "58,6 jours terrestres", year: "88 jours terrestres", moons: "0", rings: "Non", atmosphere: "Presque inexistante", fact: "Mercure est la plus petite planète du Système solaire." },
        es: { name: "Mercurio", description: "El planeta más cercano al Sol.", temperature: "de −180 °C a +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 millones de km", day: "58,6 días terrestres", year: "88 días terrestres", moons: "0", rings: "No", atmosphere: "Prácticamente ausente", fact: "Mercurio es el planeta más pequeño del Sistema Solar." },
        it: { name: "Mercurio", description: "Il pianeta più vicino al Sole.", temperature: "da −180 °C a +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 milioni di km", day: "58,6 giorni terrestri", year: "88 giorni terrestri", moons: "0", rings: "No", atmosphere: "Quasi assente", fact: "Mercurio è il pianeta più piccolo del Sistema Solare." },
        pl: { name: "Merkury", description: "Planeta położona najbliżej Słońca.", temperature: "od −180 °C do +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 mln km", day: "58,6 dnia ziemskiego", year: "88 dni ziemskich", moons: "0", rings: "Brak", atmosphere: "Praktycznie brak", fact: "Merkury to najmniejsza planeta Układu Słonecznego." },
        nl: { name: "Mercurius", description: "De planeet die het dichtst bij de zon staat.", temperature: "−180 °C tot +430 °C", diameter: "4.879 km", mass: "3,30 × 10²³ kg", distance: "57,9 miljoen km", day: "58,6 aarddagen", year: "88 aarddagen", moons: "0", rings: "Geen", atmosphere: "Vrijwel afwezig", fact: "Mercurius is de kleinste planeet van het zonnestelsel." },
        uk: { name: "Меркурій", description: "Найближча до Сонця планета.", temperature: "від −180°C до +430°C", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57,9 млн км", day: "58,6 земної доби", year: "88 земних діб", moons: "0", rings: "Немає", atmosphere: "Практично відсутня", fact: "Меркурій — найменша планета Сонячної системи." },
        bg: { name: "Меркурий", description: "Най-близката до Слънцето планета.", temperature: "от −180°C до +430°C", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57,9 млн км", day: "58,6 земни денонощия", year: "88 земни денонощия", moons: "0", rings: "Няма", atmosphere: "Почти липсва", fact: "Меркурий е най-малката планета в Слънчевата система." },
        mn: { name: "Буд гариг", description: "Нарнаас хамгийн ойр гариг.", temperature: "−180°C-аас +430°C", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57.9 сая км", day: "58.6 дэлхийн хоног", year: "88 дэлхийн хоног", moons: "0", rings: "Байхгүй", atmosphere: "Бараг байхгүй", fact: "Буд гариг нь Нарны системийн хамгийн жижиг гариг юм." }
    },
    "Венера": {
        icon: "♀",
        ru: { name: "Венера", description: "Самая горячая планета.", temperature: "около +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108,2 млн км", day: "243 земных суток", year: "224,7 земных суток", moons: "0", rings: "Нет", atmosphere: "Углекислый газ", fact: "На Венере температура выше, чем на Меркурии." },
        kk: { name: "Шолпан", description: "Ең ыстық ғаламшар.", temperature: "шамамен +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108,2 млн км", day: "243 Жер тәулігі", year: "224,7 Жер тәулігі", moons: "0", rings: "Жоқ", atmosphere: "Көмірқышқыл газы", fact: "Шолпандағы температура Меркурийден де жоғары." },
        cs: { name: "Venuše", description: "Nejteplejší planeta.", temperature: "asi +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 mil. km", day: "243 pozemských dní", year: "224,7 pozemského dne", moons: "0", rings: "Ne", atmosphere: "Oxid uhličitý", fact: "Venuše je teplejší než Merkur." },
        en: { name: "Venus", description: "The hottest planet.", temperature: "about +465°C", diameter: "12,104 km", mass: "4.87 × 10²⁴ kg", distance: "108.2 million km", day: "243 Earth days", year: "224.7 Earth days", moons: "0", rings: "No", atmosphere: "Carbon dioxide", fact: "Venus is hotter than Mercury." },
        de: { name: "Venus", description: "Der heißeste Planet.", temperature: "etwa +465 °C", diameter: "12.104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 Mio. km", day: "243 Erdtage", year: "224,7 Erdtage", moons: "0", rings: "Nein", atmosphere: "Kohlendioxid", fact: "Die Venus ist heißer als Merkur." },
        fr: { name: "Vénus", description: "La planète la plus chaude.", temperature: "environ +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 millions de km", day: "243 jours terrestres", year: "224,7 jours terrestres", moons: "0", rings: "Non", atmosphere: "Dioxyde de carbone", fact: "Vénus est plus chaude que Mercure." },
        es: { name: "Venus", description: "El planeta más caliente.", temperature: "unos +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 millones de km", day: "243 días terrestres", year: "224,7 días terrestres", moons: "0", rings: "No", atmosphere: "Dióxido de carbono", fact: "Venus es más caliente que Mercurio." },
        it: { name: "Venere", description: "Il pianeta più caldo.", temperature: "circa +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 milioni di km", day: "243 giorni terrestri", year: "224,7 giorni terrestri", moons: "0", rings: "No", atmosphere: "Anidride carbonica", fact: "Venere è più calda di Mercurio." },
        pl: { name: "Wenus", description: "Najgorętsza planeta.", temperature: "około +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 mln km", day: "243 dni ziemskich", year: "224,7 dnia ziemskiego", moons: "0", rings: "Brak", atmosphere: "Dwutlenek węgla", fact: "Wenus jest gorętsza niż Merkury." },
        nl: { name: "Venus", description: "De heetste planeet.", temperature: "ongeveer +465 °C", diameter: "12.104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 miljoen km", day: "243 aarddagen", year: "224,7 aarddagen", moons: "0", rings: "Geen", atmosphere: "Kooldioxide", fact: "Venus is heter dan Mercurius." },
        uk: { name: "Венера", description: "Найгарячіша планета.", temperature: "близько +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108,2 млн км", day: "243 земні доби", year: "224,7 земної доби", moons: "0", rings: "Немає", atmosphere: "Вуглекислий газ", fact: "На Венері температура вища, ніж на Меркурії." },
        bg: { name: "Венера", description: "Най-горещата планета.", temperature: "около +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108,2 млн км", day: "243 земни денонощия", year: "224,7 земни денонощия", moons: "0", rings: "Няма", atmosphere: "Въглероден диоксид", fact: "Венера е по-гореща от Меркурий." },
        mn: { name: "Сугар гариг", description: "Хамгийн халуун гариг.", temperature: "ойролцоогоор +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108.2 сая км", day: "243 дэлхийн хоног", year: "224.7 дэлхийн хоног", moons: "0", rings: "Байхгүй", atmosphere: "Нүүрсхүчлийн хий", fact: "Сугар гариг нь Буд гаригаас илүү халуун." }
    },
    "Земля": {
        icon: "🌍",
        ru: { name: "Земля", description: "Наш родной дом.", temperature: "в среднем +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149,6 млн км", day: "23 ч 56 мин", year: "365,25 суток", moons: "1", rings: "Нет", atmosphere: "Азот и кислород", fact: "Земля — единственная известная планета с жизнью." },
        kk: { name: "Жер", description: "Біздің туған ғаламшарымыз.", temperature: "орташа +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149,6 млн км", day: "23 сағ 56 мин", year: "365,25 тәулік", moons: "1", rings: "Жоқ", atmosphere: "Азот және оттегі", fact: "Жер — тіршілік бар екені белгілі жалғыз ғаламшар." },
        cs: { name: "Země", description: "Náš domov.", temperature: "průměrně +15 °C", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 mil. km", day: "23 h 56 min", year: "365,25 dne", moons: "1", rings: "Ne", atmosphere: "Dusík a kyslík", fact: "Země je jediná známá planeta s životem." },
        en: { name: "Earth", description: "Our home planet.", temperature: "average +15°C", diameter: "12,742 km", mass: "5.97 × 10²⁴ kg", distance: "149.6 million km", day: "23 h 56 min", year: "365.25 days", moons: "1", rings: "No", atmosphere: "Nitrogen and oxygen", fact: "Earth is the only known planet with life." },
        de: { name: "Erde", description: "Unser Heimatplanet.", temperature: "durchschnittlich +15 °C", diameter: "12.742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 Mio. km", day: "23 h 56 min", year: "365,25 Tage", moons: "1", rings: "Nein", atmosphere: "Stickstoff und Sauerstoff", fact: "Die Erde ist der einzige bekannte Planet mit Leben." },
        fr: { name: "Terre", description: "Notre planète d'origine.", temperature: "en moyenne +15 °C", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 millions de km", day: "23 h 56 min", year: "365,25 jours", moons: "1", rings: "Non", atmosphere: "Azote et oxygène", fact: "La Terre est la seule planète connue abritant la vie." },
        es: { name: "Tierra", description: "Nuestro hogar.", temperature: "unos +15 °C de media", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 millones de km", day: "23 h 56 min", year: "365,25 días", moons: "1", rings: "No", atmosphere: "Nitrógeno y oxígeno", fact: "La Tierra es el único planeta conocido con vida." },
        it: { name: "Terra", description: "La nostra casa.", temperature: "in media +15 °C", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 milioni di km", day: "23 h 56 min", year: "365,25 giorni", moons: "1", rings: "No", atmosphere: "Azoto e ossigeno", fact: "La Terra è l'unico pianeta conosciuto con vita." },
        pl: { name: "Ziemia", description: "Nasz rodzinny dom.", temperature: "średnio +15 °C", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 mln km", day: "23 h 56 min", year: "365,25 dnia", moons: "1", rings: "Brak", atmosphere: "Azot i tlen", fact: "Ziemia to jedyna znana planeta z życiem." },
        nl: { name: "Aarde", description: "Onze thuisplaneet.", temperature: "gemiddeld +15 °C", diameter: "12.742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 miljoen km", day: "23 u 56 min", year: "365,25 dagen", moons: "1", rings: "Geen", atmosphere: "Stikstof en zuurstof", fact: "De Aarde is de enige bekende planeet met leven." },
        uk: { name: "Земля", description: "Наш рідний дім.", temperature: "у середньому +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149,6 млн км", day: "23 год 56 хв", year: "365,25 доби", moons: "1", rings: "Немає", atmosphere: "Азот і кисень", fact: "Земля — єдина відома планета з життям." },
        bg: { name: "Земя", description: "Нашият роден дом.", temperature: "средно +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149,6 млн км", day: "23 ч 56 мин", year: "365,25 денонощия", moons: "1", rings: "Няма", atmosphere: "Азот и кислород", fact: "Земята е единствената известна планета с живот." },
        mn: { name: "Дэлхий", description: "Бидний төрөлх гэр.", temperature: "дунджаар +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149.6 сая км", day: "23 цаг 56 мин", year: "365.25 хоног", moons: "1", rings: "Байхгүй", atmosphere: "Азот ба хүчилтөрөгч", fact: "Дэлхий бол амьдрал байгаа нь мэдэгдэж буй цорын ганц гариг юм." }
    },
    "Марс": {
        icon: "🔴",
        ru: { name: "Марс", description: "Красная планета.", temperature: "около −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227,9 млн км", day: "24 ч 37 мин", year: "687 земных суток", moons: "2", rings: "Нет", atmosphere: "Углекислый газ", fact: "На Марсе находится крупнейший вулкан Солнечной системы — Олимп." },
        kk: { name: "Марс", description: "Қызыл ғаламшар.", temperature: "шамамен −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227,9 млн км", day: "24 сағ 37 мин", year: "687 Жер тәулігі", moons: "2", rings: "Жоқ", atmosphere: "Көмірқышқыл газы", fact: "Марста Күн жүйесіндегі ең үлкен жанартау — Олимп орналасқан." },
        cs: { name: "Mars", description: "Rudá planeta.", temperature: "asi −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 mil. km", day: "24 h 37 min", year: "687 pozemských dní", moons: "2", rings: "Ne", atmosphere: "Oxid uhličitý", fact: "Na Marsu se nachází největší sopka Sluneční soustavy, Olympus." },
        en: { name: "Mars", description: "The Red Planet.", temperature: "about −63°C", diameter: "6,779 km", mass: "6.42 × 10²³ kg", distance: "227.9 million km", day: "24 h 37 min", year: "687 Earth days", moons: "2", rings: "No", atmosphere: "Carbon dioxide", fact: "Mars is home to Olympus Mons, the largest volcano in the Solar System." },
        de: { name: "Mars", description: "Der Rote Planet.", temperature: "etwa −63 °C", diameter: "6.779 km", mass: "6,42 × 10²³ kg", distance: "227,9 Mio. km", day: "24 h 37 min", year: "687 Erdtage", moons: "2", rings: "Nein", atmosphere: "Kohlendioxid", fact: "Auf dem Mars befindet sich Olympus Mons, der größte Vulkan des Sonnensystems." },
        fr: { name: "Mars", description: "La planète rouge.", temperature: "environ −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 millions de km", day: "24 h 37 min", year: "687 jours terrestres", moons: "2", rings: "Non", atmosphere: "Dioxyde de carbone", fact: "Mars abrite Olympus Mons, le plus grand volcan du Système solaire." },
        es: { name: "Marte", description: "El planeta rojo.", temperature: "unos −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 millones de km", day: "24 h 37 min", year: "687 días terrestres", moons: "2", rings: "No", atmosphere: "Dióxido de carbono", fact: "En Marte se encuentra el Monte Olimpo, el mayor volcán del Sistema Solar." },
        it: { name: "Marte", description: "Il pianeta rosso.", temperature: "circa −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 milioni di km", day: "24 h 37 min", year: "687 giorni terrestri", moons: "2", rings: "No", atmosphere: "Anidride carbonica", fact: "Su Marte si trova il Monte Olimpo, il vulcano più grande del Sistema Solare." },
        pl: { name: "Mars", description: "Czerwona planeta.", temperature: "około −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 mln km", day: "24 h 37 min", year: "687 dni ziemskich", moons: "2", rings: "Brak", atmosphere: "Dwutlenek węgla", fact: "Na Marsie znajduje się Olympus Mons, największy wulkan Układu Słonecznego." },
        nl: { name: "Mars", description: "De rode planeet.", temperature: "ongeveer −63 °C", diameter: "6.779 km", mass: "6,42 × 10²³ kg", distance: "227,9 miljoen km", day: "24 u 37 min", year: "687 aarddagen", moons: "2", rings: "Geen", atmosphere: "Kooldioxide", fact: "Op Mars ligt Olympus Mons, de grootste vulkaan van het zonnestelsel." },
        uk: { name: "Марс", description: "Червона планета.", temperature: "близько −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227,9 млн км", day: "24 год 37 хв", year: "687 земних діб", moons: "2", rings: "Немає", atmosphere: "Вуглекислий газ", fact: "На Марсі розташований найбільший вулкан Сонячної системи — Олімп." },
        bg: { name: "Марс", description: "Червената планета.", temperature: "около −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227,9 млн км", day: "24 ч 37 мин", year: "687 земни денонощия", moons: "2", rings: "Няма", atmosphere: "Въглероден диоксид", fact: "На Марс се намира най-големият вулкан в Слънчевата система — Олимп." },
        mn: { name: "Ангараг гариг", description: "Улаан гариг.", temperature: "ойролцоогоор −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227.9 сая км", day: "24 цаг 37 мин", year: "687 дэлхийн хоног", moons: "2", rings: "Байхгүй", atmosphere: "Нүүрсхүчлийн хий", fact: "Ангараг дээр Нарны системийн хамгийн том галт уул болох Олимп оршдог." }
    },
    "Юпитер": {
        icon: "🟠",
        ru: { name: "Юпитер", description: "Крупнейшая планета Солнечной системы.", temperature: "около −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778,5 млн км", day: "9 ч 56 мин", year: "11,86 земных лет", moons: "95+", rings: "Есть", atmosphere: "Водород и гелий", fact: "Большое Красное Пятно — гигантский шторм, существующий сотни лет." },
        kk: { name: "Юпитер", description: "Күн жүйесіндегі ең үлкен ғаламшар.", temperature: "шамамен −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778,5 млн км", day: "9 сағ 56 мин", year: "11,86 Жер жылы", moons: "95+", rings: "Бар", atmosphere: "Сутегі және гелий", fact: "Үлкен Қызыл Дақ — жүздеген жыл бойы өмір сүріп келе жатқан алып дауыл." },
        cs: { name: "Jupiter", description: "Největší planeta Sluneční soustavy.", temperature: "asi −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 mil. km", day: "9 h 56 min", year: "11,86 pozemského roku", moons: "95+", rings: "Ano", atmosphere: "Vodík a helium", fact: "Velká rudá skvrna je obrovská bouře, která trvá stovky let." },
        en: { name: "Jupiter", description: "The largest planet in the Solar System.", temperature: "about −110°C", diameter: "139,820 km", mass: "1.90 × 10²⁷ kg", distance: "778.5 million km", day: "9 h 56 min", year: "11.86 Earth years", moons: "95+", rings: "Yes", atmosphere: "Hydrogen and helium", fact: "The Great Red Spot is a giant storm that has lasted for centuries." },
        de: { name: "Jupiter", description: "Der größte Planet des Sonnensystems.", temperature: "etwa −110 °C", diameter: "139.820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 Mio. km", day: "9 h 56 min", year: "11,86 Erdenjahre", moons: "95+", rings: "Ja", atmosphere: "Wasserstoff und Helium", fact: "Der Große Rote Fleck ist ein riesiger Sturm, der seit Jahrhunderten besteht." },
        fr: { name: "Jupiter", description: "La plus grande planète du Système solaire.", temperature: "environ −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 millions de km", day: "9 h 56 min", year: "11,86 années terrestres", moons: "95+", rings: "Oui", atmosphere: "Hydrogène et hélium", fact: "La Grande Tache rouge est une gigantesque tempête qui dure depuis des siècles." },
        es: { name: "Júpiter", description: "El planeta más grande del Sistema Solar.", temperature: "unos −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 millones de km", day: "9 h 56 min", year: "11,86 años terrestres", moons: "95+", rings: "Sí", atmosphere: "Hidrógeno y helio", fact: "La Gran Mancha Roja es una tormenta gigante que dura siglos." },
        it: { name: "Giove", description: "Il pianeta più grande del Sistema Solare.", temperature: "circa −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 milioni di km", day: "9 h 56 min", year: "11,86 anni terrestri", moons: "95+", rings: "Sì", atmosphere: "Idrogeno ed elio", fact: "La Grande Macchia Rossa è una tempesta gigantesca attiva da secoli." },
        pl: { name: "Jowisz", description: "Największa planeta Układu Słonecznego.", temperature: "około −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 mln km", day: "9 h 56 min", year: "11,86 roku ziemskiego", moons: "95+", rings: "Są", atmosphere: "Wodór i hel", fact: "Wielka Czerwona Plama to gigantyczny sztorm trwający od stuleci." },
        nl: { name: "Jupiter", description: "De grootste planeet van het zonnestelsel.", temperature: "ongeveer −110 °C", diameter: "139.820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 miljoen km", day: "9 u 56 min", year: "11,86 aardjaren", moons: "95+", rings: "Ja", atmosphere: "Waterstof en helium", fact: "De Grote Rode Vlek is een enorme storm die al eeuwen woedt." },
        uk: { name: "Юпітер", description: "Найбільша планета Сонячної системи.", temperature: "близько −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778,5 млн км", day: "9 год 56 хв", year: "11,86 земного року", moons: "95+", rings: "Є", atmosphere: "Водень і гелій", fact: "Велика Червона Пляма — гігантський шторм, який існує сотні років." },
        bg: { name: "Юпитер", description: "Най-голямата планета в Слънчевата система.", temperature: "около −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778,5 млн км", day: "9 ч 56 мин", year: "11,86 земни години", moons: "95+", rings: "Има", atmosphere: "Водород и хелий", fact: "Голямото червено петно е гигантска буря, съществуваща от векове." },
        mn: { name: "Бархасбадь гариг", description: "Нарны системийн хамгийн том гариг.", temperature: "ойролцоогоор −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778.5 сая км", day: "9 цаг 56 мин", year: "11.86 дэлхийн жил", moons: "95+", rings: "Бий", atmosphere: "Устөрөгч ба гели", fact: "Их Улаан Толбо нь хэдэн зуун жил үргэлжилж буй аварга шуурга юм." }
    },
    "Сатурн": {
        icon: "🪐",
        ru: { name: "Сатурн", description: "Планета с великолепными кольцами.", temperature: "около −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1,43 млрд км", day: "10 ч 42 мин", year: "29,45 земных лет", moons: "140+", rings: "Есть", atmosphere: "Водород и гелий", fact: "Кольца Сатурна состоят преимущественно из льда и камней." },
        kk: { name: "Сатурн", description: "Керемет сақиналары бар ғаламшар.", temperature: "шамамен −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1,43 млрд км", day: "10 сағ 42 мин", year: "29,45 Жер жылы", moons: "140+", rings: "Бар", atmosphere: "Сутегі және гелий", fact: "Сатурнның сақиналары негізінен мұз бен тастардан тұрады." },
        cs: { name: "Saturn", description: "Planeta s nádhernými prstenci.", temperature: "asi −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 mld. km", day: "10 h 42 min", year: "29,45 pozemského roku", moons: "140+", rings: "Ano", atmosphere: "Vodík a helium", fact: "Saturnovy prstence se skládají převážně z ledu a hornin." },
        en: { name: "Saturn", description: "A planet with magnificent rings.", temperature: "about −140°C", diameter: "116,460 km", mass: "5.68 × 10²⁶ kg", distance: "1.43 billion km", day: "10 h 42 min", year: "29.45 Earth years", moons: "140+", rings: "Yes", atmosphere: "Hydrogen and helium", fact: "Saturn's rings are made mostly of ice and rock." },
        de: { name: "Saturn", description: "Ein Planet mit prächtigen Ringen.", temperature: "etwa −140 °C", diameter: "116.460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 Mrd. km", day: "10 h 42 min", year: "29,45 Erdenjahre", moons: "140+", rings: "Ja", atmosphere: "Wasserstoff und Helium", fact: "Die Ringe des Saturn bestehen hauptsächlich aus Eis und Gestein." },
        fr: { name: "Saturne", description: "Une planète aux magnifiques anneaux.", temperature: "environ −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 milliard de km", day: "10 h 42 min", year: "29,45 années terrestres", moons: "140+", rings: "Oui", atmosphere: "Hydrogène et hélium", fact: "Les anneaux de Saturne sont principalement composés de glace et de roches." },
        es: { name: "Saturno", description: "Un planeta con anillos magníficos.", temperature: "unos −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1430 millones de km", day: "10 h 42 min", year: "29,45 años terrestres", moons: "140+", rings: "Sí", atmosphere: "Hidrógeno y helio", fact: "Los anillos de Saturno están formados principalmente por hielo y roca." },
        it: { name: "Saturno", description: "Un pianeta con anelli magnifici.", temperature: "circa −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 miliardi di km", day: "10 h 42 min", year: "29,45 anni terrestri", moons: "140+", rings: "Sì", atmosphere: "Idrogeno ed elio", fact: "Gli anelli di Saturno sono composti soprattutto da ghiaccio e rocce." },
        pl: { name: "Saturn", description: "Planeta o wspaniałych pierścieniach.", temperature: "około −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 mld km", day: "10 h 42 min", year: "29,45 roku ziemskiego", moons: "140+", rings: "Są", atmosphere: "Wodór i hel", fact: "Pierścienie Saturna składają się głównie z lodu i skał." },
        nl: { name: "Saturnus", description: "Een planeet met schitterende ringen.", temperature: "ongeveer −140 °C", diameter: "116.460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 miljard km", day: "10 u 42 min", year: "29,45 aardjaren", moons: "140+", rings: "Ja", atmosphere: "Waterstof en helium", fact: "De ringen van Saturnus bestaan vooral uit ijs en gesteente." },
        uk: { name: "Сатурн", description: "Планета з чудовими кільцями.", temperature: "близько −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1,43 млрд км", day: "10 год 42 хв", year: "29,45 земного року", moons: "140+", rings: "Є", atmosphere: "Водень і гелій", fact: "Кільця Сатурна складаються переважно з льоду та каменів." },
        bg: { name: "Сатурн", description: "Планета с великолепни пръстени.", temperature: "около −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1,43 млрд км", day: "10 ч 42 мин", year: "29,45 земни години", moons: "140+", rings: "Има", atmosphere: "Водород и хелий", fact: "Пръстените на Сатурн се състоят предимно от лед и скали." },
        mn: { name: "Санчир гариг", description: "Гайхалтай бөгжтэй гариг.", temperature: "ойролцоогоор −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1.43 тэрбум км", day: "10 цаг 42 мин", year: "29.45 дэлхийн жил", moons: "140+", rings: "Бий", atmosphere: "Устөрөгч ба гели", fact: "Санчирын бөгж нь голчлон мөс болон чулуунаас тогтоно." }
    },
    "Уран": {
        icon: "🔵",
        ru: { name: "Уран", description: "Ледяной гигант.", temperature: "около −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2,87 млрд км", day: "17 ч 14 мин", year: "84 земных года", moons: "27", rings: "Есть", atmosphere: "Водород, гелий и метан", fact: "Уран вращается почти лёжа на боку." },
        kk: { name: "Уран", description: "Мұзды алып.", temperature: "шамамен −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2,87 млрд км", day: "17 сағ 14 мин", year: "84 Жер жылы", moons: "27", rings: "Бар", atmosphere: "Сутегі, гелий және метан", fact: "Уран өз осінде бүйірімен жатқандай айналады." },
        cs: { name: "Uran", description: "Ledový obr.", temperature: "asi −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 mld. km", day: "17 h 14 min", year: "84 pozemských let", moons: "27", rings: "Ano", atmosphere: "Vodík, helium a metan", fact: "Uran se otáčí téměř naležato." },
        en: { name: "Uranus", description: "An ice giant.", temperature: "about −195°C", diameter: "50,724 km", mass: "8.68 × 10²⁵ kg", distance: "2.87 billion km", day: "17 h 14 min", year: "84 Earth years", moons: "27", rings: "Yes", atmosphere: "Hydrogen, helium and methane", fact: "Uranus rotates almost on its side." },
        de: { name: "Uranus", description: "Ein Eisriese.", temperature: "etwa −195 °C", diameter: "50.724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 Mrd. km", day: "17 h 14 min", year: "84 Erdenjahre", moons: "27", rings: "Ja", atmosphere: "Wasserstoff, Helium und Methan", fact: "Uranus dreht sich fast auf der Seite." },
        fr: { name: "Uranus", description: "Une géante de glace.", temperature: "environ −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 milliards de km", day: "17 h 14 min", year: "84 années terrestres", moons: "27", rings: "Oui", atmosphere: "Hydrogène, hélium et méthane", fact: "Uranus tourne presque sur le côté." },
        es: { name: "Urano", description: "Un gigante de hielo.", temperature: "unos −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2870 millones de km", day: "17 h 14 min", year: "84 años terrestres", moons: "27", rings: "Sí", atmosphere: "Hidrógeno, helio y metano", fact: "Urano gira casi tumbado de lado." },
        it: { name: "Urano", description: "Un gigante ghiacciato.", temperature: "circa −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 miliardi di km", day: "17 h 14 min", year: "84 anni terrestri", moons: "27", rings: "Sì", atmosphere: "Idrogeno, elio e metano", fact: "Urano ruota quasi su un fianco." },
        pl: { name: "Uran", description: "Lodowy olbrzym.", temperature: "około −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 mld km", day: "17 h 14 min", year: "84 lat ziemskich", moons: "27", rings: "Są", atmosphere: "Wodór, hel i metan", fact: "Uran obraca się niemal leżąc na boku." },
        nl: { name: "Uranus", description: "Een ijsreus.", temperature: "ongeveer −195 °C", diameter: "50.724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 miljard km", day: "17 u 14 min", year: "84 aardjaren", moons: "27", rings: "Ja", atmosphere: "Waterstof, helium en methaan", fact: "Uranus draait bijna op zijn kant." },
        uk: { name: "Уран", description: "Крижаний гігант.", temperature: "близько −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2,87 млрд км", day: "17 год 14 хв", year: "84 земні роки", moons: "27", rings: "Є", atmosphere: "Водень, гелій і метан", fact: "Уран обертається майже лежачи на боці." },
        bg: { name: "Уран", description: "Леден гигант.", temperature: "около −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2,87 млрд км", day: "17 ч 14 мин", year: "84 земни години", moons: "27", rings: "Има", atmosphere: "Водород, хелий и метан", fact: "Уран се върти почти легнал настрани." },
        mn: { name: "Тэнгэрийн ван гариг", description: "Мөсөн аварга.", temperature: "ойролцоогоор −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2.87 тэрбум км", day: "17 цаг 14 мин", year: "84 дэлхийн жил", moons: "27", rings: "Бий", atmosphere: "Устөрөгч, гели ба метан", fact: "Тэнгэрийн ван гариг бараг хажуугаараа хэвтсэн мэт эргэдэг." }
    },
    "Нептун": {
        icon: "🔵",
        ru: { name: "Нептун", description: "Самая далёкая планета.", temperature: "около −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4,50 млрд км", day: "16 ч 6 мин", year: "164,8 земных года", moons: "14", rings: "Есть", atmosphere: "Водород, гелий и метан", fact: "На Нептуне дуют одни из самых быстрых ветров в Солнечной системе." },
        kk: { name: "Нептун", description: "Күннен ең алыс ғаламшар.", temperature: "шамамен −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4,50 млрд км", day: "16 сағ 6 мин", year: "164,8 Жер жылы", moons: "14", rings: "Бар", atmosphere: "Сутегі, гелий және метан", fact: "Нептунда Күн жүйесіндегі ең жылдам желдердің кейбірі соғады." },
        cs: { name: "Neptun", description: "Nejvzdálenější planeta.", temperature: "asi −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 mld. km", day: "16 h 6 min", year: "164,8 pozemského roku", moons: "14", rings: "Ano", atmosphere: "Vodík, helium a metan", fact: "Na Neptunu vanou jedny z nejrychlejších větrů ve Sluneční soustavě." },
        en: { name: "Neptune", description: "The most distant planet.", temperature: "about −200°C", diameter: "49,244 km", mass: "1.02 × 10²⁶ kg", distance: "4.50 billion km", day: "16 h 6 min", year: "164.8 Earth years", moons: "14", rings: "Yes", atmosphere: "Hydrogen, helium and methane", fact: "Neptune has some of the fastest winds in the Solar System." },
        de: { name: "Neptun", description: "Der am weitesten entfernte Planet.", temperature: "etwa −200 °C", diameter: "49.244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 Mrd. km", day: "16 h 6 min", year: "164,8 Erdenjahre", moons: "14", rings: "Ja", atmosphere: "Wasserstoff, Helium und Methan", fact: "Auf Neptun herrschen einige der schnellsten Winde im Sonnensystem." },
        fr: { name: "Neptune", description: "La planète la plus éloignée.", temperature: "environ −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 milliards de km", day: "16 h 6 min", year: "164,8 années terrestres", moons: "14", rings: "Oui", atmosphere: "Hydrogène, hélium et méthane", fact: "Neptune possède certains des vents les plus rapides du Système solaire." },
        es: { name: "Neptuno", description: "El planeta más lejano.", temperature: "unos −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4500 millones de km", day: "16 h 6 min", year: "164,8 años terrestres", moons: "14", rings: "Sí", atmosphere: "Hidrógeno, helio y metano", fact: "En Neptuno soplan algunos de los vientos más rápidos del Sistema Solar." },
        it: { name: "Nettuno", description: "Il pianeta più lontano.", temperature: "circa −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 miliardi di km", day: "16 h 6 min", year: "164,8 anni terrestri", moons: "14", rings: "Sì", atmosphere: "Idrogeno, elio e metano", fact: "Su Nettuno soffiano alcuni dei venti più veloci del Sistema Solare." },
        pl: { name: "Neptun", description: "Najdalsza planeta.", temperature: "około −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 mld km", day: "16 h 6 min", year: "164,8 roku ziemskiego", moons: "14", rings: "Są", atmosphere: "Wodór, hel i metan", fact: "Na Neptunie wieją jedne z najszybszych wiatrów w Układzie Słonecznym." },
        nl: { name: "Neptunus", description: "De verst verwijderde planeet.", temperature: "ongeveer −200 °C", diameter: "49.244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 miljard km", day: "16 u 6 min", year: "164,8 aardjaren", moons: "14", rings: "Ja", atmosphere: "Waterstof, helium en methaan", fact: "Op Neptunus waaien enkele van de snelste winden in het zonnestelsel." },
        uk: { name: "Нептун", description: "Найдальша планета.", temperature: "близько −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4,50 млрд км", day: "16 год 6 хв", year: "164,8 земного року", moons: "14", rings: "Є", atmosphere: "Водень, гелій і метан", fact: "На Нептуні дмуть одні з найшвидших вітрів у Сонячній системі." },
        bg: { name: "Нептун", description: "Най-далечната планета.", temperature: "около −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4,50 млрд км", day: "16 ч 6 мин", year: "164,8 земни години", moons: "14", rings: "Има", atmosphere: "Водород, хелий и метан", fact: "На Нептун духат едни от най-силните ветрове в Слънчевата система." },
        mn: { name: "Далайн ван гариг", description: "Хамгийн алслагдсан гариг.", temperature: "ойролцоогоор −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4.50 тэрбум км", day: "16 цаг 6 мин", year: "164.8 дэлхийн жил", moons: "14", rings: "Бий", atmosphere: "Устөрөгч, гели ба метан", fact: "Далайн ван дээр Нарны системийн хамгийн хүчтэй салхинуудын зарим нь салхилдаг." }
    },
    "Плутон": {
        icon: "🧊",
        ru: { name: "Плутон", description: "Карликовая планета пояса Койпера.", temperature: "около −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "около 5,9 млрд км", day: "153,3 часа", year: "248 земных лет", moons: "5", rings: "Нет", atmosphere: "Азот, метан и угарный газ", fact: "Плутон был классифицирован как карликовая планета в 2006 году." },
        kk: { name: "Плутон", description: "Койпер белдеуіндегі ергежейлі ғаламшар.", temperature: "шамамен −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "шамамен 5,9 млрд км", day: "153,3 сағат", year: "248 Жер жылы", moons: "5", rings: "Жоқ", atmosphere: "Азот, метан және көміртек тотығы", fact: "Плутон 2006 жылы ергежейлі ғаламшар ретінде жіктелді." },
        cs: { name: "Pluto", description: "Trpasličí planeta Kuiperova pásu.", temperature: "asi −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "asi 5,9 mld. km", day: "153,3 hodiny", year: "248 pozemských let", moons: "5", rings: "Ne", atmosphere: "Dusík, metan a oxid uhelnatý", fact: "Pluto bylo v roce 2006 klasifikováno jako trpasličí planeta." },
        en: { name: "Pluto", description: "A dwarf planet in the Kuiper Belt.", temperature: "about −230°C", diameter: "2,377 km", mass: "1.31 × 10²² kg", distance: "about 5.9 billion km", day: "153.3 hours", year: "248 Earth years", moons: "5", rings: "No", atmosphere: "Nitrogen, methane and carbon monoxide", fact: "Pluto was classified as a dwarf planet in 2006." },
        de: { name: "Pluto", description: "Ein Zwergplanet im Kuipergürtel.", temperature: "etwa −230 °C", diameter: "2.377 km", mass: "1,31 × 10²² kg", distance: "etwa 5,9 Mrd. km", day: "153,3 Stunden", year: "248 Erdenjahre", moons: "5", rings: "Nein", atmosphere: "Stickstoff, Methan und Kohlenmonoxid", fact: "Pluto wurde 2006 als Zwergplanet klassifiziert." },
        fr: { name: "Pluton", description: "Une planète naine de la ceinture de Kuiper.", temperature: "environ −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "environ 5,9 milliards de km", day: "153,3 heures", year: "248 années terrestres", moons: "5", rings: "Non", atmosphere: "Azote, méthane et monoxyde de carbone", fact: "Pluton a été classée comme planète naine en 2006." },
        es: { name: "Plutón", description: "Un planeta enano del cinturón de Kuiper.", temperature: "unos −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "unos 5900 millones de km", day: "153,3 horas", year: "248 años terrestres", moons: "5", rings: "No", atmosphere: "Nitrógeno, metano y monóxido de carbono", fact: "Plutón fue clasificado como planeta enano en 2006." },
        it: { name: "Plutone", description: "Un pianeta nano della fascia di Kuiper.", temperature: "circa −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "circa 5,9 miliardi di km", day: "153,3 ore", year: "248 anni terrestri", moons: "5", rings: "No", atmosphere: "Azoto, metano e monossido di carbonio", fact: "Plutone è stato classificato come pianeta nano nel 2006." },
        pl: { name: "Pluton", description: "Planeta karłowata w pasie Kuipera.", temperature: "około −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "około 5,9 mld km", day: "153,3 godziny", year: "248 lat ziemskich", moons: "5", rings: "Brak", atmosphere: "Azot, metan i tlenek węgla", fact: "Pluton został sklasyfikowany jako planeta karłowata w 2006 roku." },
        nl: { name: "Pluto", description: "Een dwergplaneet in de Kuipergordel.", temperature: "ongeveer −230 °C", diameter: "2.377 km", mass: "1,31 × 10²² kg", distance: "ongeveer 5,9 miljard km", day: "153,3 uur", year: "248 aardjaren", moons: "5", rings: "Geen", atmosphere: "Stikstof, methaan en koolmonoxide", fact: "Pluto werd in 2006 geclassificeerd als dwergplaneet." },
        uk: { name: "Плутон", description: "Карликова планета поясу Койпера.", temperature: "близько −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "близько 5,9 млрд км", day: "153,3 години", year: "248 земних років", moons: "5", rings: "Немає", atmosphere: "Азот, метан і чадний газ", fact: "Плутон був класифікований як карликова планета у 2006 році." },
        bg: { name: "Плутон", description: "Планета джудже от пояса на Кайпер.", temperature: "около −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "около 5,9 млрд км", day: "153,3 часа", year: "248 земни години", moons: "5", rings: "Няма", atmosphere: "Азот, метан и въглероден оксид", fact: "Плутон е класифициран като планета джудже през 2006 година." },
        mn: { name: "Дэлхий ван", description: "Койперын бүсийн одой гариг.", temperature: "ойролцоогоор −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "ойролцоогоор 5.9 тэрбум км", day: "153.3 цаг", year: "248 дэлхийн жил", moons: "5", rings: "Байхгүй", atmosphere: "Азот, метан ба нүүрстөрөгчийн дутуу исэл", fact: "Дэлхий ван нь 2006 онд одой гариг гэж ангилагдсан." }
    }
};
window.planets = planets;

/* =========================================================
   🌙 СПУТНИКИ (С ПОЛНОЙ ПОДДЕРЖКОЙ ВСЕХ 13 ЯЗЫКОВ)
   ========================================================= */
const moons = {
    "Луна": {
        icon: "🌕",
        ru: { name: "Луна", planet: "Земля", diameter: "3 474 км", temperature: "от −173°C до +127°C", description: "Луна — естественный спутник Земли.", fact: "Луна всегда обращена к Земле одной и той же стороной." },
        kk: { name: "Ай", planet: "Жер", diameter: "3 474 км", temperature: "−173°C-тан +127°C-қа дейін", description: "Ай — Жердің табиғи серігі.", fact: "Ай Жерге үнемі бір жағымен қарап тұрады." },
        cs: { name: "Měsíc", planet: "Země", diameter: "3 474 km", temperature: "od −173 °C do +127 °C", description: "Měsíc je přirozený satelit Země.", fact: "Měsíc je k Zemi natočen stále stejnou stranou." },
        en: { name: "Moon", planet: "Earth", diameter: "3,474 km", temperature: "−173°C to +127°C", description: "The Moon is Earth's natural satellite.", fact: "The Moon always keeps the same side facing Earth." },
        de: { name: "Mond", planet: "Erde", diameter: "3.474 km", temperature: "−173 °C bis +127 °C", description: "Der Mond ist der natürliche Trabant der Erde.", fact: "Der Mond zeigt der Erde stets dieselbe Seite." },
        fr: { name: "Lune", planet: "Terre", diameter: "3 474 km", temperature: "de −173 °C à +127 °C", description: "La Lune est le satellite naturel de la Terre.", fact: "La Lune présente toujours la même face à la Terre." },
        es: { name: "Luna", planet: "Tierra", diameter: "3 474 km", temperature: "de −173 °C a +127 °C", description: "La Luna es el satélite natural de la Tierra.", fact: "La Luna siempre muestra la misma cara hacia la Tierra." },
        it: { name: "Luna", planet: "Terra", diameter: "3 474 km", temperature: "da −173 °C a +127 °C", description: "La Luna è il satellite naturale della Terra.", fact: "La Luna rivolge sempre la stessa faccia verso la Terra." },
        pl: { name: "Księżyc", planet: "Ziemia", diameter: "3 474 km", temperature: "od −173 °C do +127 °C", description: "Księżyc to naturalny satelita Ziemi.", fact: "Księżyc zawsze zwraca ku Ziemi tę samą stronę." },
        nl: { name: "Maan", planet: "Aarde", diameter: "3.474 km", temperature: "−173 °C tot +127 °C", description: "De Maan is de natuurlijke satelliet van de Aarde.", fact: "De Maan keert altijd dezelfde kant naar de Aarde." },
        uk: { name: "Місяць", planet: "Земля", diameter: "3 474 км", temperature: "від −173°C до +127°C", description: "Місяць — природний супутник Землі.", fact: "Місяць завжди повернутий до Землі одним боком." },
        bg: { name: "Луна", planet: "Земя", diameter: "3 474 км", temperature: "от −173°C до +127°C", description: "Луната е естествен спътник на Земята.", fact: "Луната винаги е обърната към Земята с една и съща страна." },
        mn: { name: "Сар", planet: "Дэлхий", diameter: "3 474 км", temperature: "−173°C-аас +127°C", description: "Сар нь Дэлхийн байгалийн дагуул юм.", fact: "Сар Дэлхий рүү үргэлж нэг талаараа харан эргэдэг." }
    },
    "Фобос": {
        icon: "🔴",
        ru: { name: "Фобос", planet: "Марс", diameter: "около 22 км", temperature: "очень низкая", description: "Фобос — крупнейший и ближайший спутник Марса.", fact: "Фобос постепенно приближается к Марсу." },
        kk: { name: "Фобос", planet: "Марс", diameter: "шамамен 22 км", temperature: "өте төмен", description: "Фобос — Марстың ең үлкен әрі ең жақын серігі.", fact: "Фобос Марсқа біртіндеп жақындап келеді." },
        cs: { name: "Phobos", planet: "Mars", diameter: "asi 22 km", temperature: "velmi nízká", description: "Phobos je největší a nejbližší měsíc Marsu.", fact: "Phobos se postupně přibližuje k Marsu." },
        en: { name: "Phobos", planet: "Mars", diameter: "about 22 km", temperature: "very low", description: "Phobos is the largest and closest moon of Mars.", fact: "Phobos is gradually moving closer to Mars." },
        de: { name: "Phobos", planet: "Mars", diameter: "etwa 22 km", temperature: "sehr niedrig", description: "Phobos ist der größte und nächste Mond des Mars.", fact: "Phobos nähert sich allmählich dem Mars." },
        fr: { name: "Phobos", planet: "Mars", diameter: "environ 22 km", temperature: "très basse", description: "Phobos est la lune la plus grande et la plus proche de Mars.", fact: "Phobos se rapproche progressivement de Mars." },
        es: { name: "Fobos", planet: "Marte", diameter: "unos 22 km", temperature: "muy baja", description: "Fobos es la luna más grande y cercana de Marte.", fact: "Fobos se acerca poco a poco a Marte." },
        it: { name: "Fobos", planet: "Marte", diameter: "circa 22 km", temperature: "molto bassa", description: "Fobos è la luna più grande e vicina a Marte.", fact: "Fobos si avvicina gradualmente a Marte." },
        pl: { name: "Fobos", planet: "Mars", diameter: "około 22 km", temperature: "bardzo niska", description: "Fobos to największy i najbliższy księżyc Marsa.", fact: "Fobos stopniowo zbliża się do Marsa." },
        nl: { name: "Phobos", planet: "Mars", diameter: "ongeveer 22 km", temperature: "zeer laag", description: "Phobos is de grootste en dichtstbijzijnde maan van Mars.", fact: "Phobos beweegt langzaam dichter naar Mars toe." },
        uk: { name: "Фобос", planet: "Марс", diameter: "близько 22 км", temperature: "дуже низька", description: "Фобос — найбільший і найближчий супутник Марса.", fact: "Фобос поступово наближається до Марса." },
        bg: { name: "Фобос", planet: "Марс", diameter: "около 22 км", temperature: "много ниска", description: "Фобос е най-големият и най-близък спътник на Марс.", fact: "Фобос постепенно се приближава към Марс." },
        mn: { name: "Фобос", planet: "Ангараг", diameter: "ойролцоогоор 22 км", temperature: "маш бага", description: "Фобос бол Ангарагийн хамгийн том бөгөөд хамгийн ойр дагуул.", fact: "Фобос Ангараг руу аажмаар ойртож байна." }
    },
    "Деймос": {
        icon: "🔴",
        ru: { name: "Деймос", planet: "Марс", diameter: "около 12 км", temperature: "очень низкая", description: "Деймос — небольшой спутник Марса.", fact: "Название Деймос означает «ужас»." },
        kk: { name: "Деймос", planet: "Марс", diameter: "шамамен 12 км", temperature: "өте төмен", description: "Деймос — Марстың шағын серігі.", fact: "Деймос атауы «үрей» дегенді білдіреді." },
        cs: { name: "Deimos", planet: "Mars", diameter: "asi 12 km", temperature: "velmi nízká", description: "Deimos je malý měsíc Marsu.", fact: "Název Deimos znamená „děs“." },
        en: { name: "Deimos", planet: "Mars", diameter: "about 12 km", temperature: "very low", description: "Deimos is a small moon of Mars.", fact: "The name Deimos means “terror”." },
        de: { name: "Deimos", planet: "Mars", diameter: "etwa 12 km", temperature: "sehr niedrig", description: "Deimos ist ein kleiner Mond des Mars.", fact: "Der Name Deimos bedeutet „Schrecken“." },
        fr: { name: "Déimos", planet: "Mars", diameter: "environ 12 km", temperature: "très basse", description: "Déimos est une petite lune de Mars.", fact: "Le nom Déimos signifie « terreur »." },
        es: { name: "Deimos", planet: "Marte", diameter: "unos 12 km", temperature: "muy baja", description: "Deimos es una pequeña luna de Marte.", fact: "El nombre Deimos significa «terror»." },
        it: { name: "Deimos", planet: "Marte", diameter: "circa 12 km", temperature: "molto bassa", description: "Deimos è una piccola luna di Marte.", fact: "Il nome Deimos significa «terrore»." },
        pl: { name: "Deimos", planet: "Mars", diameter: "około 12 km", temperature: "bardzo niska", description: "Deimos to mały księżyc Marsa.", fact: "Nazwa Deimos oznacza „grozę”." },
        nl: { name: "Deimos", planet: "Mars", diameter: "ongeveer 12 km", temperature: "zeer laag", description: "Deimos is een kleine maan van Mars.", fact: "De naam Deimos betekent 'verschrikking'." },
        uk: { name: "Деймос", planet: "Марс", diameter: "близько 12 км", temperature: "дуже низька", description: "Деймос — невеликий супутник Марса.", fact: "Назва Деймос означає «жах»." },
        bg: { name: "Деймос", planet: "Марс", diameter: "около 12 км", temperature: "много ниска", description: "Деймос е малък спътник на Марс.", fact: "Името Деймос означава „ужас“." },
        mn: { name: "Деймос", planet: "Ангараг", diameter: "ойролцоогоор 12 км", temperature: "маш бага", description: "Деймос бол Ангарагийн жижиг дагуул.", fact: "Деймос гэдэг нэр нь «айдас» гэсэн утгатай." }
    },
    "Ио": {
        icon: "🟠",
        ru: { name: "Ио", planet: "Юпитер", diameter: "3 643 км", temperature: "около −130°C", description: "Ио — спутник Юпитера с чрезвычайно активными вулканами.", fact: "Ио — самый вулканически активный мир Солнечной системы." },
        kk: { name: "Ио", planet: "Юпитер", diameter: "3 643 км", temperature: "шамамен −130°C", description: "Ио — белсенді жанартаулары бар Юпитер серігі.", fact: "Ио — Күн жүйесіндегі ең жанартаулы әлем." },
        cs: { name: "Io", planet: "Jupiter", diameter: "3 643 km", temperature: "asi −130 °C", description: "Io je měsíc Jupiteru s extrémně aktivními sopkami.", fact: "Io je vulkanicky nejaktivnější svět Sluneční soustavy." },
        en: { name: "Io", planet: "Jupiter", diameter: "3,643 km", temperature: "about −130°C", description: "Io is a moon of Jupiter with extremely active volcanoes.", fact: "Io is the most volcanically active world in the Solar System." },
        de: { name: "Io", planet: "Jupiter", diameter: "3.643 km", temperature: "etwa −130 °C", description: "Io ist ein Jupitermond mit extrem aktiven Vulkanen.", fact: "Io ist die vulkanisch aktivste Welt des Sonnensystems." },
        fr: { name: "Io", planet: "Jupiter", diameter: "3 643 km", temperature: "environ −130 °C", description: "Io est une lune de Jupiter aux volcans très actifs.", fact: "Io est le monde le plus volcaniquement actif du Système solaire." },
        es: { name: "Ío", planet: "Júpiter", diameter: "3 643 km", temperature: "unos −130 °C", description: "Ío es una luna de Júpiter con volcanes muy activos.", fact: "Ío es el mundo volcánicamente más activo del Sistema Solar." },
        it: { name: "Io", planet: "Giove", diameter: "3 643 km", temperature: "circa −130 °C", description: "Io è una luna di Giove con vulcani estremamente attivi.", fact: "Io è il mondo più vulcanicamente attivo del Sistema Solare." },
        pl: { name: "Io", planet: "Jowisz", diameter: "3 643 km", temperature: "około −130 °C", description: "Io to księżyc Jowisza z niezwykle aktywnymi wulkanami.", fact: "Io to najbardziej aktywny wulkanicznie świat Układu Słonecznego." },
        nl: { name: "Io", planet: "Jupiter", diameter: "3.643 km", temperature: "ongeveer −130 °C", description: "Io is een maan van Jupiter met extreem actieve vulkanen.", fact: "Io is de meest vulkanisch actieve wereld in het zonnestelsel." },
        uk: { name: "Іо", planet: "Юпітер", diameter: "3 643 км", temperature: "близько −130°C", description: "Іо — супутник Юпітера з надзвичайно активними вулканами.", fact: "Іо — найактивніший вулканічний світ Сонячної системи." },
        bg: { name: "Йо", planet: "Юпитер", diameter: "3 643 км", temperature: "около −130°C", description: "Йо е спътник на Юпитер с изключително активни вулкани.", fact: "Йо е най-вулканично активният свят в Слънчевата система." },
        mn: { name: "Ио", planet: "Бархасбадь", diameter: "3 643 км", temperature: "ойролцоогоор −130°C", description: "Ио бол маш идэвхтэй галт уултай Бархасбадийн дагуул.", fact: "Ио нь Нарны системийн хамгийн идэвхтэй галт уулт ертөнц юм." }
    },
    "Европа": {
        icon: "🧊",
        ru: { name: "Европа", planet: "Юпитер", diameter: "3 122 км", temperature: "около −160°C", description: "Европа — ледяной спутник Юпитера.", fact: "Под её ледяной поверхностью, вероятно, находится океан." },
        kk: { name: "Еуропа", planet: "Юпитер", diameter: "3 122 км", temperature: "шамамен −160°C", description: "Еуропа — Юпитердің мұзды серігі.", fact: "Мұз қабатының астында мұхит болуы мүмкін." },
        cs: { name: "Europa", planet: "Jupiter", diameter: "3 122 km", temperature: "asi −160 °C", description: "Europa je ledový měsíc Jupiteru.", fact: "Pod jejím ledovým povrchem se pravděpodobně nachází oceán." },
        en: { name: "Europa", planet: "Jupiter", diameter: "3,122 km", temperature: "about −160°C", description: "Europa is an icy moon of Jupiter.", fact: "An ocean likely exists beneath its icy surface." },
        de: { name: "Europa", planet: "Jupiter", diameter: "3.122 km", temperature: "etwa −160 °C", description: "Europa ist ein Eismond des Jupiter.", fact: "Unter ihrer Eisdecke befindet sich wahrscheinlich ein Ozean." },
        fr: { name: "Europe", planet: "Jupiter", diameter: "3 122 km", temperature: "environ −160 °C", description: "Europe est une lune glacée de Jupiter.", fact: "Un océan existe probablement sous sa surface glacée." },
        es: { name: "Europa", planet: "Júpiter", diameter: "3 122 km", temperature: "unos −160 °C", description: "Europa es una luna helada de Júpiter.", fact: "Probablemente exista un océano bajo su superficie helada." },
        it: { name: "Europa", planet: "Giove", diameter: "3 122 km", temperature: "circa −160 °C", description: "Europa è una luna ghiacciata di Giove.", fact: "Probabilmente esiste un oceano sotto la sua superficie ghiacciata." },
        pl: { name: "Europa", planet: "Jowisz", diameter: "3 122 km", temperature: "około −160 °C", description: "Europa to lodowy księżyc Jowisza.", fact: "Pod jej lodową powierzchnią prawdopodobnie znajduje się ocean." },
        nl: { name: "Europa", planet: "Jupiter", diameter: "3.122 km", temperature: "ongeveer −160 °C", description: "Europa is een ijsmaan van Jupiter.", fact: "Onder het ijsoppervlak bevindt zich waarschijnlijk een oceaan." },
        uk: { name: "Європа", planet: "Юпітер", diameter: "3 122 км", temperature: "близько −160°C", description: "Європа — крижаний супутник Юпітера.", fact: "Під її крижаною поверхнею, ймовірно, є океан." },
        bg: { name: "Европа", planet: "Юпитер", diameter: "3 122 км", temperature: "около −160°C", description: "Европа е леден спътник на Юпитер.", fact: "Под ледената ѝ повърхност вероятно има океан." },
        mn: { name: "Европа", planet: "Бархасбадь", diameter: "3 122 км", temperature: "ойролцоогоор −160°C", description: "Европа бол Бархасбадийн мөсөн дагуул.", fact: "Мөсөн бүрхүүлийнх нь доор далай байх магадлалтай." }
    },
    "Ганимед": {
        icon: "🌑",
        ru: { name: "Ганимед", planet: "Юпитер", diameter: "5 268 км", temperature: "около −160°C", description: "Ганимед — крупнейший спутник Солнечной системы.", fact: "Ганимед больше Меркурия по диаметру." },
        kk: { name: "Ганимед", planet: "Юпитер", diameter: "5 268 км", temperature: "шамамен −160°C", description: "Ганимед — Күн жүйесіндегі ең үлкен серік.", fact: "Ганимед диаметрі жағынан Меркурийден үлкен." },
        cs: { name: "Ganymedes", planet: "Jupiter", diameter: "5 268 km", temperature: "asi −160 °C", description: "Ganymedes je největší měsíc Sluneční soustavy.", fact: "Ganymedes má větší průměr než Merkur." },
        en: { name: "Ganymede", planet: "Jupiter", diameter: "5,268 km", temperature: "about −160°C", description: "Ganymede is the largest moon in the Solar System.", fact: "Ganymede is larger than Mercury in diameter." },
        de: { name: "Ganymed", planet: "Jupiter", diameter: "5.268 km", temperature: "etwa −160 °C", description: "Ganymed ist der größte Mond des Sonnensystems.", fact: "Ganymed hat einen größeren Durchmesser als Merkur." },
        fr: { name: "Ganymède", planet: "Jupiter", diameter: "5 268 km", temperature: "environ −160 °C", description: "Ganymède est la plus grande lune du Système solaire.", fact: "Ganymède a un diamètre supérieur à celui de Mercure." },
        es: { name: "Ganímedes", planet: "Júpiter", diameter: "5 268 km", temperature: "unos −160 °C", description: "Ganímedes es la luna más grande del Sistema Solar.", fact: "Ganímedes tiene mayor diámetro que Mercurio." },
        it: { name: "Ganimede", planet: "Giove", diameter: "5 268 km", temperature: "circa −160 °C", description: "Ganimede è la luna più grande del Sistema Solare.", fact: "Ganimede ha un diametro maggiore di Mercurio." },
        pl: { name: "Ganimedes", planet: "Jowisz", diameter: "5 268 km", temperature: "około −160 °C", description: "Ganimedes to największy księżyc Układu Słonecznego.", fact: "Ganimedes ma większą średnicę niż Merkury." },
        nl: { name: "Ganymedes", planet: "Jupiter", diameter: "5.268 km", temperature: "ongeveer −160 °C", description: "Ganymedes is de grootste maan van het zonnestelsel.", fact: "Ganymedes is qua diameter groter dan Mercurius." },
        uk: { name: "Ганімед", planet: "Юпітер", diameter: "5 268 км", temperature: "близько −160°C", description: "Ганімед — найбільший супутник Сонячної системи.", fact: "Ганімед більший за Меркурій за діаметром." },
        bg: { name: "Ганимед", planet: "Юпитер", diameter: "5 268 км", temperature: "около −160°C", description: "Ганимед е най-големият спътник в Слънчевата система.", fact: "Ганимед е по-голям по диаметър от Меркурий." },
        mn: { name: "Ганимед", planet: "Бархасбадь", diameter: "5 268 км", temperature: "ойролцоогоор −160°C", description: "Ганимед бол Нарны системийн хамгийн том дагуул.", fact: "Ганимед нь диаметрээрээ Буд гаригаас том." }
    },
    "Каллисто": {
        icon: "🌑",
        ru: { name: "Каллисто", planet: "Юпитер", diameter: "4 821 км", temperature: "около −140°C", description: "Каллисто — один из крупнейших спутников Юпитера.", fact: "Поверхность Каллисто покрыта множеством ударных кратеров." },
        kk: { name: "Каллисто", planet: "Юпитер", diameter: "4 821 км", temperature: "шамамен −140°C", description: "Каллисто — Юпитердің ең ірі серіктерінің бірі.", fact: "Каллисто бетінде көптеген кратер бар." },
        cs: { name: "Callisto", planet: "Jupiter", diameter: "4 821 km", temperature: "asi −140 °C", description: "Callisto je jedním z největších měsíců Jupiteru.", fact: "Povrch Callisto pokrývá množství impaktních kráterů." },
        en: { name: "Callisto", planet: "Jupiter", diameter: "4,821 km", temperature: "about −140°C", description: "Callisto is one of Jupiter's largest moons.", fact: "Callisto's surface is covered with many impact craters." },
        de: { name: "Kallisto", planet: "Jupiter", diameter: "4.821 km", temperature: "etwa −140 °C", description: "Kallisto ist einer der größten Monde des Jupiter.", fact: "Die Oberfläche von Kallisto ist von zahlreichen Kratern bedeckt." },
        fr: { name: "Callisto", planet: "Jupiter", diameter: "4 821 km", temperature: "environ −140 °C", description: "Callisto est l'une des plus grandes lunes de Jupiter.", fact: "La surface de Callisto est couverte de nombreux cratères." },
        es: { name: "Calisto", planet: "Júpiter", diameter: "4 821 km", temperature: "unos −140 °C", description: "Calisto es una de las lunas más grandes de Júpiter.", fact: "La superficie de Calisto está cubierta de numerosos cráteres." },
        it: { name: "Callisto", planet: "Giove", diameter: "4 821 km", temperature: "circa −140 °C", description: "Callisto è una delle lune più grandi di Giove.", fact: "La superficie di Callisto è ricoperta da molti crateri da impatto." },
        pl: { name: "Kallisto", planet: "Jowisz", diameter: "4 821 km", temperature: "około −140 °C", description: "Kallisto to jeden z największych księżyców Jowisza.", fact: "Powierzchnia Kallisto jest pokryta licznymi kraterami." },
        nl: { name: "Callisto", planet: "Jupiter", diameter: "4.821 km", temperature: "ongeveer −140 °C", description: "Callisto is een van de grootste manen van Jupiter.", fact: "Het oppervlak van Callisto zit vol inslagkraters." },
        uk: { name: "Каллісто", planet: "Юпітер", diameter: "4 821 км", temperature: "близько −140°C", description: "Каллісто — один із найбільших супутників Юпітера.", fact: "Поверхня Каллісто вкрита безліччю ударних кратерів." },
        bg: { name: "Калисто", planet: "Юпитер", diameter: "4 821 км", temperature: "около −140°C", description: "Калисто е един от най-големите спътници на Юпитер.", fact: "Повърхността на Калисто е покрита с многобройни кратери." },
        mn: { name: "Каллисто", planet: "Бархасбадь", diameter: "4 821 км", temperature: "ойролцоогоор −140°C", description: "Каллисто бол Бархасбадийн хамгийн том дагуулуудын нэг.", fact: "Каллистогийн гадаргуу олон тооны тогоотой." }
    },
    "Титан": {
        icon: "🪐",
        ru: { name: "Титан", planet: "Сатурн", diameter: "5 150 км", temperature: "около −179°C", description: "Титан — крупнейший спутник Сатурна.", fact: "Титан имеет плотную атмосферу и моря из жидких углеводородов." },
        kk: { name: "Титан", planet: "Сатурн", diameter: "5 150 км", temperature: "шамамен −179°C", description: "Титан — Сатурнның ең үлкен серігі.", fact: "Титанның тығыз атмосферасы және сұйық көмірсутек теңіздері бар." },
        cs: { name: "Titan", planet: "Saturn", diameter: "5 150 km", temperature: "asi −179 °C", description: "Titan je největší měsíc Saturnu.", fact: "Titan má hustou atmosféru a moře kapalných uhlovodíků." },
        en: { name: "Titan", planet: "Saturn", diameter: "5,150 km", temperature: "about −179°C", description: "Titan is the largest moon of Saturn.", fact: "Titan has a thick atmosphere and lakes of liquid hydrocarbons." },
        de: { name: "Titan", planet: "Saturn", diameter: "5.150 km", temperature: "etwa −179 °C", description: "Titan ist der größte Mond des Saturn.", fact: "Titan besitzt eine dichte Atmosphäre und Seen aus flüssigen Kohlenwasserstoffen." },
        fr: { name: "Titan", planet: "Saturne", diameter: "5 150 km", temperature: "environ −179 °C", description: "Titan est la plus grande lune de Saturne.", fact: "Titan possède une atmosphère dense et des mers d'hydrocarbures liquides." },
        es: { name: "Titán", planet: "Saturno", diameter: "5 150 km", temperature: "unos −179 °C", description: "Titán es la luna más grande de Saturno.", fact: "Titán tiene una atmósfera densa y mares de hidrocarburos líquidos." },
        it: { name: "Titano", planet: "Saturno", diameter: "5 150 km", temperature: "circa −179 °C", description: "Titano è la luna più grande di Saturno.", fact: "Titano ha un'atmosfera densa e mari di idrocarburi liquidi." },
        pl: { name: "Tytan", planet: "Saturn", diameter: "5 150 km", temperature: "około −179 °C", description: "Tytan to największy księżyc Saturna.", fact: "Tytan ma gęstą atmosferę i morza ciekłych węglowodorów." },
        nl: { name: "Titan", planet: "Saturnus", diameter: "5.150 km", temperature: "ongeveer −179 °C", description: "Titan is de grootste maan van Saturnus.", fact: "Titan heeft een dichte atmosfeer en meren van vloeibare koolwaterstoffen." },
        uk: { name: "Титан", planet: "Сатурн", diameter: "5 150 км", temperature: "близько −179°C", description: "Титан — найбільший супутник Сатурна.", fact: "Титан має щільну атмосферу та моря з рідких вуглеводнів." },
        bg: { name: "Титан", planet: "Сатурн", diameter: "5 150 км", temperature: "около −179°C", description: "Титан е най-големият спътник на Сатурн.", fact: "Титан има плътна атмосфера и морета от течни въглеводороди." },
        mn: { name: "Титан", planet: "Санчир", diameter: "5 150 км", temperature: "ойролцоогоор −179°C", description: "Титан бол Санчирын хамгийн том дагуул.", fact: "Титан өтгөн агаар мандал болон шингэн нүүрсустөрөгчийн далайтай." }
    },
    "Энцелад": {
        icon: "❄️",
        ru: { name: "Энцелад", planet: "Сатурн", diameter: "около 504 км", temperature: "около −200°C", description: "Энцелад — небольшой ледяной спутник Сатурна.", fact: "Из его южной области вырываются струи водяного пара и льда." },
        kk: { name: "Энцелад", planet: "Сатурн", diameter: "шамамен 504 км", temperature: "шамамен −200°C", description: "Энцелад — Сатурнның шағын мұзды серігі.", fact: "Оның оңтүстік бөлігінен су буы мен мұз атқылайды." },
        cs: { name: "Enceladus", planet: "Saturn", diameter: "asi 504 km", temperature: "asi −200 °C", description: "Enceladus je malý ledový měsíc Saturnu.", fact: "Z jeho jižní oblasti tryskají gejzíry vodní páry a ledu." },
        en: { name: "Enceladus", planet: "Saturn", diameter: "about 504 km", temperature: "about −200°C", description: "Enceladus is a small icy moon of Saturn.", fact: "Jets of water vapor and ice erupt from its southern region." },
        de: { name: "Enceladus", planet: "Saturn", diameter: "etwa 504 km", temperature: "etwa −200 °C", description: "Enceladus ist ein kleiner Eismond des Saturn.", fact: "Aus seiner Südregion schießen Fontänen aus Wasserdampf und Eis." },
        fr: { name: "Encelade", planet: "Saturne", diameter: "environ 504 km", temperature: "environ −200 °C", description: "Encelade est une petite lune glacée de Saturne.", fact: "Des geysers de vapeur d'eau et de glace jaillissent de sa région sud." },
        es: { name: "Encélado", planet: "Saturno", diameter: "unos 504 km", temperature: "unos −200 °C", description: "Encélado es una pequeña luna helada de Saturno.", fact: "De su región sur brotan chorros de vapor de agua y hielo." },
        it: { name: "Encelado", planet: "Saturno", diameter: "circa 504 km", temperature: "circa −200 °C", description: "Encelado è una piccola luna ghiacciata di Saturno.", fact: "Dalla sua regione meridionale eruttano getti di vapore acqueo e ghiaccio." },
        pl: { name: "Enceladus", planet: "Saturn", diameter: "około 504 km", temperature: "około −200 °C", description: "Enceladus to mały lodowy księżyc Saturna.", fact: "Z jego południowego regionu tryskają gejzery pary wodnej i lodu." },
        nl: { name: "Enceladus", planet: "Saturnus", diameter: "ongeveer 504 km", temperature: "ongeveer −200 °C", description: "Enceladus is een kleine ijsmaan van Saturnus.", fact: "Uit het zuidelijke gebied spuiten stralen waterdamp en ijs." },
        uk: { name: "Енцелад", planet: "Сатурн", diameter: "близько 504 км", temperature: "близько −200°C", description: "Енцелад — невеликий крижаний супутник Сатурна.", fact: "З його південного регіону вириваються струмені водяної пари та льоду." },
        bg: { name: "Енцелад", planet: "Сатурн", diameter: "около 504 км", temperature: "около −200°C", description: "Енцелад е малък леден спътник на Сатурн.", fact: "От южната му област изригват струи водна пара и лед." },
        mn: { name: "Энцелад", planet: "Санчир", diameter: "ойролцоогоор 504 км", temperature: "ойролцоогоор −200°C", description: "Энцелад бол Санчирын жижиг мөсөн дагуул.", fact: "Өмнөд хэсгээс нь усны уур болон мөсний тийрэлтэт урсгал оргилдог." }
    },
    "Тритон": {
        icon: "🔵",
        ru: { name: "Тритон", planet: "Нептун", diameter: "2 707 км", temperature: "около −235°C", description: "Тритон — крупнейший спутник Нептуна.", fact: "Тритон движется вокруг Нептуна в обратном направлении относительно вращения планеты." },
        kk: { name: "Тритон", planet: "Нептун", diameter: "2 707 км", temperature: "шамамен −235°C", description: "Тритон — Нептунның ең үлкен серігі.", fact: "Тритон Нептунды ғаламшардың айналуына қарсы бағытта айналады." },
        cs: { name: "Triton", planet: "Neptun", diameter: "2 707 km", temperature: "asi −235 °C", description: "Triton je největší měsíc Neptunu.", fact: "Triton obíhá Neptun v opačném směru, než se planeta otáčí." },
        en: { name: "Triton", planet: "Neptune", diameter: "2,707 km", temperature: "about −235°C", description: "Triton is the largest moon of Neptune.", fact: "Triton orbits Neptune in the opposite direction to the planet's rotation." },
        de: { name: "Triton", planet: "Neptun", diameter: "2.707 km", temperature: "etwa −235 °C", description: "Triton ist der größte Mond des Neptun.", fact: "Triton umkreist Neptun entgegen der Rotationsrichtung des Planeten." },
        fr: { name: "Triton", planet: "Neptune", diameter: "2 707 km", temperature: "environ −235 °C", description: "Triton est la plus grande lune de Neptune.", fact: "Triton orbite autour de Neptune dans le sens inverse de sa rotation." },
        es: { name: "Tritón", planet: "Neptuno", diameter: "2 707 km", temperature: "unos −235 °C", description: "Tritón es la luna más grande de Neptuno.", fact: "Tritón orbita Neptuno en dirección opuesta a la rotación del planeta." },
        it: { name: "Tritone", planet: "Nettuno", diameter: "2 707 km", temperature: "circa −235 °C", description: "Tritone è la luna più grande di Nettuno.", fact: "Tritone orbita attorno a Nettuno in senso opposto alla rotazione del pianeta." },
        pl: { name: "Tryton", planet: "Neptun", diameter: "2 707 km", temperature: "około −235 °C", description: "Tryton to największy księżyc Neptuna.", fact: "Tryton krąży wokół Neptuna w kierunku przeciwnym do obrotu planety." },
        nl: { name: "Triton", planet: "Neptunus", diameter: "2.707 km", temperature: "ongeveer −235 °C", description: "Triton is de grootste maan van Neptunus.", fact: "Triton draait in de tegengestelde richting van de rotatie van Neptunus." },
        uk: { name: "Тритон", planet: "Нептун", diameter: "2 707 км", temperature: "близько −235°C", description: "Тритон — найбільший супутник Нептуна.", fact: "Тритон рухається навколо Нептуна у зворотному напрямку щодо обертання планети." },
        bg: { name: "Тритон", planet: "Нептун", diameter: "2 707 км", temperature: "около −235°C", description: "Тритон е най-големият спътник на Нептун.", fact: "Тритон обикаля около Нептун в посока, обратна на въртенето на планетата." },
        mn: { name: "Тритон", planet: "Далайн ван", diameter: "2 707 км", temperature: "ойролцоогоор −235°C", description: "Тритон бол Далайн ваны хамгийн том дагуул.", fact: "Тритон нь Далайн ваны эргэлтийн эсрэг чиглэлд тойрон эргэдэг." }
    }
};
window.moons = moons;

/* =========================================================
   🪐 / 🌙 ОБНОВЛЕНИЕ КАРТОЧЕК И МОДАЛЬНЫХ ОКОН
   ========================================================= */
function updatePlanetCards() {
    document.querySelectorAll(".planet-card").forEach(card => {
        const name = card.dataset.planet;
        const planet = name && planets[name];
        if (!planet) return;
        const data = { ...planet.ru, ...(planet[currentLanguage] || {}) };
        const title = card.querySelector("h2, h3");
        const description = card.querySelector("p");
        const image = card.querySelector("img");
        if (title) title.textContent = data.name;
        if (description) description.textContent = data.description;
        if (image) image.alt = data.name;
    });
}

function updateMoonCards() {
    document.querySelectorAll(".moon-card").forEach(card => {
        const name = card.dataset.moon;
        const moon = name && moons[name];
        if (!moon) return;
        const data = { ...moon.ru, ...(moon[currentLanguage] || {}) };
        const iconEl = card.querySelector(".moon-icon");
        const title = card.querySelector("h3");
        const description = card.querySelector("p");
        const image = card.querySelector("img");
        if (iconEl && moon.icon) iconEl.textContent = moon.icon;
        if (title && data.name) title.textContent = data.name;
        if (description && data.description) description.textContent = data.description;
        if (image && data.name) image.alt = data.name;
    });
}

function showPlanet(name) {
    const planet = planets[name];
    const modal = document.getElementById("planetModal");
    if (!planet || !modal) return;
    modal.dataset.planet = name;
    fillPlanetModal(name);
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function fillPlanetModal(name) {
    const planet = planets[name];
    if (!planet) return;
    const data = { ...planet.ru, ...(planet[currentLanguage] || {}) };
    const values = {
        planetIcon: planet.icon,
        planetName: data.name,
        planetDescription: data.description,
        planetTemperature: data.temperature,
        planetDiameter: data.diameter,
        planetMass: data.mass,
        planetDistance: data.distance,
        planetDay: data.day,
        planetYear: data.year,
        planetMoons: data.moons,
        planetRings: data.rings,
        planetAtmosphere: data.atmosphere,
        planetFact: data.fact
    };
    Object.entries(values).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
    });
}

function closePlanet() {
    const modal = document.getElementById("planetModal");
    if (modal) {
        modal.classList.remove("active");
        modal.dataset.planet = "";
    }
    if (!document.querySelector(".moon-modal.active, .sans-clean-backdrop.is-open, .author-vacation-modal.is-open")) {
        document.body.style.overflow = "";
    }
}

function fillMoonModal(name) {
    const moon = moons[name];
    if (!moon) return;
    const data = { ...moon.ru, ...(moon[currentLanguage] || {}) };
    const map = {
        moonIcon: moon.icon,
        moonName: data.name || name,
        moonDescription: data.description,
        moonPlanet: data.planet,
        moonDiameter: data.diameter,
        moonTemp: data.temperature,
        moonFact: data.fact
    };
    Object.entries(map).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
    });
}

function showMoon(name) {
    const moon = moons[name];
    const modal = document.getElementById("moonModal");
    if (!moon || !modal) return;
    modal.dataset.moon = name;
    fillMoonModal(name);
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMoon() {
    const modal = document.getElementById("moonModal");
    if (modal) {
        modal.classList.remove("active");
        modal.dataset.moon = "";
    }
    if (!document.querySelector(".planet-modal.active, .sans-clean-backdrop.is-open, .author-vacation-modal.is-open")) {
        document.body.style.overflow = "";
    }
}

/* =========================================================
   🌐 ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА И МЕНЮ
   ========================================================= */
const LANGUAGE_META = {
    ru: { name: "Русский", flag: "images/russia.png" },
    kk: { name: "Қазақша", flag: "images/kazakhstan.png" },
    cs: { name: "Čeština", flag: "images/czechia.png" },
    en: { name: "English", flag: "images/usa.png" },
    de: { name: "Deutsch", flag: "images/germany.png" },
    fr: { name: "Français", flag: "images/france.png" },
    es: { name: "Español", flag: "images/spain.jpg" },
    it: { name: "Italiano", flag: "images/italy.jpg" },
    pl: { name: "Polski", flag: "images/poland.png" },
    nl: { name: "Nederlands", flag: "images/netherlands.png" },
    uk: { name: "Українська", flag: "images/ukraine.jpg" },
    bg: { name: "Български", flag: "images/Bulgaria.jpg" },
    mn: { name: "Монгол", flag: "images/Mongolia.jpg" }
};

function changeLanguage(language) {
    if (!languages[language]) return;

    currentLanguage = language;
    window.currentLanguage = language;
    try {
        localStorage.setItem("siteLanguage", language);
        localStorage.setItem("site_lang", language);
    } catch (_) {}
    document.documentElement.lang = language;

    const text = languages[language];
    document.title = text.siteTitle;

    const elements = {
        siteTitle: text.siteTitle,
        siteSubtitle: text.siteSubtitle,
        welcomeTitle: text.welcomeTitle,
        welcomeText: text.welcomeText,
        startButton: text.startButton,
        moonsButton: text.moonsButton,
        constellationButton: text.constellationButton,
        spaceObjectsButton: text.spaceObjectsButton,
        kainButton: text.kainButton,
        dwarfPlanetsButton: text.dwarfButton,
        kingerGardenTitle: text.kingerGardenTitle,
        planetsTitle: text.planetsTitle,
        labelTemperature: text.temperature,
        labelDiameter: text.diameter,
        labelMass: text.mass,
        labelDistance: text.distance,
        labelDay: text.day,
        labelYear: text.year,
        labelMoons: text.moons,
        labelRings: text.rings,
        labelAtmosphere: text.atmosphere,
        factTitle: text.fact,
        moonPlanetLabel: text.moonPlanetLabel,
        moonDiameterLabel: text.diameter,
        moonTempLabel: text.temperature,
        moonFactTitle: text.moonFactTitle,
        footerText: text.footer
    };

    Object.entries(elements).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el && value !== undefined) el.textContent = value;
    });

    const daveLab = document.getElementById("daveLabLabel");
    if (daveLab && text.daveLabButton) daveLab.innerHTML = text.daveLabButton;

    const atlasLabel = document.getElementById("pomniAtlasLabel");
    if (atlasLabel && text.atlasButton) atlasLabel.innerHTML = text.atlasButton;

    document.querySelectorAll(".close-button").forEach(btn => {
        if (text.close) btn.setAttribute("aria-label", text.close);
    });

    const languageButton = document.getElementById("languageButton");
    const selected = LANGUAGE_META[language];
    if (languageButton && selected) {
        languageButton.innerHTML = `<img src="${selected.flag}" alt="${selected.name}"> ${selected.name}`;
    }

    updatePlanetCards();
    updateMoonCards();
    updateHalloweenThemeButton();

    const planetModal = document.getElementById("planetModal");
    if (planetModal?.classList.contains("active") && planetModal.dataset.planet) {
        fillPlanetModal(planetModal.dataset.planet);
    }

    const moonModal = document.getElementById("moonModal");
    if (moonModal?.classList.contains("active") && moonModal.dataset.moon) {
        fillMoonModal(moonModal.dataset.moon);
    }

    const dropdown = document.getElementById("languageDropdown");
    if (dropdown) dropdown.classList.remove("open");
    const floatingRoot = document.getElementById("floatingLanguageRoot");
    if (floatingRoot) floatingRoot.classList.remove("is-open");

    if (typeof window.applySiteTexts === "function") {
        window.applySiteTexts(language);
    }

    try {
        window.dispatchEvent(new CustomEvent("site:langchange", { detail: { lang: language } }));
    } catch (_) {}
}

function toggleLanguageMenu(event) {
    if (event) event.stopPropagation();
    const floatingRoot = document.getElementById("floatingLanguageRoot");
    const dropdown = document.getElementById("languageDropdown");
    if (floatingRoot) {
        floatingRoot.classList.toggle("is-open");
    }
    if (dropdown) {
        dropdown.classList.toggle("open");
    }
}

document.addEventListener("click", event => {
    const floatingRoot = document.getElementById("floatingLanguageRoot");
    const menu = document.querySelector(".language-menu");
    const dropdown = document.getElementById("languageDropdown");
    const insideFloating = floatingRoot && floatingRoot.contains(event.target);
    const insideMenu = menu && menu.contains(event.target);
    if (!insideFloating && !insideMenu && dropdown) {
        dropdown.classList.remove("open");
        if (floatingRoot) floatingRoot.classList.remove("is-open");
    }
});

function scrollToPlanets() {
    document.getElementById("planets")?.scrollIntoView({ behavior: "smooth" });
}

function scrollToMoons() {
    document.getElementById("moons")?.scrollIntoView({ behavior: "smooth" });
}

/* =========================================================
   🎃 ХЭЛЛОУИНСКАЯ ТЕМА
   ========================================================= */
function updateHalloweenThemeButton() {
    const button = document.getElementById("halloweenThemeButton");
    if (!button) return;
    const isHalloween = document.body.classList.contains("halloween-theme");
    const dict = languages[currentLanguage] || languages.ru;
    button.textContent = isHalloween ? dict.halloweenOff : dict.halloweenOn;
    button.setAttribute("aria-pressed", String(isHalloween));
}

function applyHalloweenTheme(enabled) {
    if (enabled) {
        document.body.classList.remove("winter-mode", "winter-theme");
        const winterBtn = document.getElementById("winterThemeButton");
        if (winterBtn) winterBtn.setAttribute("aria-pressed", "false");
    }
    document.body.classList.toggle("halloween-theme", enabled);
    updateHalloweenThemeButton();
    try {
        localStorage.setItem("siteHalloweenTheme", enabled ? "on" : "off");
    } catch (_) {}
    if (typeof window.syncNewYearCtaButton === "function") {
        window.syncNewYearCtaButton();
    }
}

function toggleHalloweenTheme() {
    applyHalloweenTheme(!document.body.classList.contains("halloween-theme"));
}

/* =========================================================
   ⭐ ЗВЁЗДЫ И КОМЕТЫ
   ========================================================= */
function createStars() {
    if (document.querySelector(".star")) return;
    for (let i = 0; i < 100; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        const size = Math.random() * 2.5 + 1;
        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.animationDelay = Math.random() * 3 + "s";
        document.body.appendChild(star);
    }
}

function createComet() {
    const comet = document.createElement("div");
    const tail = document.createElement("div");
    comet.className = "comet";
    tail.className = "comet-tail";
    document.body.appendChild(tail);
    document.body.appendChild(comet);

    const startX = window.innerWidth + 60;
    const startY = -60;
    const endX = -150;
    const endY = window.innerHeight + 150;
    const duration = 3500;
    const startTime = performance.now();

    function animate(time) {
        const progress = (time - startTime) / duration;
        if (progress >= 1) {
            comet.remove();
            tail.remove();
            return;
        }
        const x = startX + (endX - startX) * progress;
        const y = startY + (endY - startY) * progress;
        comet.style.left = x - 9 + "px";
        comet.style.top = y - 9 + "px";
        tail.style.left = x - 5 + "px";
        tail.style.top = y + 5 + "px";
        tail.style.transform = "rotate(-45deg)";

        let opacity = 1;
        if (progress < 0.1) opacity = progress / 0.1;
        else if (progress > 0.85) opacity = (1 - progress) / 0.15;

        comet.style.opacity = opacity;
        tail.style.opacity = opacity;
        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

document.addEventListener("DOMContentLoaded", () => {
    let savedTheme = "off";
    try {
        savedTheme = localStorage.getItem("siteHalloweenTheme") || "off";
    } catch (_) {}
    applyHalloweenTheme(savedTheme === "on");

    changeLanguage(currentLanguage);
    createStars();

    setTimeout(createComet, 1500);
    setInterval(createComet, 6000);

    document.getElementById("planetModal")?.addEventListener("click", e => {
        if (e.target === e.currentTarget) closePlanet();
    });
    document.getElementById("moonModal")?.addEventListener("click", e => {
        if (e.target === e.currentTarget) closeMoon();
    });
});