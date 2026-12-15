/* =========================================================
   🌌 КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ — ОСНОВНОЙ SCRIPT
   ========================================================= */

let currentLanguage = localStorage.getItem("siteLanguage") || "ru";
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
   🌍 ОСНОВНЫЕ ПЕРЕВОДЫ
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
        fact: "🔭 Интересный факт",
        footer: "🌌 Космическое приключение имени Папайруса © 2026",
        close: "Закрыть"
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
        fact: "🔭 Қызықты дерек",
        footer: "🌌 Папайрустың ғарыштық шытырман оқиғасы © 2026",
        close: "Жабу"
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
        fact: "🔭 Zajímavý fakt",
        footer: "🌌 Papyrusovo vesmírné dobrodružství © 2026",
        close: "Zavřít"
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
        fact: "🔭 Interesting fact",
        footer: "🌌 Papyrus Space Adventure © 2026",
        close: "Close"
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
        fact: "🔭 Interessanter Fakt",
        footer: "🌌 Weltraumabenteuer von Papyrus © 2026",
        close: "Schließen"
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
        fact: "🔭 Fait intéressant",
        footer: "🌌 Aventure spatiale de Papyrus © 2026",
        close: "Fermer"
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
        temperature: "Temperatura:", diameter: "Diámetro:", mass: "Masa:",
        distance: "Distancia al Sol:", day: "Duración del día:", year: "Duración del año:",
        moons: "Lunas:", rings: "Anillos:", atmosphere: "Atmósfera:",
        fact: "🔭 Dato interesante", footer: "🌌 Aventura espacial de Papyrus © 2026", close: "Cerrar"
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
        temperature: "Temperatura:", diameter: "Diametro:", mass: "Massa:",
        distance: "Distanza dal Sole:", day: "Durata del giorno:", year: "Durata dell'anno:",
        moons: "Lune:", rings: "Anelli:", atmosphere: "Atmosfera:",
        fact: "🔭 Curiosità", footer: "🌌 Avventura spaziale di Papyrus © 2026", close: "Chiudi"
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
        temperature: "Temperatura:", diameter: "Średnica:", mass: "Masa:",
        distance: "Odległość od Słońca:", day: "Długość doby:", year: "Długość roku:",
        moons: "Księżyce:", rings: "Pierścienie:", atmosphere: "Atmosfera:",
        fact: "🔭 Ciekawostka", footer: "🌌 Kosmiczna przygoda Papyrusa © 2026", close: "Zamknij"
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
        temperature: "Temperatuur:", diameter: "Diameter:", mass: "Massa:",
        distance: "Afstand tot de zon:", day: "Lengte van de dag:", year: "Lengte van het jaar:",
        moons: "Manen:", rings: "Ringen:", atmosphere: "Atmosfeer:",
        fact: "🔭 Interessant weetje", footer: "🌌 Papyrus' ruimteavontuur © 2026", close: "Sluiten"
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
        temperature: "Температура:", diameter: "Діаметр:", mass: "Маса:",
        distance: "Відстань від Сонця:", day: "Тривалість дня:", year: "Тривалість року:",
        moons: "Супутники:", rings: "Кільця:", atmosphere: "Атмосфера:",
        fact: "🔭 Цікава інформація", footer: "🌌 Космічна пригода Папайруса © 2026", close: "Закрити"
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
        temperature: "Температура:", diameter: "Диаметър:", mass: "Маса:",
        distance: "Разстояние от Слънцето:", day: "Продължителност на деня:", year: "Продължителност на годината:",
        moons: "Спътници:", rings: "Пръстени:", atmosphere: "Атмосфера:",
        fact: "🔭 Интересен факт", footer: "🌌 Космическото приключение на Папирус © 2026", close: "Затвори"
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
        temperature: "Температур:", diameter: "Диаметр:", mass: "Жин:",
        distance: "Нарнаас тээш зай:", day: "Өдрийн урт:", year: "Жилийн урт:",
        moons: "Дагуулууд:", rings: "Бөгж:", atmosphere: "Агаар мандал:",
        fact: "🔭 Сонирхолтой баримт", footer: "🌌 Папирусын сансрын адал явдал © 2026", close: "Хаах"
    }
};
window.languages = languages;

/* =========================================================
   🪐 ПЛАНЕТЫ
   ========================================================= */
const planets = {
    "Меркурий": {
        icon: "☿",
        ru: { name: "Меркурий", description: "Ближайшая к Солнцу планета.", temperature: "от −180°C до +430°C", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57,9 млн км", day: "58,6 земных суток", year: "88 земных суток", moons: "0", rings: "Нет", atmosphere: "Практически отсутствует", fact: "Меркурий — самая маленькая планета Солнечной системы." },
        kk: { name: "Меркурий", description: "Күнге ең жақын ғаламшар.", temperature: "−180°C-тан +430°C-қа дейін", diameter: "4 879 км", mass: "3,30 × 10²³ кг", distance: "57,9 млн км", day: "58,6 Жер тәулігі", year: "88 Жер тәулігі", moons: "0", rings: "Жоқ", atmosphere: "Іс жүзінде жоқ", fact: "Меркурий — Күн жүйесіндегі ең кішкентай ғаламшар." },
        cs: { name: "Merkur", description: "Planeta nejbližší Slunci.", temperature: "od −180 °C do +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 mil. km", day: "58,6 pozemského dne", year: "88 pozemských dní", moons: "0", rings: "Ne", atmosphere: "Téměř žádná", fact: "Merkur je nejmenší planeta Sluneční soustavy." },
        en: { name: "Mercury", description: "The planet closest to the Sun.", temperature: "−180°C to +430°C", diameter: "4,879 km", mass: "3.30 × 10²³ kg", distance: "57.9 million km", day: "58.6 Earth days", year: "88 Earth days", moons: "0", rings: "No", atmosphere: "Almost none", fact: "Mercury is the smallest planet in the Solar System." },
        de: { name: "Merkur", description: "Der sonnennächste Planet.", temperature: "−180 °C bis +430 °C", diameter: "4.879 km", mass: "3,30 × 10²³ kg", distance: "57,9 Mio. km", day: "58,6 Erdtage", year: "88 Erdtage", moons: "0", rings: "Nein", atmosphere: "Fast keine", fact: "Merkur ist der kleinste Planet des Sonnensystems." },
        fr: { name: "Mercure", description: "La planète la plus proche du Soleil.", temperature: "de −180 °C à +430 °C", diameter: "4 879 km", mass: "3,30 × 10²³ kg", distance: "57,9 millions de km", day: "58,6 jours terrestres", year: "88 jours terrestres", moons: "0", rings: "Non", atmosphere: "Presque inexistante", fact: "Mercure est la plus petite planète du Système solaire." }
    },
    "Венера": {
        icon: "♀",
        ru: { name: "Венера", description: "Самая горячая планета.", temperature: "около +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108,2 млн км", day: "243 земных суток", year: "224,7 земных суток", moons: "0", rings: "Нет", atmosphere: "Углекислый газ", fact: "На Венере температура выше, чем на Меркурии." },
        kk: { name: "Шолпан", description: "Ең ыстық ғаламшар.", temperature: "шамамен +465°C", diameter: "12 104 км", mass: "4,87 × 10²⁴ кг", distance: "108,2 млн км", day: "243 Жер тәулігі", year: "224,7 Жер тәулігі", moons: "0", rings: "Жоқ", atmosphere: "Көмірқышқыл газы", fact: "Шолпандағы температура Меркурийден де жоғары." },
        cs: { name: "Venuše", description: "Nejteplejší planeta.", temperature: "asi +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 mil. km", day: "243 pozemských dní", year: "224,7 pozemského dne", moons: "0", rings: "Ne", atmosphere: "Oxid uhličitý", fact: "Venuše je teplejší než Merkur." },
        en: { name: "Venus", description: "The hottest planet.", temperature: "about +465°C", diameter: "12,104 km", mass: "4.87 × 10²⁴ kg", distance: "108.2 million km", day: "243 Earth days", year: "224.7 Earth days", moons: "0", rings: "No", atmosphere: "Carbon dioxide", fact: "Venus is hotter than Mercury." },
        de: { name: "Venus", description: "Der heißeste Planet.", temperature: "etwa +465 °C", diameter: "12.104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 Mio. km", day: "243 Erdtage", year: "224,7 Erdtage", moons: "0", rings: "Nein", atmosphere: "Kohlendioxid", fact: "Die Venus ist heißer als Merkur." },
        fr: { name: "Vénus", description: "La planète la plus chaude.", temperature: "environ +465 °C", diameter: "12 104 km", mass: "4,87 × 10²⁴ kg", distance: "108,2 millions de km", day: "243 jours terrestres", year: "224,7 jours terrestres", moons: "0", rings: "Non", atmosphere: "Dioxyde de carbone", fact: "Vénus est plus chaude que Mercure." }
    },
    "Земля": {
        icon: "🌍",
        ru: { name: "Земля", description: "Наш родной дом.", temperature: "в среднем +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149,6 млн км", day: "23 ч 56 мин", year: "365,25 суток", moons: "1", rings: "Нет", atmosphere: "Азот и кислород", fact: "Земля — единственная известная планета с жизнью." },
        kk: { name: "Жер", description: "Біздің туған ғаламшарымыз.", temperature: "орташа +15°C", diameter: "12 742 км", mass: "5,97 × 10²⁴ кг", distance: "149,6 млн км", day: "23 сағ 56 мин", year: "365,25 тәулік", moons: "1", rings: "Жоқ", atmosphere: "Азот және оттегі", fact: "Жер — тіршілік бар екені белгілі жалғыз ғаламшар." },
        cs: { name: "Země", description: "Náš domov.", temperature: "průměrně +15 °C", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 mil. km", day: "23 h 56 min", year: "365,25 dne", moons: "1", rings: "Ne", atmosphere: "Dusík a kyslík", fact: "Země je jediná známá planeta s životem." },
        en: { name: "Earth", description: "Our home planet.", temperature: "average +15°C", diameter: "12,742 km", mass: "5.97 × 10²⁴ kg", distance: "149.6 million km", day: "23 h 56 min", year: "365.25 days", moons: "1", rings: "No", atmosphere: "Nitrogen and oxygen", fact: "Earth is the only known planet with life." },
        de: { name: "Erde", description: "Unser Heimatplanet.", temperature: "durchschnittlich +15 °C", diameter: "12.742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 Mio. km", day: "23 h 56 min", year: "365,25 Tage", moons: "1", rings: "Nein", atmosphere: "Stickstoff und Sauerstoff", fact: "Die Erde ist der einzige bekannte Planet mit Leben." },
        fr: { name: "Terre", description: "Notre planète d'origine.", temperature: "en moyenne +15 °C", diameter: "12 742 km", mass: "5,97 × 10²⁴ kg", distance: "149,6 millions de km", day: "23 h 56 min", year: "365,25 jours", moons: "1", rings: "Non", atmosphere: "Azote et oxygène", fact: "La Terre est la seule planète connue abritant la vie." }
    },
    "Марс": {
        icon: "🔴",
        ru: { name: "Марс", description: "Красная планета.", temperature: "около −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227,9 млн км", day: "24 ч 37 мин", year: "687 земных суток", moons: "2", rings: "Нет", atmosphere: "Углекислый газ", fact: "На Марсе находится крупнейший вулкан Солнечной системы — Олимп." },
        kk: { name: "Марс", description: "Қызыл ғаламшар.", temperature: "шамамен −63°C", diameter: "6 779 км", mass: "6,42 × 10²³ кг", distance: "227,9 млн км", day: "24 сағ 37 мин", year: "687 Жер тәулігі", moons: "2", rings: "Жоқ", atmosphere: "Көмірқышқыл газы", fact: "Марста Күн жүйесіндегі ең үлкен жанартау — Олимп орналасқан." },
        cs: { name: "Mars", description: "Rudá planeta.", temperature: "asi −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 mil. km", day: "24 h 37 min", year: "687 pozemských dní", moons: "2", rings: "Ne", atmosphere: "Oxid uhličitý", fact: "Na Marsu se nachází největší sopka Sluneční soustavy, Olympus." },
        en: { name: "Mars", description: "The Red Planet.", temperature: "about −63°C", diameter: "6,779 km", mass: "6.42 × 10²³ kg", distance: "227.9 million km", day: "24 h 37 min", year: "687 Earth days", moons: "2", rings: "No", atmosphere: "Carbon dioxide", fact: "Mars is home to Olympus Mons, the largest volcano in the Solar System." },
        de: { name: "Mars", description: "Der Rote Planet.", temperature: "etwa −63 °C", diameter: "6.779 km", mass: "6,42 × 10²³ kg", distance: "227,9 Mio. km", day: "24 h 37 min", year: "687 Erdtage", moons: "2", rings: "Nein", atmosphere: "Kohlendioxid", fact: "Auf dem Mars befindet sich Olympus Mons, der größte Vulkan des Sonnensystems." },
        fr: { name: "Mars", description: "La planète rouge.", temperature: "environ −63 °C", diameter: "6 779 km", mass: "6,42 × 10²³ kg", distance: "227,9 millions de km", day: "24 h 37 min", year: "687 jours terrestres", moons: "2", rings: "Non", atmosphere: "Dioxyde de carbone", fact: "Mars abrite Olympus Mons, le plus grand volcan du Système solaire." }
    },
    "Юпитер": {
        icon: "🟠",
        ru: { name: "Юпитер", description: "Крупнейшая планета Солнечной системы.", temperature: "около −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778,5 млн км", day: "9 ч 56 мин", year: "11,86 земных лет", moons: "95+", rings: "Есть", atmosphere: "Водород и гелий", fact: "Большое Красное Пятно — гигантский шторм, существующий сотни лет." },
        kk: { name: "Юпитер", description: "Күн жүйесіндегі ең үлкен ғаламшар.", temperature: "шамамен −110°C", diameter: "139 820 км", mass: "1,90 × 10²⁷ кг", distance: "778,5 млн км", day: "9 сағ 56 мин", year: "11,86 Жер жылы", moons: "95+", rings: "Бар", atmosphere: "Сутегі және гелий", fact: "Үлкен Қызыл Дақ — жүздеген жыл бойы өмір сүріп келе жатқан алып дауыл." },
        cs: { name: "Jupiter", description: "Největší planeta Sluneční soustavy.", temperature: "asi −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 mil. km", day: "9 h 56 min", year: "11,86 pozemského roku", moons: "95+", rings: "Ano", atmosphere: "Vodík a helium", fact: "Velká rudá skvrna je obrovská bouře, která trvá stovky let." },
        en: { name: "Jupiter", description: "The largest planet in the Solar System.", temperature: "about −110°C", diameter: "139,820 km", mass: "1.90 × 10²⁷ kg", distance: "778.5 million km", day: "9 h 56 min", year: "11.86 Earth years", moons: "95+", rings: "Yes", atmosphere: "Hydrogen and helium", fact: "The Great Red Spot is a giant storm that has lasted for centuries." },
        de: { name: "Jupiter", description: "Der größte Planet des Sonnensystems.", temperature: "etwa −110 °C", diameter: "139.820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 Mio. km", day: "9 h 56 min", year: "11,86 Erdenjahre", moons: "95+", rings: "Ja", atmosphere: "Wasserstoff und Helium", fact: "Der Große Rote Fleck ist ein riesiger Sturm, der seit Jahrhunderten besteht." },
        fr: { name: "Jupiter", description: "La plus grande planète du Système solaire.", temperature: "environ −110 °C", diameter: "139 820 km", mass: "1,90 × 10²⁷ kg", distance: "778,5 millions de km", day: "9 h 56 min", year: "11,86 années terrestres", moons: "95+", rings: "Oui", atmosphere: "Hydrogène et hélium", fact: "La Grande Tache rouge est une gigantesque tempête qui dure depuis des siècles." }
    },
    "Сатурн": {
        icon: "🪐",
        ru: { name: "Сатурн", description: "Планета с великолепными кольцами.", temperature: "около −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1,43 млрд км", day: "10 ч 42 мин", year: "29,45 земных лет", moons: "140+", rings: "Есть", atmosphere: "Водород и гелий", fact: "Кольца Сатурна состоят преимущественно из льда и камней." },
        kk: { name: "Сатурн", description: "Керемет сақиналары бар ғаламшар.", temperature: "шамамен −140°C", diameter: "116 460 км", mass: "5,68 × 10²⁶ кг", distance: "1,43 млрд км", day: "10 сағ 42 мин", year: "29,45 Жер жылы", moons: "140+", rings: "Бар", atmosphere: "Сутегі және гелий", fact: "Сатурнның сақиналары негізінен мұз бен тастардан тұрады." },
        cs: { name: "Saturn", description: "Planeta s nádhernými prstenci.", temperature: "asi −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 mld. km", day: "10 h 42 min", year: "29,45 pozemského roku", moons: "140+", rings: "Ano", atmosphere: "Vodík a helium", fact: "Saturnovy prstence se skládají převážně z ledu a hornin." },
        en: { name: "Saturn", description: "A planet with magnificent rings.", temperature: "about −140°C", diameter: "116,460 km", mass: "5.68 × 10²⁶ kg", distance: "1.43 billion km", day: "10 h 42 min", year: "29.45 Earth years", moons: "140+", rings: "Yes", atmosphere: "Hydrogen and helium", fact: "Saturn's rings are made mostly of ice and rock." },
        de: { name: "Saturn", description: "Ein Planet mit prächtigen Ringen.", temperature: "etwa −140 °C", diameter: "116.460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 Mrd. km", day: "10 h 42 min", year: "29,45 Erdenjahre", moons: "140+", rings: "Ja", atmosphere: "Wasserstoff und Helium", fact: "Die Ringe des Saturn bestehen hauptsächlich aus Eis und Gestein." },
        fr: { name: "Saturne", description: "Une planète aux magnifiques anneaux.", temperature: "environ −140 °C", diameter: "116 460 km", mass: "5,68 × 10²⁶ kg", distance: "1,43 milliard de km", day: "10 h 42 min", year: "29,45 années terrestres", moons: "140+", rings: "Oui", atmosphere: "Hydrogène et hélium", fact: "Les anneaux de Saturne sont principalement composés de glace et de roches." }
    },
    "Уран": {
        icon: "🔵",
        ru: { name: "Уран", description: "Ледяной гигант.", temperature: "около −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2,87 млрд км", day: "17 ч 14 мин", year: "84 земных года", moons: "27", rings: "Есть", atmosphere: "Водород, гелий и метан", fact: "Уран вращается почти лёжа на боку." },
        kk: { name: "Уран", description: "Мұзды алып.", temperature: "шамамен −195°C", diameter: "50 724 км", mass: "8,68 × 10²⁵ кг", distance: "2,87 млрд км", day: "17 сағ 14 мин", year: "84 Жер жылы", moons: "27", rings: "Бар", atmosphere: "Сутегі, гелий және метан", fact: "Уран өз осінде бүйірімен жатқандай айналады." },
        cs: { name: "Uran", description: "Ledový obr.", temperature: "asi −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 mld. km", day: "17 h 14 min", year: "84 pozemských let", moons: "27", rings: "Ano", atmosphere: "Vodík, helium a metan", fact: "Uran se otáčí téměř naležato." },
        en: { name: "Uranus", description: "An ice giant.", temperature: "about −195°C", diameter: "50,724 km", mass: "8.68 × 10²⁵ kg", distance: "2.87 billion km", day: "17 h 14 min", year: "84 Earth years", moons: "27", rings: "Yes", atmosphere: "Hydrogen, helium and methane", fact: "Uranus rotates almost on its side." },
        de: { name: "Uranus", description: "Ein Eisriese.", temperature: "etwa −195 °C", diameter: "50.724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 Mrd. km", day: "17 h 14 min", year: "84 Erdenjahre", moons: "27", rings: "Ja", atmosphere: "Wasserstoff, Helium und Methan", fact: "Uranus dreht sich fast auf der Seite." },
        fr: { name: "Uranus", description: "Une géante de glace.", temperature: "environ −195 °C", diameter: "50 724 km", mass: "8,68 × 10²⁵ kg", distance: "2,87 milliards de km", day: "17 h 14 min", year: "84 années terrestres", moons: "27", rings: "Oui", atmosphere: "Hydrogène, hélium et méthane", fact: "Uranus tourne presque sur le côté." }
    },
    "Нептун": {
        icon: "🔵",
        ru: { name: "Нептун", description: "Самая далёкая планета.", temperature: "около −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4,50 млрд км", day: "16 ч 6 мин", year: "164,8 земных года", moons: "14", rings: "Есть", atmosphere: "Водород, гелий и метан", fact: "На Нептуне дуют одни из самых быстрых ветров в Солнечной системе." },
        kk: { name: "Нептун", description: "Күннен ең алыс ғаламшар.", temperature: "шамамен −200°C", diameter: "49 244 км", mass: "1,02 × 10²⁶ кг", distance: "4,50 млрд км", day: "16 сағ 6 мин", year: "164,8 Жер жылы", moons: "14", rings: "Бар", atmosphere: "Сутегі, гелий және метан", fact: "Нептунда Күн жүйесіндегі ең жылдам желдердің кейбірі соғады." },
        cs: { name: "Neptun", description: "Nejvzdálenější planeta.", temperature: "asi −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 mld. km", day: "16 h 6 min", year: "164,8 pozemského roku", moons: "14", rings: "Ano", atmosphere: "Vodík, helium a metan", fact: "Na Neptunu vanou jedny z nejrychlejších větrů ve Sluneční soustavě." },
        en: { name: "Neptune", description: "The most distant planet.", temperature: "about −200°C", diameter: "49,244 km", mass: "1.02 × 10²⁶ kg", distance: "4.50 billion km", day: "16 h 6 min", year: "164.8 Earth years", moons: "14", rings: "Yes", atmosphere: "Hydrogen, helium and methane", fact: "Neptune has some of the fastest winds in the Solar System." },
        de: { name: "Neptun", description: "Der am weitesten entfernte Planet.", temperature: "etwa −200 °C", diameter: "49.244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 Mrd. km", day: "16 h 6 min", year: "164,8 Erdenjahre", moons: "14", rings: "Ja", atmosphere: "Wasserstoff, Helium und Methan", fact: "Auf Neptun herrschen einige der schnellsten Winde im Sonnensystem." },
        fr: { name: "Neptune", description: "La planète la plus éloignée.", temperature: "environ −200 °C", diameter: "49 244 km", mass: "1,02 × 10²⁶ kg", distance: "4,50 milliards de km", day: "16 h 6 min", year: "164,8 années terrestres", moons: "14", rings: "Oui", atmosphere: "Hydrogène, hélium et méthane", fact: "Neptune possède certains des vents les plus rapides du Système solaire." }
    },
    "Плутон": {
        icon: "🧊",
        ru: { name: "Плутон", description: "Карликовая планета пояса Койпера.", temperature: "около −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "около 5,9 млрд км", day: "153,3 часа", year: "248 земных лет", moons: "5", rings: "Нет", atmosphere: "Азот, метан и угарный газ", fact: "Плутон был классифицирован как карликовая планета в 2006 году." },
        kk: { name: "Плутон", description: "Койпер белдеуіндегі ергежейлі ғаламшар.", temperature: "шамамен −230°C", diameter: "2 377 км", mass: "1,31 × 10²² кг", distance: "шамамен 5,9 млрд км", day: "153,3 сағат", year: "248 Жер жылы", moons: "5", rings: "Жоқ", atmosphere: "Азот, метан және көміртек тотығы", fact: "Плутон 2006 жылы ергежейлі ғаламшар ретінде жіктелді." },
        cs: { name: "Pluto", description: "Trpasličí planeta Kuiperova pásu.", temperature: "asi −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "asi 5,9 mld. km", day: "153,3 hodiny", year: "248 pozemských let", moons: "5", rings: "Ne", atmosphere: "Dusík, metan a oxid uhelnatý", fact: "Pluto bylo v roce 2006 klasifikováno jako trpasličí planeta." },
        en: { name: "Pluto", description: "A dwarf planet in the Kuiper Belt.", temperature: "about −230°C", diameter: "2,377 km", mass: "1.31 × 10²² kg", distance: "about 5.9 billion km", day: "153.3 hours", year: "248 Earth years", moons: "5", rings: "No", atmosphere: "Nitrogen, methane and carbon monoxide", fact: "Pluto was classified as a dwarf planet in 2006." },
        de: { name: "Pluto", description: "Ein Zwergplanet im Kuipergürtel.", temperature: "etwa −230 °C", diameter: "2.377 km", mass: "1,31 × 10²² kg", distance: "etwa 5,9 Mrd. km", day: "153,3 Stunden", year: "248 Erdenjahre", moons: "5", rings: "Nein", atmosphere: "Stickstoff, Methan und Kohlenmonoxid", fact: "Pluto wurde 2006 als Zwergplanet klassifiziert." },
        fr: { name: "Pluton", description: "Une planète naine de la ceinture de Kuiper.", temperature: "environ −230 °C", diameter: "2 377 km", mass: "1,31 × 10²² kg", distance: "environ 5,9 milliards de km", day: "153,3 heures", year: "248 années terrestres", moons: "5", rings: "Non", atmosphere: "Azote, méthane et monoxyde de carbone", fact: "Pluton a été classée comme planète naine en 2006." }
    }
};

/* =========================================================
   🌙 СПУТНИКИ
   ========================================================= */
const moons = {
    "Луна": { icon: "🌕", ru: { planet: "Земля", diameter: "3 474 км", temperature: "от −173°C до +127°C", description: "Луна — естественный спутник Земли.", fact: "Луна всегда обращена к Земле одной и той же стороной." }, en: { planet: "Earth", diameter: "3,474 km", temperature: "−173°C to +127°C", description: "The Moon is Earth's natural satellite.", fact: "The Moon always keeps the same side facing Earth." } },
    "Фобос": { icon: "🔴", ru: { planet: "Марс", diameter: "около 22 км", temperature: "очень низкая", description: "Фобос — крупнейший и ближайший спутник Марса.", fact: "Фобос постепенно приближается к Марсу." }, en: { planet: "Mars", diameter: "about 22 km", temperature: "very low", description: "Phobos is the largest and closest moon of Mars.", fact: "Phobos is gradually moving closer to Mars." } },
    "Деймос": { icon: "🔴", ru: { planet: "Марс", diameter: "около 12 км", temperature: "очень низкая", description: "Деймос — небольшой спутник Марса.", fact: "Название Деймос означает «ужас»." }, en: { planet: "Mars", diameter: "about 12 km", temperature: "very low", description: "Deimos is a small moon of Mars.", fact: "The name Deimos means “terror”." } },
    "Ио": { icon: "🟠", ru: { planet: "Юпитер", diameter: "3 643 км", temperature: "около −130°C", description: "Ио — спутник Юпитера с чрезвычайно активными вулканами.", fact: "Ио — самый вулканически активный мир Солнечной системы." }, en: { planet: "Jupiter", diameter: "3,643 km", temperature: "about −130°C", description: "Io is a moon of Jupiter with extremely active volcanoes.", fact: "Io is the most volcanically active world in the Solar System." } },
    "Европа": { icon: "🧊", ru: { planet: "Юпитер", diameter: "3 122 км", temperature: "около −160°C", description: "Европа — ледяной спутник Юпитера.", fact: "Под её ледяной поверхностью, вероятно, находится океан." }, en: { planet: "Jupiter", diameter: "3,122 km", temperature: "about −160°C", description: "Europa is an icy moon of Jupiter.", fact: "An ocean likely exists beneath its icy surface." } },
    "Ганимед": { icon: "🌑", ru: { planet: "Юпитер", diameter: "5 268 км", temperature: "около −160°C", description: "Ганимед — крупнейший спутник Солнечной системы.", fact: "Ганимед больше Меркурия по диаметру." }, en: { planet: "Jupiter", diameter: "5,268 km", temperature: "about −160°C", description: "Ganymede is the largest moon in the Solar System.", fact: "Ganymede is larger than Mercury in diameter." } },
    "Каллисто": { icon: "🌑", ru: { planet: "Юпитер", diameter: "4 821 км", temperature: "около −140°C", description: "Каллисто — один из крупнейших спутников Юпитера.", fact: "Поверхность Каллисто покрыта множеством ударных кратеров." }, en: { planet: "Jupiter", diameter: "4,821 km", temperature: "about −140°C", description: "Callisto is one of Jupiter's largest moons.", fact: "Callisto's surface is covered with many impact craters." } },
    "Титан": { icon: "🪐", ru: { planet: "Сатурн", diameter: "5 150 км", temperature: "около −179°C", description: "Титан — крупнейший спутник Сатурна.", fact: "Титан имеет плотную атмосферу и моря из жидких углеводородов." }, en: { planet: "Saturn", diameter: "5,150 km", temperature: "about −179°C", description: "Titan is the largest moon of Saturn.", fact: "Titan has a thick atmosphere and lakes of liquid hydrocarbons." } },
    "Энцелад": { icon: "❄️", ru: { planet: "Сатурн", diameter: "около 504 км", temperature: "около −200°C", description: "Энцелад — небольшой ледяной спутник Сатурна.", fact: "Из его южной области вырываются струи водяного пара и льда." }, en: { planet: "Saturn", diameter: "about 504 km", temperature: "about −200°C", description: "Enceladus is a small icy moon of Saturn.", fact: "Jets of water vapor and ice erupt from its southern region." } },
    "Тритон": { icon: "🔵", ru: { planet: "Нептун", diameter: "2 707 км", temperature: "около −235°C", description: "Тритон — крупнейший спутник Нептуна.", fact: "Тритон движется вокруг Нептуна в обратном направлении относительно вращения планеты." }, en: { planet: "Neptune", diameter: "2,707 km", temperature: "about −235°C", description: "Triton is the largest moon of Neptune.", fact: "Triton orbits Neptune in the opposite direction to the planet's rotation." } }
};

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
        const title = card.querySelector("h3");
        const description = card.querySelector("p");
        const image = card.querySelector("img");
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

function showMoon(name) {
    const moon = moons[name];
    const modal = document.getElementById("moonModal");
    if (!moon || !modal) return;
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
    modal.dataset.moon = name;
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

function changeLanguage(language) {
    if (!languages[language]) return;

    currentLanguage = language;
    window.currentLanguage = language;
    localStorage.setItem("siteLanguage", language);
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

    const languageData = {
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

    const languageButton = document.getElementById("languageButton");
    const selected = languageData[language];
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
        showMoon(moonModal.dataset.moon);
    }

    const dropdown = document.getElementById("languageDropdown");
    if (dropdown) dropdown.classList.remove("open");
}

function toggleLanguageMenu() {
    const dropdown = document.getElementById("languageDropdown");
    if (dropdown) dropdown.classList.toggle("open");
}

document.addEventListener("click", event => {
    const menu = document.querySelector(".language-menu");
    const dropdown = document.getElementById("languageDropdown");
    if (menu && dropdown && !menu.contains(event.target)) {
        dropdown.classList.remove("open");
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
    button.textContent = isHalloween ? "🌌 Обычная тема" : "🎃 Хэллоуин";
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