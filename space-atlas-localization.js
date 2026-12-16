(() => {
    "use strict";

    const LANG_KEY = "siteLanguage";
    const LEGACY_LANG_KEY = "site_lang";

    const LANGUAGES = [
        "ru", "en", "fr", "de", "es", "it", "pl", "nl", "kk", "cs", "uk", "bg", "mn"
    ];

    const LANGUAGE_INDEX = {
        en: 0,
        fr: 1,
        de: 2,
        es: 3,
        it: 4,
        pl: 5,
        nl: 6,
        kk: 7,
        cs: 8,
        uk: 9,
        bg: 10,
        mn: 11
    };

    const NEW_LANG_INDEX = {
        uk: 0,
        bg: 1,
        mn: 2
    };

    // Порядок элементов в массивах:
    // [en, fr, de, es, it, pl, nl, kk, cs, uk, bg, mn]
    const PHRASES = {
        "Солнце": ["Sun", "Soleil", "Sonne", "Sol", "Sole", "Słońce", "Zon", "Күн", "Slunce", "Сонце", "Слънце", "Нар"],
        "Земля": ["Earth", "Terre", "Erde", "Tierra", "Terra", "Ziemia", "Aarde", "Жер", "Země", "Земля", "Земя", "Дэлхий"],
        "Марс": ["Mars", "Mars", "Mars", "Marte", "Marte", "Mars", "Mars", "Марс", "Mars", "Марс", "Марс", "Ангараг"],
        "Плутон": ["Pluto", "Pluton", "Pluto", "Plutón", "Plutone", "Pluton", "Pluto", "Плутон", "Pluto", "Плутон", "Плутон", "Дэлхий ван"],
        "Луна": ["Moon", "Lune", "Mond", "Luna", "Luna", "Księżyc", "Maan", "Ай", "Měsíc", "Місяць", "Луна", "Сар"],
        "Юпитер": ["Jupiter", "Jupiter", "Jupiter", "Júpiter", "Giove", "Jowisz", "Jupiter", "Юпитер", "Jupiter", "Юпітер", "Юпитер", "Бархасбадь"],
        "Сатурн": ["Saturn", "Saturne", "Saturn", "Saturno", "Saturno", "Saturn", "Saturnus", "Сатурн", "Saturn", "Сатурн", "Сатурн", "Санчир"],
        "Нептун": ["Neptune", "Neptune", "Neptun", "Neptuno", "Nettuno", "Neptun", "Neptunus", "Нептун", "Neptun", "Нептун", "Нептун", "Далайн ван"],
        "Меркурий": ["Mercury", "Mercure", "Merkur", "Mercurio", "Mercurio", "Merkury", "Mercurius", "Меркурий", "Merkur", "Меркурій", "Меркурий", "Буд"],
        "Венера": ["Venus", "Vénus", "Venus", "Venus", "Venere", "Wenus", "Venus", "Шолпан", "Venuše", "Венера", "Венера", "Сугар"],
        "Уран": ["Uranus", "Uranus", "Uranus", "Urano", "Urano", "Uran", "Uranus", "Уран", "Uran", "Уран", "Уран", "Тэнгэрийн ван"],
        "Сириус": ["Sirius", "Sirius", "Sirius", "Sirio", "Sirio", "Syriusz", "Sirius", "Сириус", "Sirius", "Сіріус", "Сириус", "Сириус"],
        "Полярная звезда": ["Polaris", "Étoile polaire", "Polarstern", "Estrella Polar", "Stella Polare", "Gwiazda Polarna", "Poolster", "Темірқазық", "Polárka", "Полярна зоря", "Полярна звезда", "Алтан гадас"],
        "Бетельгейзе": ["Betelgeuse", "Bételgeuse", "Beteigeuze", "Betelgeuse", "Betelgeuse", "Betelgeza", "Betelgeuze", "Бетельгейзе", "Betelgeuze", "Бетельгейзе", "Бетелгейзе", "Бетельгейзе"],
        "Титан": ["Titan", "Titan", "Titan", "Titán", "Titano", "Tytan", "Titan", "Титан", "Titan", "Титан", "Титан", "Титан"],
        "Европа": ["Europa", "Europe", "Europa", "Europa", "Europa", "Europa", "Europa", "Еуропа", "Europa", "Європа", "Европа", "Европа"],
        "Фобос": ["Phobos", "Phobos", "Phobos", "Fobos", "Fobos", "Fobos", "Phobos", "Фобос", "Phobos", "Фобос", "Фобос", "Фобос"],

        "🌌 Космический атлас": ["🌌 Space Atlas", "🌌 Atlas spatial", "🌌 Weltraumatlas", "🌌 Atlas espacial", "🌌 Atlante spaziale", "🌌 Atlas kosmiczny", "🌌 Ruimteatlas", "🌌 Ғарыш атласы", "🌌 Vesmírný atlas", "🌌 Космічний атлас", "🌌 Космически атлас", "🌌 Сансрын атлас"],
        "Космический атлас — Папайрус": ["Space Atlas — Papyrus", "Atlas spatial — Papyrus", "Weltraumatlas — Papyrus", "Atlas espacial — Papyrus", "Atlante spaziale — Papyrus", "Atlas kosmiczny — Papyrus", "Ruimteatlas — Papyrus", "Ғарыш атласы — Папирус", "Vesmírný atlas — Papyrus", "Космічний атлас — Папайрус", "Космически атлас — Папирус", "Сансрын атлас — Папирус"],
        "Выбор языка": ["Choose language", "Choisir la langue", "Sprache auswählen", "Elegir idioma", "Scegli la lingua", "Wybierz język", "Taal kiezen", "Тілді таңдау", "Vybrat jazyk", "Вибір мови", "Избор на език", "Хэл сонгох"],
        "Назад": ["Back", "Retour", "Zurück", "Volver", "Indietro", "Wróć", "Terug", "Артқа", "Zpět", "Назад", "Назад", "Буцах"],
        "← Назад": ["← Back", "← Retour", "← Zurück", "← Volver", "← Indietro", "← Wróć", "← Terug", "← Артқа", "← Zpět", "← Назад", "← Назад", "← Буцах"],
        "← На главную": ["← Home", "← Accueil", "← Zur Startseite", "← Volver al inicio", "← Torna alla pagina principale", "← Strona główna", "← Naar de hoofdpagina", "← Басты бетке", "← Zpět na hlavní stránku", "← На головну", "← Към началото", "← Нүүр хуудас"],
        "Исследуй космос!": ["Explore space!", "Explore l’espace !", "Erkunde das Weltall!", "¡Explora el espacio!", "Esplora lo spazio!", "Odkrywaj kosmos!", "Verken de ruimte!", "Ғарышты зертте!", "Prozkoumej vesmír!", "Досліджуй космос!", "Изследвай космоса!", "Сансрыг судлаарай!"],
        "Исследуй Вселенную вместе с Папайрусом!": ["Explore the universe with Papyrus!", "Explore l’Univers avec Papyrus !", "Erkunde das Universum mit Papyrus!", "¡Explora el universo con Papyrus!", "Esplora l’universo con Papyrus!", "Odkrywaj Wszechświat z Papyrusem!", "Ontdek het heelal samen met Papyrus!", "Папируспен бірге Ғаламды зертте!", "Prozkoumej vesmír s Papyrusem!", "Досліджуй Всесвіт разом із Папайрусом!", "Изследвай Вселената заедно с Папирус!", "Папирустай хамт Орчлон ертөнцийг судлаарай!"],
        "Исследуй Солнечную систему": ["Explore the Solar System", "Explore le système solaire", "Erkunde das Sonnensystem", "Explora el sistema solar", "Esplora il Sistema Solare", "Odkrywaj Układ Słoneczny", "Verken het zonnestelsel", "Күн жүйесін зертте", "Prozkoumej Sluneční soustavu", "Досліджуй Сонячну систему", "Изследвай Слънчевата система", "Нарны аймгийг судлаарай"],
        "Космические объекты": ["Space objects", "Objets spatiaux", "Himmelsobjekte", "Objetos espaciales", "Oggetti spaziali", "Obiekty kosmiczne", "Ruimteobjecten", "Ғарыш нысандары", "Vesmírné objekty", "Космічні об'єкти", "Космически обекти", "Сансрын биетүүд"],
        "Исследовать": ["Explore", "Explorer", "Erkunden", "Explorar", "Esplora", "Badaj", "Onderzoeken", "Prozkoumat", "Дослідити", "Изследвай", "Судлах", "Зерттеу"],
        "Узнай больше": ["Learn more", "En savoir plus", "Mehr erfahren", "Saber más", "Scopri di più", "Dowiedz się więcej", "Meer informatie", "Көбірек білу", "Zjistit více", "Дізнайся більше", "Научи повече", "Дэлгэрэнгүй үзэх"],
        "Подробнее": ["More details", "Plus de détails", "Mehr Details", "Más detalles", "Maggiori dettagli", "Więcej szczegółów", "Meer details", "Толығырақ", "Více podrobností", "Докладніше", "Повече подробности", "Дэлгэрэнгүй"],
        "Закрыть": ["Close", "Fermer", "Schließen", "Cerrar", "Chiudi", "Zamknij", "Sluiten", "Жабу", "Zavřít", "Закрити", "Затвори", "Хаах"],
        "🔍 Поиск": ["🔍 Search", "🔍 Rechercher", "🔍 Suchen", "🔍 Buscar", "🔍 Cerca", "🔍 Szukaj", "🔍 Zoeken", "🔍 Іздеу", "🔍 Hledat", "🔍 Пошук", "🔍 Търсене", "🔍 Хайх"],
        "Поиск": ["Search", "Rechercher", "Suchen", "Buscar", "Cerca", "Szukaj", "Zoeken", "Іздеу", "Hledat", "Пошук", "Търсене", "Хайх"],
        "🔎 Найти космический объект...": ["🔎 Find a space object...", "🔎 Trouver un objet spatial...", "🔎 Weltraumobjekt finden...", "🔎 Buscar objeto espacial...", "🔎 Trova un oggetto spaziale...", "🔎 Znajdź obiekt kosmiczny...", "🔎 Zoek een ruimteobject...", "🔎 Ғарыш нысанын табу...", "🔎 Najít vesmírný objekt...", "🔎 Знайти космічний об'єкт...", "🔎 Намери космически обект...", "🔎 Сансрын биет хайх..."],
        "Поиск объектов...": ["Search objects...", "Rechercher des objets...", "Objekte suchen...", "Buscar objetos...", "Cerca oggetti...", "Szukaj obiektów...", "Objecten zoeken...", "Нысандарды іздеу...", "Hledat objekty...", "Пошук об'єктів...", "Търсене на обекти...", "Биет хайж байна..."],
        "Очистить поиск": ["Clear search", "Effacer la recherche", "Suche löschen", "Borrar búsqueda", "Cancella ricerca", "Wyczyść wyszukiwanie", "Zoekopdracht wissen", "Іздеуді тазарту", "Vymazat hledání", "Очистити пошук", "Изчисти търсенето", "Хайлтыг арилгах"],
        "Результаты поиска": ["Search results", "Résultats de recherche", "Suchergebnisse", "Resultados de búsqueda", "Risultati della ricerca", "Wyniki wyszukiwania", "Zoekresultaten", "Іздеу нәтижелері", "Výsledky hledání", "Результати пошуку", "Резултати от търсенето", "Хайлтын үр дүн"],
        "Ничего не найдено": ["Nothing found", "Aucun résultat", "Nichts gefunden", "No se encontró nada", "Nessun risultato", "Nic nie znaleziono", "Niets gevonden", "Ештеңе табылмады", "Nic nebylo nalezeno", "Нічого не знайдено", "Няма намерени резултати", "Юу ч олдсонгүй"],

        "Звезда, которая освещает и согревает нашу планетную систему.": [
            "The star that lights and warms our planetary system.",
            "L’étoile qui éclaire et réchauffe notre système planétaire.",
            "Der Stern, der unser Planetensystem erhellt und erwärmt.",
            "La estrella que ilumina y calienta nuestro sistema planetario.",
            "La stella che illumina e riscalda il nostro sistema planetario.",
            "Gwiazda, która oświetla i ogrzewa nasz układ planetarny.",
            "De ster die ons planetenstelsel verlicht en verwarmt.",
            "Ғаламшарлар жүйемізді жарықтандырып, жылытатын жұлдыз.",
            "Hvězda, která osvětluje a zahřívá naši planetární soustavu.",
            "Зоря, що освітлює та зігріває нашу планетну систему.",
            "Звезда, която осветява и затопля нашата планетна система.",
            "Манай гарагийн аймгийг гэрэлтүүлж, дулаацуулдаг од."
        ],
        "Наш родной мир, на котором существует жизнь.": [
            "Our home world, where life exists.",
            "Notre monde, où la vie existe.",
            "Unsere Heimatwelt, auf der Leben existiert.",
            "Nuestro mundo, donde existe la vida.",
            "Il nostro mondo, dove esiste la vita.",
            "Nasz domowy świat, na którym istnieje życie.",
            "Onze thuiswereld, waar leven bestaat.",
            "Тіршілік бар туған әлеміміз.",
            "Náš domovský svět, na kterém existuje život.",
            "Наш рідний світ, де існує життя.",
            "Нашият роден свят, на който има живот.",
            "Амьдрал оршдог бидний төрөлх ертөнц."
        ],
        "Красная планета с вулканами, каньонами и ледяными запасами.": [
            "The Red Planet, with volcanoes, canyons and ice deposits.",
            "La planète rouge, avec ses volcans, ses canyons et ses réserves de glace.",
            "Der Rote Planet mit Vulkanen, Canyons und Eisvorkommen.",
            "El planeta rojo, con volcanes, cañones y depósitos de hielo.",
            "Il Pianeta Rosso, con vulcani, canyon e depositi di ghiaccio.",
            "Czerwona planeta z wulkanami, kanionami i pokładami lodu.",
            "De rode planeet met vulkanen, ravijnen en ijsvoorraden.",
            "Жанартаулары, каньондары және мұз қоры бар Қызыл ғаламшар.",
            "Rudá planeta se sopkami, kaňony a zásobami ledu.",
            "Червона планета з вулканами, каньйонами та покладами льоду.",
            "Червена планета с вулкани, каньони и ледени запаси.",
            "Галт уул, хавцал, мөсөн нөөцтэй улаан гараг."
        ],
        "Карликовая планета в поясе Койпера за орбитой Нептуна.": [
            "A dwarf planet in the Kuiper Belt beyond Neptune’s orbit.",
            "Une planète naine dans la ceinture de Kuiper, au-delà de l’orbite de Neptune.",
            "Ein Zwergplanet im Kuipergürtel jenseits der Neptunbahn.",
            "Un planeta enano del cinturón de Kuiper, más allá de la órbita de Neptuno.",
            "Un pianeta nano nella fascia di Kuiper, oltre l’orbita di Nettuno.",
            "Planeta karłowata w Pasie Kuipera za orbitą Neptuna.",
            "Een dwergplaneet in de Kuipergordel voorbij de baan van Neptunus.",
            "Нептун орбитасынан тыс Койпер белдеуінде орналасқан ергежейлі ғаламшар.",
            "Trpasličí planeta v Kuiperově pásu za oběžnou dráhou Neptunu.",
            "Карликова планета в поясі Койпера за орбітою Нептуна.",
            "Планета джудже в пояса на Кайпер отвъд орбитата на Нептун.",
            "Далай вангийн тойргоос цааших Койперийн бүсэд орших одой гараг."
        ],
        "Самая близкая к Солнцу планета.": [
            "The planet closest to the Sun.",
            "La planète la plus proche du Soleil.",
            "Der Planet, der der Sonne am nächsten ist.",
            "El planeta más cercano al Sol.",
            "Il pianeta più vicino al Sole.",
            "Planeta najbliższa Słońcu.",
            "De planeet die het dichtst bij de zon staat.",
            "Күнге ең жақын ғаламшар.",
            "Planeta nejbližší Slunci.",
            "Найближча до Сонця планета.",
            "Най-близката до Слънцето планета.",
            "Наранд хамгийн ойр гараг."
        ],
        "Очень горячая планета с плотной атмосферой.": [
            "A very hot planet with a dense atmosphere.",
            "Une planète très chaude à l’atmosphère dense.",
            "Ein sehr heißer Planet mit dichter Atmosphäre.",
            "Un planeta muy caliente con una atmósfera densa.",
            "Un pianeta molto caldo con un’atmosfera densa.",
            "Bardzo gorąca planeta z gęstą atmosferą.",
            "Een zeer hete planeet met een dichte atmosfeer.",
            "Атмосферасы тығыз, өте ыстық ғаламшар.",
            "Velmi horká planeta s hustou atmosférou.",
            "Дуже гаряча планета з щільною атмосферою.",
            "Много гореща планета с плътна атмосфера.",
            "Өтгөн агаар мандалтай, маш халуун гараг."
        ],
        "Ледяной гигант, вращающийся почти на боку.": [
            "An ice giant that rotates almost on its side.",
            "Une géante glacée qui tourne presque sur le côté.",
            "Ein Eisriese, der sich fast auf der Seite dreht.",
            "Un gigante helado que gira casi de lado.",
            "Un gigante ghiacciato che ruota quasi su un fianco.",
            "Lodowy olbrzym obracający się niemal na boku.",
            "Een ijsreus die bijna op zijn kant draait.",
            "Бүйірімен айналатындай болып айналатын мұз алыбы.",
            "Ledový obr, který se otáčí téměř na boku.",
            "Крижаний гігант, що обертається майже на боці.",
            "Леден гигант, който се върти почти на една страна.",
            "Бараг хажуугаараа эргэдэг мөсөн аварга гараг."
        ],
        "Естественный спутник Земли, покрытый кратерами.": [
            "Earth’s natural satellite, covered with craters.",
            "Le satellite naturel de la Terre, couvert de cratères.",
            "Der natürliche Satellit der Erde, bedeckt mit Kratern.",
            "El satélite natural de la Tierra, cubierto de cráteres.",
            "Il satellite naturale della Terra, ricoperto di crateri.",
            "Naturalny satelita Ziemi pokryty kraterami.",
            "De natuurlijke satelliet van de aarde, bedekt met kraters.",
            "Кратерлермен көмкерілген Жердің табиғи серігі.",
            "Přirozená družice Země pokrytá krátery.",
            "Природний супутник Землі, укритий кратерами.",
            "Естествен спътник на Земята, покрит с кратери.",
            "Тогоогоор бүрхэгдсэн Дэлхийн байгалийн дагуул."
        ],
        "Самая большая планета Солнечной системы.": [
            "The largest planet in the Solar System.",
            "La plus grande planète du Système solaire.",
            "Der größte Planet des Sonnensystems.",
            "El planeta más grande del sistema solar.",
            "Il pianeta più grande del Sistema solare.",
            "Największa planeta Układu Słonecznego.",
            "De grootste planeet van het zonnestelsel.",
            "Күн жүйесіндегі ең үлкен ғаламшар.",
            "Největší planeta Sluneční soustavy.",
            "Найбільша планета Сонячної системи.",
            "Най-голямата планета в Слънчевата система.",
            "Нарны аймгийн хамгийн том гараг."
        ],
        "Газовый гигант со знаменитой системой колец.": [
            "A gas giant with a famous ring system.",
            "Une géante gazeuse dotée d’un célèbre système d’anneaux.",
            "Ein Gasriese mit einem berühmten Ringsystem.",
            "Un gigante gaseoso con un famoso sistema de anillos.",
            "Un gigante gassoso con un famoso sistema di anelli.",
            "Gazowy olbrzym ze słynnym systemem pierścieni.",
            "Een gasreus met een beroemd ringenstelsel.",
            "Әйгілі сақиналар жүйесі бар газ алыбы.",
            "Plynný obr se známou soustavou prstenců.",
            "Газовий гігант зі знаменитою системою кілець.",
            "Газов гигант с прочутата си система от пръстени.",
            "Алдарт цагаргийн системтэй хийн аварга гараг."
        ],
        "Далёкий ледяной гигант на окраине Солнечной системы.": [
            "A distant ice giant at the edge of the Solar System.",
            "Une lointaine géante glacée aux confins du Système solaire.",
            "Ein ferner Eisriese am Rand des Sonnensystems.",
            "Un gigante helado lejano en los confines del sistema solar.",
            "Un gigante ghiacciato lontano, ai confini del Sistema solare.",
            "Daleki lodowy olbrzym na obrzeżach Układu Słonecznego.",
            "Een verre ijsreus aan de rand van het zonnestelsel.",
            "Күн жүйесінің шетінде орналасқан алыстағы мұз алыбы.",
            "Vzdálený ledový obr na okraji Sluneční soustavy.",
            "Далекий крижаний гігант на околиці Сонячної системи.",
            "Далечен леден гигант в покрайнините на Слънчевата система.",
            "Нарны аймгийн захад орших алслагдсан мөсөн аварга гараг."
        ],

        "🎯 Задание исследователя": ["🎯 Explorer Mission", "🎯 Mission d’exploration", "🎯 Forscheraufgabe", "🎯 Misión del explorador", "🎯 Missione dell’esploratore", "🎯 Zadanie odkrywcy", "🎯 Onderzoeksmissie", "🎯 Зерттеуші тапсырмасы", "🎯 Úkol průzkumníka", "🎯 Завдання дослідника", "🎯 Задача на изследователя", "🎯 Судлаачийн даалгавар"],
        "Открой информацию о трёх разных космических объектах!": [
            "Discover information about three different space objects!",
            "Découvre des informations sur trois objets spatiaux différents !",
            "Entdecke Informationen über drei verschiedene Weltraumobjekte!",
            "¡Descubre información sobre tres objetos espaciales diferentes!",
            "Scopri informazioni su tre diversi oggetti spaziali!",
            "Poznaj informacje o trzech różnych obiektach kosmicznych!",
            "Ontdek informatie over drie verschillende ruimteobjecten!",
            "Үш түрлі ғарыш нысаны туралы ақпаратты аш!",
            "Objev informace o třech různých vesmírných objektech!",
            "Відкрий інформацію про три різні космічні об'єкти!",
            "Открий информация за три различни космически обекта!",
            "Гурван өөр сансрын биетийн мэдээллийг нээгээрэй!"
        ],
        "🏆 Достижение открыто: «Первый исследователь»!": [
            "🏆 Achievement unlocked: “First Explorer”!",
            "🏆 Succès débloqué : « Premier explorateur » !",
            "🏆 Errungenschaft freigeschaltet: „Erster Entdecker“!",
            "🏆 ¡Logro desbloqueado: «Primer explorador»!",
            "🏆 Obiettivo sbloccato: «Primo esploratore»!",
            "🏆 Osiągnięcie odblokowane: „Pierwszy odkrywca”!",
            "🏆 Prestatie ontgrendeld: ‘Eerste ontdekkingsreiziger’!",
            "🏆 Жетістік ашылды: «Алғашқы зерттеуші»!",
            "🏆 Úspěch odemčen: „První průzkumník“!",
            "🏆 Досягнення відкрито: «Перший дослідник»!",
            "🏆 Отключено постижение: „Първи изследовател“!",
            "🏆 Амжилт нээгдлээ: «Анхны судлаач»!"
        ],
        "🏆 Космические достижения": ["🏆 Space achievements", "🏆 Succès spatiaux", "🏆 Weltraum-Erfolge", "🏆 Logros espaciales", "🏆 Obiettivi spaziali", "🏆 Osiągnięcia kosmiczne", "🏆 Ruimteprestaties", "🏆 Ғарыш жетістіктері", "🏆 Vesmírné úspěchy", "🏆 Космічні досягнення", "🏆 Космически постижения", "🏆 Сансрын амжилтууд"],
        "Первый исследователь": ["First Explorer", "Premier explorateur", "Erster Entdecker", "Primer explorador", "Primo esploratore", "Pierwszy odkrywca", "Eerste ontdekkingsreiziger", "Алғашқы зерттеуші", "První průzkumník", "Перший дослідник", "Първи изследовател", "Анхны судлаач"],
        "Исследователь планет": ["Planet Explorer", "Explorateur de planètes", "Planetenforscher", "Explorador de planetas", "Esploratore di pianeti", "Odkrywca planet", "Planeetverkenner", "Ғаламшар зерттеушісі", "Průzkumník planet", "Дослідник планет", "Изследовател на планети", "Гараг судлаач"],
        "Знаток гигантов": ["Giant Expert", "Expert des géantes", "Riesenexperte", "Experto en gigantes", "Esperto dei giganti", "Ekspert olbrzymów", "Reuzenexpert", "Алыптар білгірі", "Expert na obry", "Знавець планет-гігантів", "Познавач на гигантите", "Аварга гарагуудын мэдлэгтэн"],
        "Путешественник": ["Space Traveler", "Voyageur spatial", "Weltraumreisender", "Viajero espacial", "Viaggiatore espacial", "Podróżnik kosmiczny", "Ruimtereiziger", "Ғарыш саяхатшысы", "Vesmírný cestovatel", "Космічний мандрівник", "Космически пътешественик", "Сансрын аялагч"],
        "Солнечный знаток": ["Solar Expert", "Expert solaire", "Sonnenexperte", "Experto solar", "Esperto solare", "Ekspert Układu Słonecznego", "Zonexpert", "Күн жүйесінің білгірі", "Expert na Slunce", "Знавець Сонячної системи", "Познавач на Слънчевата система", "Нарны аймгийн мэдлэгтэн"],
        "Охотник за ледяными мирами": ["Ice World Hunter", "Chasseur de mondes glacés", "Jäger eisiger Welten", "Cazador de mundos helados", "Cacciatore di mondi ghiacciati", "Łowca lodowych światów", "Jager van ijswerelden", "Мұзды әлемдердің аңшысы", "Lovec ledových světů", "Мисливець за крижаними світами", "Ловец на ледени светове", "Мөсөн ертөнцийн ангууч"],
        "Хранитель спутников": ["Moon Keeper", "Gardien des lunes", "Mondhüter", "Guardián de las lunas", "Custode delle lune", "Strażnik księżyców", "Maanbewaker", "Серіктер сақшысы", "Strážce měsíců", "Охоронець супутників", "Пазител на спътниците", "Дагуулын хамгаалагч"],
        "Великий исследователь": ["Grand Explorer", "Grand explorateur", "Großer Entdecker", "Gran explorador", "Grande esploratore", "Wielki odkrywca", "Grote ontdekkingsreiziger", "Ұлы зерттеуші", "Velký průzkumník", "Великий дослідник", "Велик изследовател", "Агуу судлаач"],
        "Гений космоса": ["Space Genius", "Génie de l’espace", "Weltraumgenie", "Genio del espacio", "Genio dello spazio", "Kosmiczny geniusz", "Ruimtegenie", "Ғарыш данышпаны", "Vesmírný génius", "Геній космосу", "Космически гений", "Сансрын суутан"],
        "Покоритель космоса": ["Conqueror of Space", "Conquérant de l’espace", "Bezwinger des Weltraums", "Conquistador del espacio", "Conquistatore dello spazio", "Zdobywca kosmosu", "Overwinnaar van de ruimte", "Ғарыш бағындырушысы", "Dobyvatel vesmíru", "Підкорювач космосу", "Покорител на космоса", "Сансрыг эзлэгч"],
        "Изучи любые три объекта.": ["Explore any three objects.", "Explore trois objets au choix.", "Erkunde beliebige drei Objekte.", "Explora tres objetos cualesquiera.", "Esplora tre oggetti a scelta.", "Zbadaj dowolne trzy obiekty.", "Verken drie willekeurige objecten.", "Кез келген үш нысанды зертте.", "Prozkoumej libovolné tři objekty.", "Досліди будь-які три об'єкти.", "Изследвай три обекта по избор.", "Дурын гурван биетийг судлаарай."],
        "Изучи Солнце, Землю, Марс и Юпитер.": ["Explore the Sun, Earth, Mars and Jupiter.", "Explore le Soleil, la Terre, Mars et Jupiter.", "Erkunde die Sonne, die Erde, den Mars und den Jupiter.", "Explora el Sol, la Tierra, Marte y Júpiter.", "Esplora il Sole, la Terra, Marte e Giove.", "Zbadaj Słońce, Ziemię, Marsa i Jowisza.", "Verken de zon, de aarde, Mars en Jupiter.", "Күнді, Жерді, Марсты және Юпитерді зертте.", "Prozkoumej Slunce, Zemi, Mars a Jupiter.", "Досліди Сонце, Землю, Марс і Юпітер.", "Изследвай Слънцето, Земята, Марс и Юпитер.", "Нар, Дэлхий, Ангараг, Бархасбадийг судлаарай."],
        "Изучи Юпитер, Сатурн и Нептун.": ["Explore Jupiter, Saturn and Neptune.", "Explore Jupiter, Saturne et Neptune.", "Erkunde Jupiter, Saturn und Neptun.", "Explora Júpiter, Saturno y Neptuno.", "Esplora Giove, Saturno e Nettuno.", "Zbadaj Jowisza, Saturna i Neptuna.", "Verken Jupiter, Saturnus en Neptunus.", "Юпитерді, Сатурнды және Нептунды зертте.", "Prozkoumej Jupiter, Saturn a Neptun.", "Досліди Юпітер, Сатурн і Нептун.", "Изследвай Юпитер, Сатурн и Нептун.", "Бархасбадь, Санчир, Далай ванг судлаарай."],
        "Исследуй семь объектов.": ["Explore seven objects.", "Explore sept objets.", "Erkunde sieben Objekte.", "Explora siete objetos.", "Esplora sette oggetti.", "Zbadaj siedem obiektów.", "Verken zeven objecten.", "Жеті нысанды зертте.", "Prozkoumej sedm objektů.", "Досліди сім об'єктів.", "Изследвай седем обекта.", "Долоон биетийг судлаарай."],
        "Изучи Солнце и все восемь планет.": ["Explore the Sun and all eight planets.", "Explore le Soleil et les huit planètes.", "Erkunde die Sonne und alle acht Planeten.", "Explora el Sol y los ocho planetas.", "Esplora il Sole e tutti gli otto pianeti.", "Zbadaj Słońce i wszystkie osiem planet.", "Verken de zon en alle acht planeten.", "Күнді және сегіз ғаламшардың бәрін зертте.", "Prozkoumej Slunce a všech osm planet.", "Досліди Сонце й усі вісім планет.", "Изследвай Слънцето и всичките осем планети.", "Нар болон найман гарагийг бүгдийг судлаарай."],
        "Изучи Плутон и Нептун.": ["Explore Pluto and Neptune.", "Explore Pluton et Neptune.", "Erkunde Pluto und Neptun.", "Explora Plutón y Neptuno.", "Esplora Plutone e Nettuno.", "Zbadaj Plutona i Neptuna.", "Verken Pluto en Neptunus.", "Плутон мен Нептунды зертте.", "Prozkoumej Pluto a Neptun.", "Досліди Плутон і Нептун.", "Изследвай Плутон и Нептун.", "Дэлхий ван болон Далай ванг судлаарай."],
        "Изучи Луну.": ["Explore the Moon.", "Explore la Lune.", "Erkunde den Mond.", "Explora la Luna.", "Esplora la Luna.", "Zbadaj Księżyc.", "Verken de maan.", "Айды зертте.", "Prozkoumej Měsíc.", "Досліди Місяць.", "Изследвай Луната.", "Сарыг судлаарай."],
        "Изучи все объекты, представленные в атласе.": ["Explore every object in the atlas.", "Explore tous les objets de l’atlas.", "Erkunde alle Objekte im Atlas.", "Explora todos los objetos del atlas.", "Esplora tutti gli oggetti dell’atlante.", "Zbadaj wszystkie obiekty w atlasie.", "Verken alle objecten in de atlas.", "Атластағы барлық нысанды зертте.", "Prozkoumej všechny objekty v atlasu.", "Досліди всі об'єкти, представлені в атласі.", "Изследвай всички обекти в атласа.", "Атласт багтсан бүх биетийг судлаарай."],
        "Ответь правильно на все 10 вопросов викторины.": ["Answer all 10 quiz questions correctly.", "Réponds correctement aux 10 questions du quiz.", "Beantworte alle 10 Quizfragen richtig.", "Responde correctamente a las 10 preguntas del cuestionario.", "Rispondi correttamente a tutte le 10 domande del quiz.", "Odpowiedz poprawnie na wszystkie 10 pytań quizu.", "Beantwoord alle 10 quizvragen goed.", "Викторинаның 10 сұрағына да дұрыс жауап бер.", "Správně odpověz na všech 10 otázek kvízu.", "Правильно відповідай на всі 10 запитань вікторини.", "Отговори правилно на всичките 10 въпроса от викторината.", "Асуулт-хариултын бүх 10 асуултад зөв хариулаарай."],
        "Победи космического босса.": ["Defeat the space boss.", "Bats le boss spatial.", "Besiege den Weltraum-Boss.", "Derrota al jefe espacial.", "Sconfiggi il boss spaziale.", "Pokonaj kosmicznego bossa.", "Versla de ruimtebaas.", "Ғарыш бастығын жең.", "Poraz vesmírného bosse.", "Переможи космічного боса.", "Победи космическия бос.", "Сансрын боссыг ялаарай."],
        " — открыто!": [" — unlocked!", " — débloqué !", " — freigeschaltet!", " — ¡desbloqueado!", " — sbloccato!", " — odblokowane!", " — ontgrendeld!", " — ашылды!", " — odemčeno!", " — відкрито!", " — отключено!", " — нээгдсэн!"],
        " — закрыто": [" — locked", " — verrouillé", " — gesperrt", " — bloqueado", " — bloccato", " — zablokowane", " — vergrendeld", " — жабық", " — zamčeno", " — закрито", " — заключено", " — түгжээтэй"],

        "🔊 Звук включён": ["🔊 Sound on", "🔊 Son activé", "🔊 Ton an", "🔊 Sonido activado", "🔊 Audio attivo", "🔊 Dźwięk włączony", "🔊 Geluid aan", "🔊 Дыбыс қосулы", "🔊 Zvuk zapnutý", "🔊 Звук увімкнено", "🔊 Звукът е включен", "🔊 Дуу асаалттай"],
        "🔇 Звук выключен": ["🔇 Sound off", "🔇 Son désactivé", "🔇 Ton aus", "🔇 Sonido desactivado", "🔇 Audio disattivato", "🔇 Dźwięk wyłączony", "🔇 Geluid uit", "🔇 Дыбыс өшірулі", "🔊 Zvuk vypnutý", "🔇 Звук вимкнено", "🔇 Звукът е изключен", "🔇 Дуу унтраалттай"],
        "🧪 Проверить звуки": ["🧪 Test sounds", "🧪 Tester les sons", "🧪 Töne testen", "🧪 Probar sonidos", "🧪 Prova i suoni", "🧪 Testuj dźwięki", "🧪 Geluiden testen", "🧪 Дыбыстарды тексеру", "🧪 Otestovat zvuky", "🧪 Перевірити звуки", "🧪 Провери звуците", "🧪 Дууг шалгах"],

        "Температура": ["Temperature", "Température", "Temperatur", "Temperatura", "Temperatura", "Temperatura", "Temperatuur", "Температура", "Teplota", "Температура", "Температура", "Температур"],
        "Средняя температура": ["Average temperature", "Température moyenne", "Durchschnittstemperatur", "Temperatura media", "Temperatura media", "Średnia temperatura", "Gemiddelde temperatuur", "Орташа температура", "Průměrná teplota", "Середня температура", "Средна температура", "Дундаж температур"],
        "Диаметр": ["Diameter", "Diamètre", "Durchmesser", "Diámetro", "Diametro", "Średnica", "Diameter", "Диаметр", "Průměr", "Діаметр", "Диаметър", "Диаметр"],
        "Масса": ["Mass", "Masse", "Masse", "Masa", "Massa", "Masa", "Massa", "Масса", "Hmotnost", "Маса", "Маса", "Масс"],
        "Расстояние от Солнца": ["Distance from the Sun", "Distance au Soleil", "Entfernung zur Sonne", "Distancia del Sol", "Distanza dal Sole", "Odległość od Słońca", "Afstand tot de zon", "Күннен қашықтығы", "Vzdálenost od Slunce", "Відстань від Сонця", "Разстояние от Слънцето", "Нарнаас зай"],
        "Среднее расстояние от Солнца": ["Average distance from the Sun", "Distance moyenne au Soleil", "Mittlere Entfernung zur Sonne", "Distancia media del Sol", "Distanza media dal Sole", "Średnia odległość od Słońca", "Gemiddelde afstand tot de zon", "Күннен орташа қашықтығы", "Průměrná vzdálenost od Slunce", "Середня відстань від Сонця", "Средно разстояние от Слънцето", "Нарнаас дундаж зай"],
        "Длина суток": ["Length of day", "Durée du jour", "Tageslänge", "Duración del día", "Durata del giorno", "Długość doby", "Lengte van een dag", "Тәуліктің ұзақтығы", "Délka dne", "Тривалість доби", "Продължителност на денонощието", "Хоногийн үргэлжлэх хугацаа"],
        "Продолжительность дня": ["Length of day", "Durée du jour", "Tagesdauer", "Duración del día", "Durata del giorno", "Długość dnia", "Daglengte", "Күн ұзақтығы", "Délka dne", "Тривалість дня", "Продължителност на деня", "Өдрийн үргэлжлэх хугацаа"],
        "Продолжительность года": ["Length of year", "Durée de l’année", "Jahresdauer", "Duración del año", "Durata dell’anno", "Długość roku", "Lengte van een jaar", "Жыл ұзақтығы", "Délka roku", "Тривалість року", "Продължителност на годината", "Жилийн үргэлжлэх хугацаа"],
        "Период вращения": ["Rotation period", "Période de rotation", "Rotationsdauer", "Período de rotación", "Periodo di rotazione", "Okres obrotu", "Rotatieperiode", "Айналу кезеңі", "Doba rotace", "Період обертання", "Период на въртене", "Эргэлтийн хугацаа"],
        "Период обращения": ["Orbital period", "Période orbitale", "Umlaufzeit", "Período orbital", "Periodo orbitale", "Okres orbitalny", "Omlooptijd", "Орбиталық кезең", "Oběžná doba", "Орбітальний період", "Орбитален период", "Орбитын хугацаа"],
        "Спутники": ["Moons", "Satellites naturels", "Monde", "Lunas", "Lune", "Księżyce", "Manen", "Серіктер", "Měsíce", "Супутники", "Спътници", "Дагуулууд"],
        "Количество спутников": ["Number of moons", "Nombre de satellites", "Anzahl der Monde", "Número de lunas", "Numero di lune", "Liczba księżyców", "Aantal manen", "Серіктер саны", "Počet měsíců", "Кількість супутників", "Брой спътници", "Дагуулын тоо"],
        "Кольца": ["Rings", "Anneaux", "Ringe", "Anillos", "Anelli", "Pierścienie", "Ringen", "Сақиналар", "Prstence", "Кільця", "Пръстени", "Цагариг"],
        "Атмосфера": ["Atmosphere", "Atmosphère", "Atmosphäre", "Atmósfera", "Atmosfera", "Atmosfera", "Atmosfeer", "Атмосфера", "Atmosféra", "Атмосфера", "Атмосфера", "Агаар мандал"],
        "Интересный факт": ["Fun fact", "Fait intéressant", "Interessante Tatsache", "Dato curioso", "Curiosità", "Ciekawostka", "Weetje", "Қызықты дерек", "Zajímavost", "Цікавий факт", "Интересен факт", "Сонирхолтой баримт"],
        "Описание": ["Description", "Description", "Beschreibung", "Descripción", "Descrizione", "Opis", "Beschrijving", "Сипаттама", "Popis", "Опис", "Описание", "Тайлбар"],
        "Характеристики": ["Characteristics", "Caractéristiques", "Eigenschaften", "Características", "Caratteristiche", "Charakterystyka", "Kenmerken", "Сипаттамалар", "Vlastnosti", "Характеристики", "Характеристики", "Үзүүлэлтүүд"],
        "Тип объекта": ["Object type", "Type d’objet", "Objekttyp", "Tipo de objeto", "Tipo di oggetto", "Typ obiektu", "Objecttype", "Нысан түрі", "Typ objektu", "Тип об'єкта", "Тип на обекта", "Биетийн төрөл"],
        "Планета": ["Planet", "Planète", "Planet", "Planeta", "Pianeta", "Planeta", "Planeet", "Ғаламшар", "Planeta", "Планета", "Планета", "Гараг"],
        "Карликовая планета": ["Dwarf planet", "Planète naine", "Zwergplanet", "Planeta enana", "Pianeta nana", "Planeta karłowata", "Dwergplaneet", "Ергежейлі ғаламшар", "Trpasličí planeta", "Карликова планета", "Планета джудже", "Одой гараг"],
        "Звезда": ["Star", "Étoile", "Stern", "Estrella", "Stella", "Gwiazda", "Ster", "Жұлдыз", "Hvězda", "Зоря", "Звезда", "Од"],
        "Естественный спутник": ["Natural satellite", "Satellite naturel", "Natürlicher Satellit", "Satélite natural", "Satellite naturale", "Naturalny satelita", "Natuurlijke satelliet", "Табиғи серік", "Přirozená družice", "Природний супутник", "Естествен спътник", "Байгалийн дагуул"],
        "Каменная планета": ["Terrestrial planet", "Planète tellurique", "Gesteinsplanet", "Planeta rocosa", "Pianeta rocciosa", "Planeta skalista", "Rotsachtige planeet", "Тасты ғаламшар", "Kamenná planeta", "Кам'яниста планета", "Скалиста планета", "Чулуурхаг гараг"],
        "Газовый гигант": ["Gas giant", "Géante gazeuse", "Gasriese", "Gigante gaseoso", "Gigante gassoso", "Gazowy olbrzym", "Gasreus", "Газ алыбы", "Plynný obr", "Газовий гігант", "Газов гигант", "Хийн аварга гараг"],
        "Ледяной гигант": ["Ice giant", "Géante glacée", "Eisriese", "Gigante helado", "Gigante ghiacciato", "Lodowy olbrzym", "IJsreus", "Мұз алыбы", "Ledový obr", "Крижаний гігант", "Леден гигант", "Мөсөн аварга гараг"],
        "Солнечная система": ["Solar System", "Système solaire", "Sonnensystem", "Sistema solar", "Sistema solare", "Układ Słoneczny", "Zonnestelsel", "Күн жүйесі", "Sluneční soustava", "Сонячна система", "Слънчева система", "Нарны аймаг"],
        "Пояс астероидов": ["Asteroid belt", "Ceinture d’astéroïdes", "Asteroidengürtel", "Cinturón de asteroides", "Fascia degli asteroidi", "Pas planetoid", "Asteroïdengordel", "Астероидтар белдеуі", "Pás asteroidů", "Пояс астероїдів", "Астероиден пояс", "Астероидын бүс"],
        "Пояс Койпера": ["Kuiper Belt", "Ceinture de Kuiper", "Kuipergürtel", "Cinturón de Kuiper", "Fascia di Kuiper", "Pas Kuipera", "Kuipergordel", "Койпер белдеуі", "Kuiperův pás", "Пояс Койпера", "Пояс на Кайпер", "Койперийн бүс"],
        "Лаборатория": ["Laboratory", "Laboratoire", "Labor", "Laboratorio", "Laboratorio", "Laboratorium", "Laboratorium", "Зертхана", "Laboratoř", "Лабораторія", "Лаборатория", "Лаборатори"],
        "Космическая лаборатория": ["Space Laboratory", "Laboratoire spatial", "Weltraumlabor", "Laboratorio espacial", "Laboratorio spaziale", "Laboratorium kosmiczne", "Ruimtelaboratorium", "Ғарыш зертханасы", "Vesmírná laboratoř", "Космічна лабораторія", "Космическа лаборатория", "Сансрын лаборатори"],

        "Викторина": ["Quiz", "Quiz", "Quiz", "Cuestionario", "Quiz", "Quiz", "Quiz", "Викторина", "Kvíz", "Вікторина", "Викторина", "Асуулт-хариулт"],
        "🎮 Космическая викторина": ["🎮 Space Quiz", "🎮 Quiz spatial", "🎮 Weltraumquiz", "🎮 Cuestionario espacial", "🎮 Quiz spaziale", "🎮 Kosmiczny quiz", "🎮 Ruimtequiz", "🎮 Ғарыш викторинасы", "🎮 Vesmírný kvíz", "🎮 Космічна вікторина", "🎮 Космическа викторина", "🎮 Сансрын асуулт-хариулт"],
        "Космическая викторина": ["Space Quiz", "Quiz spatial", "Weltraumquiz", "Cuestionario espacial", "Quiz spaziale", "Kosmiczny quiz", "Ruimtequiz", "Ғарыш викторинасы", "Vesmírný kvíz", "Космічна вікторина", "Космическа викторина", "Сансрын асуулт-хариулт"],
        "Проверь, насколько хорошо ты знаешь Солнечную систему!": [
            "Test how well you know the Solar System!",
            "Teste tes connaissances sur le Système solaire !",
            "Teste dein Wissen über das Sonnensystem!",
            "¡Pon a prueba tus conocimientos del sistema solar!",
            "Metti alla prova la tua conoscenza del Sistema solare!",
            "Sprawdź, jak dobrze znasz Układ Słoneczny!",
            "Test hoe goed je het zonnestelsel kent!",
            "Күн жүйесі туралы біліміңді тексер!",
            "Ověř si, jak dobře znáš Sluneční soustavu!",
            "Перевір, наскільки добре ти знаєш Сонячну систему!",
            "Провери колко добре познаваш Слънчевата система!",
            "Нарны аймгийг хэр сайн мэдэхээ шалгаарай!"
        ],
        "Готов к космическому испытанию?": ["Ready for a space challenge?", "Prêt pour un défi spatial ?", "Bereit für eine Weltraum-Herausforderung?", "¿Listo para un desafío espacial?", "Pronto per una sfida spaziale?", "Gotowy na kosmiczne wyzwanie?", "Klaar voor een ruimte-uitdaging?", "Ғарыш сынағына дайынсың ба?", "Jsi připraven na vesmírnou výzvu?", "Готовий до космічного випробування?", "Готов ли си за космическо предизвикателство?", "Сансрын сорилд бэлэн үү?"],
        "Начать викторину": ["Start quiz", "Commencer le quiz", "Quiz starten", "Iniciar cuestionario", "Inizia il quiz", "Rozpocznij quiz", "Quiz starten", "Викторинаны бастау", "Spustit kvíz", "Почати вікторину", "Започни викторината", "Асуулт-хариултыг эхлүүлэх"],
        "🚀 Начать викторину": ["🚀 Start Quiz", "🚀 Commencer le quiz", "🚀 Quiz starten", "🚀 Iniciar cuestionario", "🚀 Inizia il quiz", "🚀 Rozpocznij quiz", "🚀 Quiz starten", "🚀 Викторинаны бастау", "🚀 Spustit kvíz", "🚀 Почати вікторину", "🚀 Започни викторината", "🚀 Эхлүүлэх"],
        "Начать": ["Start", "Commencer", "Starten", "Empezar", "Inizia", "Rozpocznij", "Starten", "Бастау", "Začít", "Почати", "Започни", "Эхлүүлэх"],
        "Начать игру": ["Start game", "Commencer le jeu", "Spiel starten", "Iniciar juego", "Inizia il gioco", "Rozpocznij grę", "Start het spel", "Ойынды бастау", "Spustit hru", "Почати гру", "Започни играта", "Тоглоом эхлүүлэх"],
        "Играть": ["Play", "Jouer", "Spielen", "Jugar", "Gioca", "Graj", "Spelen", "Ойнау", "Hrát", "Грати", "Играй", "Тоглох"],
        "Пауза": ["Pause", "Pause", "Pause", "Pausa", "Pausa", "Pauza", "Pauze", "Үзіліс", "Pauza", "Пауза", "Пауза", "Түр зогсоох"],
        "Продолжить": ["Continue", "Continuer", "Weiter", "Continuar", "Continua", "Kontynuuj", "Doorgaan", "Жалғастыру", "Pokračovat", "Продовжити", "Продължи", "Үргэлжлүүлэх"],
        "Перезапустить": ["Restart", "Redémarrer", "Neu starten", "Reiniciar", "Riavvia", "Uruchom ponownie", "Opnieuw starten", "Қайта бастау", "Restartovat", "Перезапустити", "Рестартирай", "Дахин эхлүүлэх"],
        "Заново": ["Again", "À nouveau", "Noch einmal", "De nuevo", "Di nuovo", "Ponownie", "Opnieuw", "Қайтадан", "Znovu", "Заново", "Отначало", "Дахин"],
        "Попробовать снова": ["Try again", "Réessayer", "Erneut versuchen", "Intentarlo de nuevo", "Riprova", "Spróbuj ponownie", "Opnieuw proberen", "Қайталап көру", "Zkusit znovu", "Спробувати ще раз", "Опитай отново", "Дахин оролдох"],
        "🔄 Играть снова": ["🔄 Play again", "🔄 Rejouer", "🔄 Noch einmal spielen", "🔄 Jugar de nuevo", "🔄 Gioca di nuovo", "🔄 Zagraj ponownie", "🔄 Opnieuw spelen", "🔄 Қайта ойнау", "🔄 Hrát znovu", "🔄 Грати знову", "🔄 Играй отново", "🔄 Дахин тоглох"],
        "Следующий вопрос": ["Next question", "Question suivante", "Nächste Frage", "Siguiente pregunta", "Domanda successiva", "Następne pytanie", "Volgende vraag", "Келесі сұрақ", "Další otázka", "Наступне запитання", "Следващ въпрос", "Дараагийн асуулт"],
        "Следующий вопрос →": ["Next question →", "Question suivante →", "Nächste Frage →", "Siguiente pregunta →", "Domanda successiva →", "Następne pytanie →", "Volgende vraag →", "Келесі сұрақ →", "Další otázka →", "Наступне запитання →", "Следващ въпрос →", "Дараагийн асуулт →"],
        "Предыдущий вопрос": ["Previous question", "Question précédente", "Vorherige Frage", "Pregunta anterior", "Domanda precedente", "Poprzednie pytanie", "Vorige vraag", "Алдыңғы сұрақ", "Předchozí otázka", "Попереднє запитання", "Предишен въпрос", "Өмнөх асуулт"],
        "Проверить ответ": ["Check answer", "Vérifier la réponse", "Antwort prüfen", "Comprobar respuesta", "Controlla la risposta", "Sprawdź odpowiedź", "Antwoord controleren", "Жауапты тексеру", "Zkontrolovat odpověď", "Перевірити відповідь", "Провери отговора", "Хариултыг шалгах"],
        "Проверить": ["Check", "Vérifier", "Prüfen", "Comprobar", "Controlla", "Sprawdź", "Controleren", "Тексеру", "Zkontrolovat", "Перевірити", "Провери", "Шалгах"],
        "Ответить": ["Answer", "Répondre", "Antworten", "Responder", "Rispondi", "Odpowiedz", "Antwoorden", "Жауап беру", "Odpovědět", "Відповісти", "Отговори", "Хариулах"],
        "Правильно!": ["Correct!", "Correct !", "Richtig!", "¡Correcto!", "Corretto!", "Dobrze!", "Correct!", "Дұрыс!", "Správně!", "Правильно!", "Правилно!", "Зөв!"],
        "Неправильно!": ["Incorrect!", "Incorrect !", "Falsch!", "¡Incorrecto!", "Sbagliato!", "Niepoprawnie!", "Onjuist!", "Қате!", "Nesprávně!", "Неправильно!", "Неправилно!", "Буруу!"],
        "✅ Верно! Отличная работа!": ["✅ Correct! Great job!", "✅ Exact ! Excellent travail !", "✅ Richtig! Gute Arbeit!", "✅ ¡Correcto! ¡Buen trabajo!", "✅ Esatto! Ottimo lavoro!", "✅ Dobrze! Świetna robota!", "✅ Goed! Goed gedaan!", "✅ Дұрыс! Жарайсың!", "✅ Správně! Skvělá práce!", "✅ Правильно! Чудова робота!", "✅ Вярно! Чудесна работа!", "✅ Зөв! Сайн байна!"],
        "Верный ответ": ["Correct answer", "Bonne réponse", "Richtige Antwort", "Respuesta correcta", "Risposta corretta", "Poprawna odpowiedź", "Goed antwoord", "Дұрыс жауап", "Správná odpověď", "Правильна відповідь", "Верен отговор", "Зөв хариулт"],
        "Ваш результат": ["Your result", "Votre résultat", "Dein Ergebnis", "Tu resultado", "Il tuo risultato", "Twój wynik", "Jouw resultaat", "Нәтижеңіз", "Váš výsledek", "Ваш результат", "Твоят резултат", "Таны үр дүн"],
        "Результат": ["Result", "Résultat", "Ergebnis", "Resultado", "Risultato", "Wynik", "Resultaat", "Нәтиже", "Výsledek", "Результат", "Резултат", "Үр дүн"],
        "🏆 Посмотреть результат": ["🏆 View results", "🏆 Voir le résultat", "🏆 Ergebnis anzeigen", "🏆 Ver resultados", "🏆 Mostra il risultato", "🏆 Zobacz wynik", "🏆 Resultaat bekijken", "🏆 Нәтижені көру", "🏆 Zobrazit výsledek", "🏆 Переглянути результат", "🏆 Виж резултата", "🏆 Үр дүнг харах"],
        "Очки": ["Score", "Points", "Punkte", "Puntuación", "Punteggio", "Punkty", "Score", "Ұпай", "Body", "Бали", "Точки", "Оноо"],
        "Баллы": ["Points", "Points", "Punkte", "Puntos", "Punti", "Punkty", "Punten", "Ұпайлар", "Body", "Бали", "Точки", "Оноо"],
        "Вопрос": ["Question", "Question", "Frage", "Pregunta", "Domanda", "Pytanie", "Vraag", "Сұрақ", "Otázka", "Запитання", "Въпрос", "Асуулт"],
        "Вопросов": ["Questions", "Questions", "Fragen", "Preguntas", "Domande", "Pytań", "Vragen", "Сұрақ", "Otázek", "Запитань", "Въпроса", "Асуулт"],

        "🌟 НЕВЕРОЯТНО! Ты ответил правильно на все вопросы!": [
            "🌟 AMAZING! You answered every question correctly!",
            "🌟 INCROYABLE ! Tu as répondu correctement à toutes les questions !",
            "🌟 UNGLAUBLICH! Du hast alle Fragen richtig beantwortet!",
            "🌟 ¡INCREÍBLE! ¡Has respondido bien a todas las preguntas!",
            "🌟 INCREDIBILE! Hai risposto correttamente a tutte le domande!",
            "🌟 NIESAMOWITE! Odpowiedziałeś poprawnie na wszystkie pytania!",
            "🌟 GEWELDIG! Je hebt alle vragen goed beantwoord!",
            "🌟 КЕРЕМЕТ! Барлық сұраққа дұрыс жауап бердің!",
            "🌟 NEUVĚŘITELNÉ! Odpověděl jsi správně na všechny otázky!",
            "🌟 НЕЙМОВІРНО! Ти правильно відповів на всі запитання!",
            "🌟 НЕВЕРОЯТНО! Отговори правилно на всички въпроси!",
            "🌟 ГАЙХАЛТАЙ! Та бүх асуултад зөв хариуллаа!"
        ],
        "🚀 Отличный результат! Ты много знаешь о космосе!": [
            "🚀 Great result! You know a lot about space!",
            "🚀 Excellent résultat ! Tu connais bien l'espace !",
            "🚀 Tolles Ergebnis! Du weißt viel über den Weltraum!",
            "🚀 ¡Gran resultado! ¡Sabes mucho sobre el espacio!",
            "🚀 Ottimo risultato! Sai molto sullo spazio!",
            "🚀 Świetny wynik! Dużo wiesz o kosmosie!",
            "🚀 Geweldig resultaat! Je weet veel over de ruimte!",
            "🚀 Тамаша нәтиже! Сен ғарыш туралы көп білесің!",
            "🚀 Skvělý výsledek! O vesmíru toho víš hodně!",
            "🚀 Чудовий результат! Ти багато знаєш про космос!",
            "🚀 Чудесен резултат! Знаеш много за космоса!",
            "🚀 Гайхалтай үр дүн! Та сансрын талаар ихийг мэддэг юм байна!"
        ],
        "🪐 Хорошее начало! Продолжай исследовать космос!": [
            "🪐 Good start! Keep exploring space!",
            "🪐 Bon début ! Continue à explorer l'espace !",
            "🪐 Guter Anfang! Erforsche weiter den Weltraum!",
            "🪐 ¡Buen comienzo! ¡Sigue explorando el espacio!",
            "🪐 Buon inizio! Continua a esplorare lo spazio!",
            "🪐 Dobry początek! Odkrywaj dalej kosmos!",
            "🪐 Goed begin! Blijf de ruimte verkennen!",
            "🪐 Жақсы бастама! Ғарышты зерттеуді жалғастыр!",
            "🪐 Dobrý začátek! Pokračuj ve zkoumání vesmíru!",
            "🪐 Гарний початок! Продовжуй досліджувати космос!",
            "🪐 Добро начало! Продължавай да изследваш космоса!",
            "🪐 Сайн эхлэл! Сансрыг үргэлжлүүлэн судлаарай!"
        ],
        "🌌 Впереди ещё много открытий. Попробуй снова!": [
            "🌌 Many discoveries lie ahead. Try again!",
            "🌌 Beaucoup de découvertes t'attendent. Réessaie !",
            "🌌 Es gibt noch viel zu entdecken. Versuche es erneut!",
            "🌌 Aún quedan muchos descubrimientos. ¡Inténtalo de nuevo!",
            "🌌 Ti aspettano ancora tante scoperte. Riprova!",
            "🌌 Przed tobą jeszcze wiele odkryć. Spróbuj ponownie!",
            "🌌 Er valt nog veel te ontdekken. Probeer het opnieuw!",
            "🌌 Алда әлі талай жаңалық бар. Қайта көр!",
            "🌌 Ještě tě čeká mnoho objevů. Zkus to znovu!",
            "🌌 Попереду ще багато відкриттів. Спробуй ще раз!",
            "🌌 Предстоят още много открития. Опитай отново!",
            "🌌 Цаашид олон нээлт хүлээж байна. Дахин оролдоорой!"
        ],

        "👾 Космический босс": ["👾 Space Boss", "👾 Boss spatial", "👾 Weltraum-Boss", "👾 Jefe espacial", "👾 Boss spaziale", "👾 Kosmiczny boss", "👾 Ruimtebaas", "👾 Ғарыш бастығы", "👾 Vesmírný boss", "👾 Космічний бос", "👾 Космически бос", "👾 Сансрын босс"],
        "Космический босс": ["Space Boss", "Boss spatial", "Weltraum-Boss", "Jefe espacial", "Boss spaziale", "Kosmiczny boss", "Ruimtebaas", "Ғарыш бастығы", "Vesmírný boss", "Космічний бос", "Космически бос", "Сансрын босс"],
        "Босс": ["Boss", "Boss", "Boss", "Jefe", "Boss", "Boss", "Baas", "Босс", "Boss", "Бос", "Бос", "Босс"],
        "Впереди пять сложнейших вопросов. Сможешь победить?": [
            "Five very challenging questions lie ahead. Can you win?",
            "Cinq questions très difficiles t’attendent. Peux-tu gagner ?",
            "Fünf äußerst schwierige Fragen warten auf dich. Kannst du gewinnen?",
            "Te esperan cinco preguntas muy difíciles. ¿Podrás ganar?",
            "Ti aspettano cinque domande difficilissime. Riuscirai a vincere?",
            "Przed tobą pięć bardzo trudnych pytań. Czy uda ci się wygrać?",
            "Er wachten vijf bijzonder moeilijke vragen op je. Kun je winnen?",
            "Алда бес өте қиын сұрақ бар. Жеңе аласың ба?",
            "Čeká tě pět velmi obtížných otázek. Dokážeš vyhrát?",
            "Попереду п'ять складних запитань. Зможеш перемогти?",
            "Предстоят пет трудни въпроса. Ще победиш ли?",
            "Таван хүнд асуулт хүлээж байна. Ялж чадах уу?"
        ],
        "Пять очень сложных вопросов впереди. Сможешь победить?": [
            "Five very difficult questions lie ahead. Can you win?",
            "Cinq questions très difficiles t'attendent. Peux-tu gagner ?",
            "Fünf sehr schwierige Fragen liegen vor dir. Kannst du gewinnen?",
            "Cinco preguntas muy difíciles por delante. ¿Puedes ganar?",
            "Cinque domande molto difficili davanti a te. Puoi vincere?",
            "Przed tobą pięć bardzo trudnych pytań. Czy wygrasz?",
            "Vijf zeer moeilijke vragen voor de boeg. Kun jij winnen?",
            "Алда өте қиын бес сұрақ бар. Жеңе аласың ба?",
            "Před tebou je pět velmi těžkých otázek. Dokážeš zvítězit?",
            "Попереду п'ять дуже складних запитань. Чи зможеш перемогти?",
            "Предстоят пет много трудни въпроса. Ще успееш ли да победиш?",
            "Таван маш хэцүү асуулт хүлээж байна. Ялж чадах уу?"
        ],
        "Босс ждёт вызова!": ["The boss awaits your challenge!", "Le boss attend ton défi !", "Der Boss wartet auf deine Herausforderung!", "¡El jefe espera tu desafío!", "Il boss attende la tua sfida!", "Boss czeka na twoje wyzwanie!", "De eindbaas wacht op je uitdaging!", "Босс сенің шақыруыңды күтіп тұр!", "Boss čeká na tvou výzvu!", "Бос чекає на виклик!", "Босът чака предизвикателство!", "Босс сорилыг чинь хүлээж байна!"],
        "Готов к битве?": ["Ready for battle?", "Prêt pour le combat ?", "Bereit für den Kampf?", "¿Listo para la batalla?", "Pronto per la battaglia?", "Gotowy do walki?", "Klaar voor de strijd?", "Шайқасқа дайынсың ба?", "Jsi připraven na bitvu?", "Готовий до битви?", "Готов ли си за битка?", "Тулалдахад бэлэн үү?"],
        "💔 Жизни закончились": ["💔 Out of lives", "💔 Plus de vies", "💔 Keine Leben mehr", "💔 Sin vidas", "💔 Vite esaurite", "💔 Koniec żyć", "💔 Levens op", "💔 Өмір таусылды", "💔 Došly životy", "💔 Життя закінчилися", "💔 Животите свършиха", "💔 Амь дууслаа"],
        "⚔️ Начать битву": ["⚔️ Start Battle", "⚔️ Commencer le combat", "⚔️ Kampf starten", "⚔️ Iniciar batalla", "⚔️ Inizia la battaglia", "⚔️ Rozpocznij bitwę", "⚔️ Begin het gevecht", "⚔️ Шайқасты бастау", "⚔️ Zahájit bitvu", "⚔️ Почати битву", "⚔️ Започни битката", "⚔️ Тулаан эхлүүлэх"],
        "✨ Попадание! Ты нанёс боссу урон!": ["✨ Hit! You damaged the boss!", "✨ Touché ! Tu as blessé le boss !", "✨ Treffer! Du hast dem Boss Schaden zugefügt!", "✨ ¡Impacto! ¡Has dañado al jefe!", "✨ Colpito! Hai danneggiato il boss!", "✨ Trafienie! Zadałeś obrażenia bossowi!", "✨ Raak! Je hebt de baas beschadigd!", "✨ Дәл тиді! Сен боссқа зақым келтірдің!", "✨ Zásah! Způsobil jsi bossovi poškození!", "✨ Влучання! Ти завдав босу шкоди!", "✨ Попадение! Нанесе щети на боса!", "✨ Онов! Та босст хохирол учрууллаа!"],
        "🏆 Завершить битву": ["🏆 Finish battle", "🏆 Terminer le combat", "🏆 Kampf beenden", "🏆 Finalizar batalla", "🏆 Termina battaglia", "🏆 Zakończ walkę", "🏆 Gevecht voltooien", "🏆 Шайқасты аяқтау", "🏆 Dokončit bitvu", "🏆 Завершити битву", "🏆 Завърши битката", "🏆 Тулааныг дуусгах"],
        "🔄 Сразиться снова": ["🔄 Fight again", "🔄 Recommencer le combat", "🔄 Erneut kämpfen", "🔄 Luchar de nuevo", "🔄 Combatti di nuovo", "🔄 Walcz ponownie", "🔄 Opnieuw vechten", "🔄 Қайта шайқасу", "🔄 Bojovat znovu", "🔄 Битися знову", "🔄 Бий се отново", "🔄 Дахин тулалдах"],
        "БОСС ПОБЕЖДЁН!": ["BOSS DEFEATED!", "BOSS VAINCU !", "BOSS BESIEGT!", "¡JEFE DERROTADO!", "BOSS SCONFITTO!", "BOSS POKONANY!", "BAAS VERSLAGEN!", "БОСС ЖЕҢІЛДІ!", "BOSS PORAŽEN!", "БОСА ПЕРЕМОЖЕНО!", "БОСЪТ Е ПОБЕДЕН!", "БОССЫГ ЯЛЛАА!"],
        "Ты выдержал все пять вопросов!": ["You made it through all five questions!", "Tu as réussi les cinq questions !", "Du hast alle fünf Fragen überstanden!", "¡Has superado las cinco preguntas!", "Hai superato tutte e cinque le domande!", "Przetrwałeś wszystkie pięć pytań!", "Je hebt alle vijf vragen doorstaan!", "Сен бес сұрақтың бәрінен өттің!", "Zvládl jsi všech pět otázek!", "Ти подолав усі п'ять запитань!", "Издържа и петте въпроса!", "Та бүх таван асуултыг давлаа!"],
        "🏆 Победа! Ты настоящий покоритель космоса!": ["🏆 Victory! You're a true conqueror of space!", "🏆 Victoire ! Tu es un véritable conquérant de l'espace !", "🏆 Sieg! Du bist ein wahrer Bezwinger des Weltraums!", "🏆 ¡Victoria! ¡Eres un auténtico conquistador del espacio!", "🏆 Vittoria! Sei un vero conquistatore dello spazio!", "🏆 Zwycięstwo! Jesteś prawdziwym zdobywcą kosmosu!", "🏆 Gewonnen! Je bent een echte veroveraar van de ruimte!", "🏆 Жеңіс! Сен нағыз ғарыш бағындырушысысың!", "🏆 Vítězství! Jsi skutečný dobyvatel vesmíru!", "🏆 Перемога! Ти справжній підкорювач космосу!", "🏆 Победа! Ти си истински покорител на космоса!", "🏆 Ялалт! Та бол жинхэнэ сансар эзлэгч!"],
        "БИТВА ПРОИГРАНА": ["BATTLE LOST", "COMBAT PERDU", "KAMPF VERLOREN", "BATALLA PERDIDA", "BATTAGLIA PERSA", "WALKA PRZEGRANA", "GEVECHT VERLOREN", "ШАЙҚАС ЖЕҢІЛДІ", "SOUBOJ PROHRÁN", "БИТВУ ПРОГРАНО", "БИТКАТА Е ЗАГУБЕНА", "ТУЛАЛДААНД ЯЛАГДЛАА"],
        "Босс оказался сильнее на этот раз.": ["The boss was stronger this time.", "Le boss était plus fort cette fois.", "Der Boss war diesmal stärker.", "El jefe fue más fuerte esta vez.", "Questa volta il boss era più forte.", "Tym razem boss okazał się silniejszy.", "De baas was deze keer sterker.", "Бұл жолы босс күштірек болды.", "Boss byl tentokrát silnější.", "Цього разу бос виявився сильнішим.", "Този път босът се оказа по-силен.", "Энэ удаа босс илүү хүчтэй байлаа."],
        "💫 Передохни и попробуй ещё раз!": ["💫 Take a breather and try again!", "💫 Reprends ton souffle et réessaie !", "💫 Atme kurz durch und versuche es erneut!", "💫 Descansa un momento e inténtalo otra vez.", "💫 Fai una pausa e riprova!", "💫 Odpocznij chwilę i spróbuj ponownie!", "💫 Neem even pauze en probeer het opnieuw!", "💫 Демалып алып, қайта көр!", "💫 Odpočiň si a zkus to znovu!", "💫 Перепочинь і спробуй ще раз!", "💫 Почини си и опитай отново!", "💫 Амсхийгээд дахин оролдоорой!"],

        "Уровень": ["Level", "Niveau", "Level", "Nivel", "Livello", "Poziom", "Niveau", "Деңгей", "Úroveň", "Рівень", "Ниво", "Түвшин"],
        "Здоровье": ["Health", "Santé", "Gesundheit", "Salud", "Salute", "Zdrowie", "Gezondheid", "Денсаулық", "Zdraví", "Здоров'я", "Здраве", "Эрүүл мэнд"],
        "Урон": ["Damage", "Dégâts", "Schaden", "Daño", "Danno", "Obrażenia", "Schade", "Зақым", "Poškození", "Шкода", "Щети", "Хохирол"],
        "Атака": ["Attack", "Attaque", "Angriff", "Ataque", "Attacco", "Atak", "Aanval", "Шабуыл", "Útok", "Атака", "Атака", "Довтолгоо"],
        "Защита": ["Defense", "Défense", "Verteidigung", "Defensa", "Difesa", "Obrona", "Verdediging", "Қорғаныс", "Obrana", "Захист", "Защита", "Хамгаалалт"],
        "Все объекты": ["All objects", "Tous les objets", "Alle Objekte", "Todos los objetos", "Tutti gli oggetti", "Wszystkie obiekty", "Alle objecten", "Барлық нысандар", "Všechny objekty", "Усі об'єкти", "Всички обекти", "Бүх биет"],
        "Показать все": ["Show all", "Tout afficher", "Alle anzeigen", "Mostrar todo", "Mostra tutto", "Pokaż wszystko", "Alles tonen", "Барлығын көрсету", "Zobrazit vše", "Показати всі", "Покажи всички", "Бүгдийг харуулах"],
        "Фильтр": ["Filter", "Filtre", "Filter", "Filtro", "Filtro", "Filtr", "Filter", "Сүзгі", "Filtr", "Фільтр", "Филтър", "Шүүлтүүр"],
        "Категория": ["Category", "Catégorie", "Kategorie", "Categoría", "Categoria", "Kategoria", "Categorie", "Санат", "Kategorie", "Категорія", "Категория", "Ангилал"],
        "Выбрать язык": ["Choose language", "Choisir la langue", "Sprache auswählen", "Elegir idioma", "Scegli la lingua", "Wybierz język", "Taal kiezen", "Тілді таңдау", "Vybrat jazyk", "Вибрати мову", "Избери език", "Хэл сонгох"],
        "Язык": ["Language", "Langue", "Sprache", "Idioma", "Lingua", "Język", "Taal", "Тіл", "Jazyk", "Мова", "Език", "Хэл"],
        "Сбросить": ["Reset", "Réinitialiser", "Zurücksetzen", "Restablecer", "Reimposta", "Resetuj", "Resetten", "Қалпына келтіру", "Obnovit", "Скинути", "Нулирай", "Дахин тохируулах"],
        "Сбросить прогресс": ["Reset progress", "Réinitialiser la progression", "Fortschritt zurücksetzen", "Restablecer progreso", "Azzera i progressi", "Zresetuj postęp", "Voortgang resetten", "Прогресті қалпына келтіру", "Obnovit postup", "Скинути прогрес", "Нулирай напредъка", "Явцыг дахин тохируулах"],
        "Прогресс": ["Progress", "Progression", "Fortschritt", "Progreso", "Progressi", "Postęp", "Voortgang", "Прогресс", "Postup", "Прогрес", "Напредък", "Явц"],
        "Достижения": ["Achievements", "Succès", "Erfolge", "Logros", "Obiettivi", "Osiągnięcia", "Prestaties", "Жетістіктер", "Úspěchy", "Досягнення", "Постижения", "Амжилтууд"],
        "Открыто": ["Unlocked", "Débloqué", "Freigeschaltet", "Desbloqueado", "Sbloccato", "Odblokowano", "Ontgrendeld", "Ашық", "Odemčeno", "Відкрито", "Отключено", "Нээгдсэн"],
        "Заблокировано": ["Locked", "Verrouillé", "Gesperrt", "Bloqueado", "Bloccato", "Zablokowano", "Vergrendeld", "Құлыпталған", "Uzamčeno", "Заблоковано", "Заключено", "Түгжээтэй"],
        "Загрузка...": ["Loading...", "Chargement...", "Wird geladen...", "Cargando...", "Caricamento...", "Ładowanie...", "Laden...", "Жүктелуде...", "Načítání...", "Завантаження...", "Зареждане...", "Ачаалж байна..."],
        "Скоро появится": ["Coming soon", "Bientôt disponible", "Demnächst verfügbar", "Próximamente", "In arrivo", "Wkrótce dostępne", "Binnenkort beschikbaar", "Жақында пайда болады", "Již brzy", "Незабаром з'явиться", "Очаквайте скоро", "Удахгүй гарна"],
        "Вернуться в атлас": ["Return to atlas", "Retourner à l’atlas", "Zum Atlas zurückkehren", "Volver al atlas", "Torna all’atlante", "Wróć do atlasu", "Terug naar de atlas", "Атласқа оралу", "Vrátit se do atlasu", "Повернутися до атласу", "Върни се в атласа", "Атлас руу буцах"],
        "← Вернуться в атлас": ["← Return to atlas", "← Retourner à l’atlas", "← Zurück zum Atlas", "← Volver al atlas", "← Torna all’atlante", "← Wróć do atlasu", "← Terug naar de atlas", "← Атласқа оралу", "← Vrátit se do atlasu", "← Повернутися до атласу", "← Върни се в атласа", "← Атлас руу буцах"],
        "Готово": ["Done", "Terminé", "Fertig", "Listo", "Fatto", "Gotowe", "Klaar", "Дайын", "Hotovo", "Готово", "Готово", "Боллоо"],
        "Завершить": ["Finish", "Terminer", "Beenden", "Finalizar", "Termina", "Zakończ", "Voltooien", "Аяқтау", "Dokončit", "Завершити", "Завърши", "Дуусгах"],
        "Скрыть": ["Hide", "Masquer", "Ausblenden", "Ocultar", "Nascondi", "Ukryj", "Verbergen", "Жасыру", "Skrýt", "Сховати", "Скрий", "Нуух"],
        "Показать": ["Show", "Afficher", "Anzeigen", "Mostrar", "Mostra", "Pokaż", "Tonen", "Көрсету", "Zobrazit", "Показати", "Покажи", "Харуулах"],
        "Выберите объект": ["Choose an object", "Choisissez un objet", "Wähle ein Objekt", "Elige un objeto", "Scegli un oggetto", "Wybierz obiekt", "Kies een object", "Нысанды таңдаңыз", "Vyberte objekt", "Виберіть об'єкт", "Избери обект", "Биет сонгоно уу"],
        "Выберите ответ": ["Choose an answer", "Choisissez une réponse", "Wähle eine Antwort", "Elige una respuesta", "Scegli una risposta", "Wybierz odpowiedź", "Kies een antwoord", "Жауапты таңдаңыз", "Vyberte odpověď", "Виберіть відповідь", "Избери отговор", "Хариултаа сонгоно уу"],
        "Успех!": ["Success!", "Réussite !", "Erfolg!", "¡Éxito!", "Successo!", "Sukces!", "Succes!", "Сәттілік!", "Úspěch!", "Успіх!", "Успех!", "Амжилт!"],

        // Вопросы и ответы викторины и босса
        "Какая звезда находится в центре Солнечной системы?": [
            "Which star is at the centre of the Solar System?",
            "Quelle étoile se trouve au centre du Système solaire ?",
            "Welcher Stern befindet sich im Zentrum des Sonnensystems?",
            "¿Qué estrella se encuentra en el centro del sistema solar?",
            "Quale stella si trova al centro del Sistema solare?",
            "Która gwiazda znajduje się w centrum Układu Słonecznego?",
            "Welke ster staat in het midden van het zonnestelsel?",
            "Күн жүйесінің орталығында қандай жұлдыз орналасқан?",
            "Která hvězda se nachází ve středu Sluneční soustavy?",
            "Яка зоря розташована в центрі Сонячної системи?",
            "Коя звезда се намира в центъра на Слънчевата система?",
            "Нарны аймгийн төвд ямар од байдаг вэ?"
        ],
        "Какая планета известна своими знаменитыми кольцами?": [
            "Which planet is famous for its rings?",
            "Quelle planète est célèbre pour ses anneaux ?",
            "Welcher Planet ist für seine berühmten Ringe bekannt?",
            "¿Qué planeta es famoso por sus anillos?",
            "Quale pianeta è famoso per i suoi anelli?",
            "Która planeta słynie ze swoich pierścieni?",
            "Welke planeet staat bekend om zijn ringen?",
            "Қай ғаламшар өзінің әйгілі сақиналарымен танымал?",
            "Která planeta je známá svými slavnými prstenci?",
            "Яка планета відома своїми знаменитими кільцями?",
            "Коя планета е известна със своите прочути пръстени?",
            "Алдарт цагаргаараа ямар гараг алдартай вэ?"
        ],
        "Какая планета является крупнейшей в Солнечной системе?": [
            "Which planet is the largest in the Solar System?",
            "Quelle est la plus grande planète du Système solaire ?",
            "Welcher Planet ist der größte im Sonnensystem?",
            "¿Cuál es el planeta más grande del sistema solar?",
            "Qual è il pianeta più grande del Sistema solare?",
            "Która planeta jest największa w Układzie Słonecznym?",
            "Welke planeet is de grootste in het zonnestelsel?",
            "Күн жүйесіндегі ең үлкен ғаламшар қайсы?",
            "Která planeta je největší ve Sluneční soustavě?",
            "Яка планета є найбільшою в Сонячній системі?",
            "Коя е най-голямата планета в Слънчевата система?",
            "Нарны аймгийн хамгийн том гараг аль вэ?"
        ],
        "Как называется естественный спутник Земли?": [
            "What is Earth's natural satellite called?",
            "Comment s'appelle le satellite naturel de la Terre ?",
            "Wie heißt der natürliche Satellit der Erde?",
            "¿Cómo se llama el satélite natural de la Tierra?",
            "Come si chiama il satellite naturale della Terra?",
            "Jak nazywa się naturalny satelita Ziemi?",
            "Hoe heet de natuurlijke satelliet van de aarde?",
            "Жердің табиғи серігі қалай аталады?",
            "Jak se nazývá přirozená družice Země?",
            "Як називається природний супутник Землі?",
            "Как се нарича естественият спътник на Земята?",
            "Дэлхийн байгалийн дагуулыг юу гэж нэрлэдэг вэ?"
        ],
        "Какая планета находится ближе всего к Солнцу?": [
            "Which planet is closest to the Sun?",
            "Quelle planète est la plus proche du Soleil ?",
            "Welcher Planet ist der Sonne am nächsten?",
            "¿Qué planeta está más cerca del Sol?",
            "Quale pianeta è più vicino al Sole?",
            "Która planeta znajduje się najbliżej Słońca?",
            "Welke planeet staat het dichtst bij de zon?",
            "Күнге ең жақын ғаламшар қайсы?",
            "Která planeta je nejblíže Slunci?",
            "Яка планета розташована найближче до Сонця?",
            "Коя планета е най-близо до Слънцето?",
            "Наранд хамгийн ойр гараг аль вэ?"
        ],
        "Какую планету называют Красной планетой?": [
            "Which planet is called the Red Planet?",
            "Quelle planète appelle-t-on la planète rouge ?",
            "Welcher Planet wird als Roter Planet bezeichnet?",
            "¿Qué planeta se conoce como el planeta rojo?",
            "Quale pianeta viene chiamato il Pianeta Rosso?",
            "Którą planetę nazywa się Czerwoną Planetą?",
            "Welke planeet wordt de Rode Planeet genoemd?",
            "Қай ғаламшарды Қызыл ғаламшар деп атайды?",
            "Které planetě se říká Rudá planeta?",
            "Яку планету називають Червоною планетою?",
            "Коя планета наричат Червената планета?",
            "Аль гарагийг Улаан гараг гэж нэрлэдэг вэ?"
        ],
        "Какая из этих планет является ледяным гигантом?": [
            "Which of these planets is an ice giant?",
            "Laquelle de ces planètes est une géante glacée ?",
            "Welcher dieser Planeten ist ein Eisriese?",
            "¿Cuál de estos planetas es un gigante helado?",
            "Quale di questi pianeti è un gigante ghiacciato?",
            "Która z tych planet jest lodowym olbrzymem?",
            "Welke van deze planeten is een ijsreus?",
            "Осы ғаламшарлардың қайсысы мұз алыбы?",
            "Která z těchto planet je ledový obr?",
            "Яка з цих планет є крижаним гігантом?",
            "Коя от тези планети е леден гигант?",
            "Эдгээрийн аль гараг мөсөн аварга вэ?"
        ],
        "Как называется карликовая планета в поясе Койпера?": [
            "Which dwarf planet is located in the Kuiper Belt?",
            "Comment s'appelle la planète naine située dans la ceinture de Kuiper ?",
            "Wie heißt der Zwergplanet im Kuipergürtel?",
            "¿Cómo se llama el planeta enano del cinturón de Kuiper?",
            "Come si chiama il pianeta nano nella fascia di Kuiper?",
            "Jak nazywa się planeta karłowata znajdująca się w Pasie Kuipera?",
            "Hoe heet de dwergplaneet in de Kuipergordel?",
            "Койпер белдеуіндегі ергежейлі ғаламшар қалай аталады?",
            "Jak se nazývá trpasličí planeta v Kuiperově pásu?",
            "Як називається карликова планета в поясі Койпера?",
            "Как се нарича планетата джудже в пояса на Кайпер?",
            "Койперийн бүсэд орших одой гарагийг юу гэдэг вэ?"
        ],
        "На какой планете находится Большое красное пятно?": [
            "Which planet has the Great Red Spot?",
            "Sur quelle planète se trouve la Grande Tache rouge ?",
            "Auf welchem Planeten befindet sich der Große Rote Fleck?",
            "¿En qué planeta se encuentra la Gran Mancha Roja?",
            "Su quale pianeta si trova la Grande Macchia Rossa?",
            "Na której planecie znajduje się Wielka Czerwona Plama?",
            "Op welke planeet bevindt zich de Grote Rode Vlek?",
            "Үлкен қызыл дақ қай ғаламшарда орналасқан?",
            "Na které planetě se nachází Velká rudá skvrna?",
            "На якій планеті розташована Велика червона пляма?",
            "На коя планета се намира Голямото червено петно?",
            "Их улаан толбо аль гараг дээр байдаг вэ?"
        ],
        "Какая планета вращается почти на боку?": [
            "Which planet rotates almost on its side?",
            "Quelle planète tourne presque sur le côté ?",
            "Welcher Planet dreht sich fast auf der Seite?",
            "¿Qué planeta gira casi de lado?",
            "Quale pianeta ruota quasi su un fianco?",
            "Która planeta obraca się niemal na boku?",
            "Welke planeet draait bijna op zijn kant?",
            "Қай ғаламшар бүйірімен айналатындай болып айналады?",
            "Která planeta se otáčí téměř na boku?",
            "Яка планета обертається майже на боці?",
            "Коя планета се върти почти на една страна?",
            "Аль гараг бараг хажуугаараа эргэдэг вэ?"
        ],

        "Почему Венера горячее Меркурия, хотя находится дальше от Солнца?": [
            "Why is Venus hotter than Mercury even though it is farther from the Sun?",
            "Pourquoi Vénus est-elle plus chaude que Mercure alors qu'elle est plus éloignée du Soleil ?",
            "Warum ist die Venus heißer als Merkur, obwohl sie weiter von der Sonne entfernt ist?",
            "¿Por qué Venus está más caliente que Mercurio si está más lejos del Sol?",
            "Perché Venere è più calda di Mercurio anche se è più lontana dal Sole?",
            "Dlaczego Wenus jest gorętsza od Merkurego, mimo że znajduje się dalej od Słońca?",
            "Waarom is Venus heter dan Mercurius, hoewel ze verder van de zon staat?",
            "Шолпан Күннен алысырақ болса да, неге Меркурийден ыстық?",
            "Proč je Venuše teplejší než Merkur, přestože je dál od Slunce?",
            "Чому Венера гарячіша за Меркурій, хоча розташована далі від Сонця?",
            "Защо Венера е по-гореща от Меркурий, въпреки че е по-далеч от Слънцето?",
            "Сугар гараг Буд гарагаас Нараас хол атлаа яагаад илүү халуун байдаг вэ?"
        ],
        "Что находится за орбитой Нептуна и содержит множество ледяных тел?": [
            "What lies beyond Neptune's orbit and contains many icy bodies?",
            "Qu'est-ce qui se trouve au-delà de l'orbite de Neptune et contient de nombreux corps glacés ?",
            "Was liegt jenseits der Neptunbahn und enthält viele eisige Körper?",
            "¿Qué se encuentra más allá de la órbita de Neptuno y contiene muchos cuerpos helados?",
            "Che cosa si trova oltre l'orbita di Nettuno e contiene molti corpi ghiacciati?",
            "Co znajduje się za orbitą Neptuna i zawiera wiele lodowych ciał?",
            "Wat ligt voorbij de baan van Neptunus en bevat veel ijzige hemellichamen?",
            "Нептун орбитасының ар жағында көптеген мұзды денелерден тұратын не бар?",
            "Co se nachází za oběžnou dráhou Neptunu a obsahuje mnoho ledových těles?",
            "Що розташоване за орбітою Нептуна та містить багато крижаних тіл?",
            "Какво се намира отвъд орбитата на Нептун и съдържа множество ледени тела?",
            "Далай вангийн тойргоос цааш олон мөсөн биет агуулдаг бүс юу вэ?"
        ],
        "Почему на Луне почти не сохраняются следы жидкой воды на поверхности?": [
            "Why does liquid water barely remain on the Moon's surface?",
            "Pourquoi l'eau liquide ne laisse-t-elle presque aucune trace à la surface de la Lune ?",
            "Warum bleiben auf der Mondoberfläche kaum Spuren von flüssigem Wasser erhalten?",
            "¿Por qué apenas quedan rastros de agua líquida en la superficie de la Luna?",
            "Perché sulla superficie lunare rimangono pochissime tracce di acqua liquida?",
            "Dlaczego na powierzchni Księżyca prawie nie zachowują się ślady ciekłej wody?",
            "Waarom blijven er op het maanoppervlak nauwelijks sporen van vloeibaar water achter?",
            "Неліктен Ай бетінде сұйық судың іздері дерлік сақталмайды?",
            "Proč na povrchu Měsíce téměř nezůstávají stopy kapalné vody?",
            "Чому на поверхні Місяця майже не зберігаються сліди рідкої води?",
            "Защо по повърхността на Луната почти не се запазват следи от течна вода?",
            "Сарны гадарга дээр шингэн усны ул мөр бараг хадгалагддаггүйн учир юу вэ?"
        ],
        "Как учёные определяют состав атмосферы далёких планет по свету?": [
            "How do scientists determine the atmospheric composition of distant planets from light?",
            "Comment les scientifiques déterminent-ils la composition de l'atmosphère des planètes lointaines grâce à la lumière ?",
            "Wie bestimmen Forschende anhand von Licht die Zusammensetzung der Atmosphäre ferner Planeten?",
            "¿Cómo determinan los científicos la composición de la atmósfera de planetas lejanos a partir de la luz?",
            "Come fanno gli scienziati a determinare la composizione atmosferica di pianeti lontani attraverso la luce?",
            "Jak naukowcy określają skład atmosfery odległych planet na podstawie światła?",
            "Hoe bepalen wetenschappers aan de hand van licht de samenstelling van de atmosfeer van verre planeten?",
            "Ғалымдар жарық арқылы алыс ғаламшарлардың атмосфера құрамын қалай анықтайды?",
            "Jak vědci určují složení atmosféry vzdálených planet pomocí světla?",
            "Як учені визначають склад атмосфер далеких планет за світлом?",
            "Как учените определят състава на атмосферите на далечни планети по светлината?",
            "Эрдэмтэд гэрлээр нь алс холын гарагийн агаар мандлын найрлагыг хэрхэн тогтоодог вэ?"
        ],
        "Почему газовые гиганты могут иметь меньшую среднюю плотность, чем каменистые планеты?": [
            "Why can gas giants have a lower average density than rocky planets?",
            "Pourquoi les géantes gazeuses peuvent-elles avoir une densité moyenne inférieure à celle des planètes rocheuses ?",
            "Warum können Gasriesen eine geringere mittlere Dichte als Gesteinsplaneten haben?",
            "¿Por qué los gigantes gaseosos pueden tener una densidad media menor que los planetas rocosos?",
            "Perché i giganti gassosi possono avere una densità media inferiore a quella dei pianeti rocciosi?",
            "Dlaczego gazowe olbrzymy mogą mieć mniejszą średnią gęstość niż planety skaliste?",
            "Waarom kunnen gasreuzen een lagere gemiddelde dichtheid hebben dan rotsachtige planeten?",
            "Неліктен газ алыптарының орташа тығыздығы тасты ғаламшарлардан төмен болуы мүмкін?",
            "Proč mohou mít plynní obři nižší průměrnou hustotu než kamenné planety?",
            "Чому середня густина газових гігантів може бути меншою, ніж у кам'янистих планет?",
            "Защо газовите гиганти могат да имат по-ниска средна плътност от скалистите планети?",
            "Хийн аварга гарагуудын дундаж нягт чулуурхаг гарагуудаас яагаад бага байж болох вэ?"
        ],

        "Из-за сильного парникового эффекта": ["Because of the strong greenhouse effect", "À cause du puissant effet de serre", "Wegen des starken Treibhauseffekts", "Debido al fuerte efecto invernadero", "A causa del forte effetto serra", "Z powodu silnego efektu cieplarnianego", "Door het sterke broeikaseffect", "Күшті жылыжай әсерінен", "Kvůli silnému skleníkovému efektu", "Через сильний парниковий ефект", "Поради силния парников ефект", "Хүчтэй хүлэмжийн нөлөөнөөс"],
        "Из-за более близкой орбиты": ["Because it has a closer orbit", "À cause d'une orbite plus proche", "Wegen einer näheren Umlaufbahn", "Debido a una órbita más cercana", "A causa di un'orbita più vicina", "Z powodu bliższej orbity", "Door een kleinere afstand in zijn baan", "Орбитасы жақынырақ болғандықтан", "Kvůli bližší oběžné dráze", "Через ближчу орбіту", "Поради по-близката орбита", "Илүү ойр тойрог замаас"],
        "Из-за постоянных вулканических извержений": ["Because of constant volcanic eruptions", "À cause d'éruptions volcaniques constantes", "Wegen ständiger Vulkanausbrüche", "Debido a las constantes erupciones volcánicas", "A causa delle continue eruzioni vulcaniche", "Z powodu nieustannych erupcji wulkanicznych", "Door voortdurende vulkaanuitbarstingen", "Үздіксіз жанартау атқылауларына байланысты", "Kvůli neustálým sopečným erupcím", "Через постійні виверження вулканів", "Поради постоянните вулканични изригвания", "Галт уул байнга дэлбэрдэг учраас"],
        "Из-за отсутствия атмосферы": ["Because it has no atmosphere", "À cause de l'absence d'atmosphère", "Wegen der fehlenden Atmosphäre", "Debido a la ausencia de atmósfera", "A causa dell'assenza di atmosfera", "Z powodu braku atmosfery", "Door het ontbreken van een atmosfeer", "Атмосферасы болмағандықтан", "Kvůli absenci atmosféry", "Через відсутність атмосфери", "Поради липсата на атмосфера", "Агаар мандалгүйгээс"],
        "Главный пояс астероидов": ["The main asteroid belt", "La ceinture principale d'astéroïdes", "Der Hauptasteroidengürtel", "El cinturón principal de asteroides", "La fascia principale degli asteroidi", "Główny pas planetoid", "De belangrijkste asteroïdengordel", "Негізгі астероидтар белдеуі", "Hlavní pás asteroidů", "Головний пояс астероїдів", "Главният астероиден пояс", "Астероидын гол бүс"],
        "Облака Венеры": ["The clouds of Venus", "Les nuages de Vénus", "Die Wolken der Venus", "Las nubes de Venus", "Le nubi di Venere", "Chmury Wenus", "De wolken van Venus", "Шолпанның бұлттары", "Mraky Venuše", "Хмари Венери", "Облаците на Венера", "Сугарын үүлс"],
        "Солнечная корона": ["The solar corona", "La couronne solaire", "Die Sonnenkorona", "La corona solar", "La corona solare", "Korona słoneczna", "De zonnecorona", "Күн тәжі", "Sluneční koróna", "Сонячна корона", "Слънчевата корона", "Нарны титэм"],
        "Луна слишком близка к Земле": ["The Moon is too close to Earth", "La Lune est trop proche de la Terre", "Der Mond ist der Erde zu nahe", "La Luna está demasiado cerca de la Tierra", "La Luna è troppo vicina alla Terra", "Księżyc jest zbyt blisko Ziemi", "De maan staat te dicht bij de aarde", "Ай Жерге тым жақын", "Měsíc je příliš blízko Zemi", "Місяць надто близько до Землі", "Луната е твърде близо до Земята", "Сар Дэлхийд хэт ойр"],
        "У Луны нет океанов из-за магнитного поля Земли": ["The Moon has no oceans because of Earth's magnetic field", "La Lune n'a pas d'océans à cause du champ magnétique terrestre", "Der Mond hat wegen des Erdmagnetfelds keine Ozeane", "La Luna no tiene océanos debido al campo magnético terrestre", "La Luna non ha oceani a causa del campo magnetico terrestre", "Księżyc nie ma oceanów z powodu pola magnetycznego Ziemi", "De maan heeft geen oceanen door het magnetisch veld van de aarde", "Жердің магнит өрісіне байланысты Айда мұхиттар жоқ", "Měsíc nemá oceány kvůli magnetickému poli Země", "На Місяці немає океанів через магнітне поле Землі", "Луната няма океани заради магнитното поле на Земята", "Дэлхийн соронзон орноос болж Сар далайгүй"],
        "На поверхности почти нет атмосферного давления": ["There is almost no atmospheric pressure at the surface", "La pression atmosphérique à la surface est presque inexistante", "An der Oberfläche herrscht fast kein atmosphärischer Druck", "En la superficie casi no hay presión atmosférica", "Sulla superficie la pressione atmosferica è quasi assente", "Na powierzchni prawie nie ma ciśnienia atmosferycznego", "Aan het oppervlak is er bijna geen luchtdruk", "Беткі қабатта атмосфералық қысым дерлік жоқ", "Na povrchu téměř není žádný atmosférický tlak", "На поверхні майже немає атмосферного тиску", "По повърхността почти няма атмосферно налягане", "Гадарга дээр агаарын даралт бараг байхгүй"],
        "Луна постоянно покрыта облаками": ["The Moon is constantly covered in clouds", "La Lune est constamment couverte de nuages", "Der Mond ist ständig von Wolken bedeckt", "La Luna está siempre cubierta de nubes", "La Luna è costantemente coperta di nuvole", "Księżyc jest stale pokryty chmurami", "De maan is voortdurend bedekt met wolken", "Ай үнемі бұлттармен жабылған", "Měsíc je neustále pokryt mraky", "Місяць постійно вкритий хмарами", "Луната е постоянно покрита с облаци", "Сар үргэлж үүлээр бүрхэгдсэн"],
        "По цвету фотографий без дополнительных измерений": ["By the colour of photos without additional measurements", "À la couleur des photos sans mesures supplémentaires", "Anhand der Fotofarbe ohne zusätzliche Messungen", "Por el color de las fotografías sin mediciones adicionales", "Dal colore delle fotografie senza misurazioni aggiuntive", "Na podstawie koloru zdjęć bez dodatkowych pomiarów", "Aan de hand van fotokleuren zonder extra metingen", "Қосымша өлшеусіз фотосуреттердің түсіне қарап", "Podle barvy fotografií bez dalších měření", "За кольором знімків без додаткових вимірювань", "По цвета на снимките без допълнителни измервания", "Нэмэлт хэмжилтгүйгээр зургийн өнгөөр"],
        "По спектральным линиям света": ["By the spectral lines in light", "À l'aide des raies spectrales de la lumière", "Anhand der Spektrallinien des Lichts", "Mediante las líneas espectrales de la luz", "Attraverso le righe spettrali della luce", "Na podstawie linii widmowych światła", "Aan de hand van de spectraallijnen van licht", "Жарықтың спектрлік сызықтары арқылы", "Pomocí spektrálních čar světla", "За спектральними лініями світла", "По спектралните линии на светлината", "Гэрлийн спектрийн шугамаар"],
        "По скорости вращения планеты вокруг оси": ["By the planet's rotation speed", "À l'aide de la vitesse de rotation de la planète", "Anhand der Rotationsgeschwindigkeit des Planeten", "Por la velocidad de rotación del planeta", "Attraverso la velocità di rotazione del pianeta", "Na podstawie prędkości obrotu planety", "Aan de hand van de draaisnelheid van de planeet", "Ғаламшардың өз осінен айналу жылдамдығы арқылы", "Podle rychlosti otáčení planety", "За швидкістю обертання планети навколо осі", "По скоростта на въртене на планетата около оста ѝ", "Гарагийн тэнхлэгээ эргэх хурдны дагуу"],
        "По количеству спутников": ["By the number of moons", "À l'aide du nombre de satellites", "Anhand der Anzahl der Monde", "Por la cantidad de lunas", "Attraverso il numero di lune", "Na podstawie liczby księżyców", "Aan de hand van het aantal manen", "Серіктерінің саны арқылы", "Podle počtu měsíců", "За кількістю супутників", "По броя на спътниците", "Дагуулын тоогоор"],
        "Они состоят преимущественно из лёгких веществ": ["They consist mainly of lightweight substances", "Ils sont principalement composés de substances légères", "Sie bestehen überwiegend aus leichten Stoffen", "Están compuestos principalmente de sustancias ligeras", "Sono composti soprattutto da sostanze leggere", "Składają się głównie z lekkich substancji", "Ze bestaan voornamelijk uit lichte stoffen", "Олар негізінен жеңіл заттардан тұрады", "Skládají se převážně z lehkých látek", "Вони складаються переважно з легких речовин", "Те се състоят предимно от леки вещества", "Тэдгээр нь ихэвчлэн хөнгөн бодисоос тогтдог"],
        "У них нет гравитации": ["They have no gravity", "Ils n'ont pas de gravité", "Sie haben keine Schwerkraft", "No tienen gravedad", "Non hanno gravità", "Nie mają grawitacji", "Ze hebben geen zwaartekracht", "Оларда тартылыс күші жоқ", "Nemají gravitaci", "Вони не мають гравітації", "Те нямат гравитация", "Тэдгээрт таталцал байхгүй"],
        "Они не имеют внутреннего строения": ["They have no internal structure", "Ils n'ont pas de structure interne", "Sie haben keine innere Struktur", "No tienen estructura interna", "Non hanno una struttura interna", "Nie mają budowy wewnętrznej", "Ze hebben geen inwendige structuur", "Олардың ішкі құрылысы жоқ", "Nemají vnitřní strukturu", "Вони не мають внутрішньої будови", "Те нямат вътрешна структура", "Тэдгээр дотоод бүтэцгүй"],
        "Они находятся вне Солнечной системы": ["They are outside the Solar System", "Ils se trouvent en dehors du Système solaire", "Sie befinden sich außerhalb des Sonnensystems", "Están fuera del sistema solar", "Si trovano al di fuori del Sistema solare", "Znajdują się poza Układem Słonecznym", "Ze bevinden zich buiten het zonnestelsel", "Олар Күн жүйесінен тыс орналасқан", "Nacházejí se mimo Sluneční soustavu", "Вони розташовані за межами Сонячної системи", "Те се намират извън Слънчевата система", "Тэдгээр Нарны аймгаас гадна оршдог"]
    };

    const OBJECT_DESCRIPTIONS = {
        "Солнце": {
            ru: "Солнце — звезда в центре Солнечной системы. Его свет и тепло важны для жизни на Земле.",
            en: "The Sun is the star at the centre of the Solar System. Its light and heat are essential for life on Earth.",
            fr: "Le Soleil est l’étoile au centre du Système solaire. Sa lumière et sa chaleur sont essentielles à la vie sur Terre.",
            de: "Die Sonne ist der Stern im Zentrum des Sonnensystems. Ihr Licht und ihre Wärme sind für das Leben auf der Erde wichtig.",
            es: "El Sol es la estrella situada en el centro del sistema solar. Su luz y su calor son esenciales para la vida en la Tierra.",
            it: "Il Sole è la stella al centro del Sistema solare. La sua luce e il suo calore sono fondamentali per la vita sulla Terra.",
            pl: "Słońce to gwiazda w centrum Układu Słonecznego. Jego światło i ciepło są niezbędne do życia na Ziemi.",
            nl: "De zon is de ster in het midden van het zonnestelsel. Haar licht en warmte zijn belangrijk voor het leven op aarde.",
            kk: "Күн — Күн жүйесінің орталығындағы жұлдыз. Оның жарығы мен жылуы Жердегі тіршілік үшін маңызды.",
            cs: "Slunce je hvězda ve středu Sluneční soustavy. Jeho světlo a teplo jsou důležité pro život na Zemi.",
            uk: "Сонце — зоря в центрі Сонячної системи. Його світло і тепло важливі для життя на Землі.",
            bg: "Слънцето е звезда в центъра на Слънчевата система. Неговата светлина и топлина са жизненоважни за живота на Земята.",
            mn: "Нар бол Нарны аймгийн төвд орших од юм. Түүний гэрэл ба дулаан Дэлхий дээрх амьдралд чухал ач холбогдолтой."
        },
        "Земля": {
            ru: "Земля — третья планета от Солнца. На ней существуют океаны, материки и известная нам жизнь.",
            en: "Earth is the third planet from the Sun. It has oceans, continents and the life we know.",
            fr: "La Terre est la troisième planète à partir du Soleil. Elle possède des océans, des continents et la vie que nous connaissons.",
            de: "Die Erde ist der dritte Planet von der Sonne. Sie besitzt Ozeane, Kontinente und das uns bekannte Leben.",
            es: "La Tierra es el tercer planeta desde el Sol. Tiene océanos, continentes y la vida que conocemos.",
            it: "La Terra è il terzo pianeta dal Sole. Ha oceani, continenti e la vita che conosciamo.",
            pl: "Ziemia to trzecia planeta od Słońca. Ma oceany, kontynenty i znane nam życie.",
            nl: "De aarde is de derde planeet vanaf de zon. Er zijn oceanen, continenten en het leven dat we kennen.",
            kk: "Жер — Күннен кейінгі үшінші ғаламшар. Онда мұхиттар, құрлықтар және біз білетін тіршілік бар.",
            cs: "Země je třetí planeta od Slunce. Má oceány, kontinenty a život, který známe.",
            uk: "Земля — третя планета від Сонця. На ній існують океани, материки та відоме нам життя.",
            bg: "Земята е третата планета от Слънцето. На нея има океани, континенти и познатия ни живот.",
            mn: "Дэлхий бол Нарнаас тоолоход гурав дахь гараг юм. Энд далай тэнгис, тивүүд болон бидний мэдэх амьдрал оршдог."
        },
        "Марс": {
            ru: "Марс — четвёртая планета от Солнца. На нём есть гигантские вулканы, каньоны и полярные ледяные шапки.",
            en: "Mars is the fourth planet from the Sun. It has giant volcanoes, canyons and polar ice caps.",
            fr: "Mars est la quatrième planète à partir du Soleil. On y trouve des volcans géants, des canyons et des calottes glaciaires polaires.",
            de: "Mars ist der vierte Planet von der Sonne. Dort gibt es riesige Vulkane, Schluchten und Polkappen aus Eis.",
            es: "Marte es el cuarto planeta desde el Sol. Tiene volcanes gigantes, cañones y casquetes polares de hielo.",
            it: "Marte è il quarto pianeta dal Sole. Ha vulcani giganteschi, canyon e calotte polari ghiacciate.",
            pl: "Mars to czwarta planeta od Słońca. Znajdują się na nim olbrzymie wulkany, kaniony i polarne czapy lodowe.",
            nl: "Mars is de vierde planeet vanaf de zon. Er zijn reusachtige vulkanen, ravijnen en ijskappen bij de polen.",
            kk: "Марс — Күннен кейінгі төртінші ғаламшар. Онда алып жанартаулар, шатқалдар және полярлық мұз жамылғылары бар.",
            cs: "Mars je čtvrtá planeta od Slunce. Má obří sopky, kaňony a polární ledové čepičky.",
            uk: "Марс — четверта планета від Сонця. На ньому є гігантські вулкани, каньйони та полярні льодовикові шапки.",
            bg: "Марс е четвъртата планета от Слънцето. Там има гигантски вулкани, каньони и полярни ледени шапки.",
            mn: "Ангараг бол Нарнаас дөрөв дэх гараг юм. Тэнд аварга том галт уулууд, хавцлууд болон туйлын мөсөн бүрхүүл бий."
        },
        "Плутон": {
            ru: "Плутон — карликовая планета в поясе Койпера. У него пять известных спутников.",
            en: "Pluto is a dwarf planet in the Kuiper Belt. It has five known moons.",
            fr: "Pluton est une planète naine de la ceinture de Kuiper. Il possède cinq satellites connus.",
            de: "Pluto ist ein Zwergplanet im Kuipergürtel. Er hat fünf bekannte Monde.",
            es: "Plutón es un planeta enano del cinturón de Kuiper. Tiene cinco lunas conocidas.",
            it: "Plutone è un pianeta nano della fascia di Kuiper. Ha cinque lune conosciute.",
            pl: "Pluton to planeta karłowata w Pasie Kuipera. Ma pięć znanych księżyców.",
            nl: "Pluto is een dwergplaneet in de Kuipergordel. Hij heeft vijf bekende manen.",
            kk: "Плутон — Койпер белдеуіндегі ергежейлі ғаламшар. Оның бес белгілі серігі бар.",
            cs: "Pluto je trpasličí planeta v Kuiperově pásu. Má pět známých měsíců.",
            uk: "Плутон — карликова планета в поясі Койпера. У нього п'ять відомих супутників.",
            bg: "Плутон е планета джудже в пояса на Кайпер. Има пет известни спътника.",
            mn: "Дэлхий ван бол Койперийн бүсэд орших одой гараг юм. Түүний мэдэгдэж буй таван дагуул бий."
        },
        "Луна": {
            ru: "Луна — естественный спутник Земли. Её поверхность покрыта кратерами, а гравитация влияет на приливы и отливы.",
            en: "The Moon is Earth's natural satellite. Its surface is covered in craters, and its gravity affects the tides.",
            fr: "La Lune est le satellite naturel de la Terre. Sa surface est couverte de cratères et sa gravité influence les marées.",
            de: "Der Mond ist der natürliche Satellit der Erde. Seine Oberfläche ist voller Krater, und seine Schwerkraft beeinflusst die Gezeiten.",
            es: "La Luna es el satélite natural de la Tierra. Su superficie está cubierta de cráteres y su gravedad influye en las mareas.",
            it: "La Luna è il satellite naturale della Terra. La sua superficie è ricoperta di crateri e la sua gravità influenza le maree.",
            pl: "Księżyc jest naturalnym satelitą Ziemi. Jego powierzchnia jest pokryta kraterami, a grawitacja wpływa na pływy.",
            nl: "De maan is de natuurlijke satelliet van de aarde. Het oppervlak zit vol kraters en de zwaartekracht beïnvloedt het getij.",
            kk: "Ай — Жердің табиғи серігі. Оның беті кратерлерге толы, ал тартылыс күші судың толысуы мен қайтуына әсер етеді.",
            cs: "Měsíc je přirozenou družicí Země. Jeho povrch pokrývají krátery a jeho gravitace ovlivňuje příliv a odliv.",
            uk: "Місяць — природний супутник Землі. Його поверхня вкрита кратерами, а гравітація впливає на припливи і відпливи.",
            bg: "Луната е естественият спътник на Земята. Повърхността ѝ е покрита с кратери, а гравитацията ѝ влияе на приливите и отливите.",
            mn: "Сар бол Дэлхийн байгалийн дагуул юм. Гадаргуу нь тогоотой бөгөөд таталцлын хүч нь далайн түрлэгт нөлөөлдөг."
        },
        "Юпитер": {
            ru: "Юпитер — крупнейшая планета Солнечной системы. На нём находится Большое красное пятно — гигантский атмосферный вихрь.",
            en: "Jupiter is the largest planet in the Solar System. Its Great Red Spot is a gigantic atmospheric storm.",
            fr: "Jupiter est la plus grande planète du Système solaire. Sa Grande Tache rouge est une gigantesque tempête atmosphérique.",
            de: "Jupiter ist der größte Planet des Sonnensystems. Sein Großer Roter Fleck ist ein gewaltiger Wirbelsturm in der Atmosphäre.",
            es: "Júpiter es el planeta más grande del sistema solar. Su Gran Mancha Roja es una gigantesca tormenta atmosférica.",
            it: "Giove è il pianeta più grande del Sistema solare. La Grande Macchia Rossa è un'enorme tempesta atmosferica.",
            pl: "Jowisz jest największą planetą Układu Słonecznego. Wielka Czerwona Plama to ogromny wir atmosferyczny.",
            nl: "Jupiter is de grootste planeet van het zonnestelsel. De Grote Rode Vlek is een gigantische storm in de atmosfeer.",
            kk: "Юпитер — Күн жүйесіндегі ең үлкен ғаламшар. Ондағы Үлкен қызыл дақ — алып атмосфералық құйын.",
            cs: "Jupiter je největší planeta Sluneční soustavy. Jeho Velká rudá skvrna je obrovská atmosférická bouře.",
            uk: "Юпітер — найбільша планета Сонячної системи. На ньому розташована Велика червона пляма — гігантський атмосферний вихор.",
            bg: "Юпитер е най-голямата планета в Слънчевата система. На него се намира Голямото червено петно — огромен атмосферен вихър.",
            mn: "Бархасбадь бол Нарны аймгийн хамгийн том гараг юм. Түүн дээр Их Улаан Толбо хэмээх аварга том агаар мандлын хуйлрал байдаг."
        },
        "Сатурн": {
            ru: "Сатурн — газовый гигант со знаменитой системой колец.",
            en: "Saturn is a gas giant famous for its ring system.",
            fr: "Saturne est une géante gazeuse célèbre pour son système d’anneaux.",
            de: "Saturn ist ein Gasriese, der für sein Ringsystem bekannt ist.",
            es: "Saturno es un gigante gaseoso famoso por su sistema de anillos.",
            it: "Saturno è un gigante gassoso famoso per il suo sistema di anelli.",
            pl: "Saturn to gazowy olbrzym znany ze swojego systemu pierścieni.",
            nl: "Saturnus is een gasreus die bekendstaat om zijn ringenstelsel.",
            kk: "Сатурн — сақиналар жүйесімен танымал газ алыбы.",
            cs: "Saturn je plynný obr známý svou soustavou prstenců.",
            uk: "Сатурн — газовий гігант зі своєю знаменитою системою кілець.",
            bg: "Сатурн е газов гигант, известен със своята система от пръстени.",
            mn: "Санчир бол алдарт цагиргийн системээрээ алдартай хийн аварга гараг юм."
        },
        "Нептун": {
            ru: "Нептун — восьмая планета от Солнца. Это ледяной гигант с очень быстрыми ветрами.",
            en: "Neptune is the eighth planet from the Sun. It is an ice giant with extremely fast winds.",
            fr: "Neptune est la huitième planète à partir du Soleil. C’est une géante glacée aux vents extrêmement rapides.",
            de: "Neptun ist der achte Planet von der Sonne. Er ist ein Eisriese mit extrem schnellen Winden.",
            es: "Neptuno es el octavo planeta desde el Sol. Es un gigante helado con vientos extremadamente rápidos.",
            it: "Nettuno è l'ottavo pianeta dal Sole. È un gigante ghiacciato con venti estremamente veloci.",
            pl: "Neptun to ósma planeta od Słońca. Jest lodowym olbrzymem z niezwykle szybkimi wiatrami.",
            nl: "Neptunus is de achtste planeet vanaf de zon. Het is een ijsreus met extreem snelle winden.",
            kk: "Нептун — Күннен кейінгі сегізінші ғаламшар. Ол өте жылдам желдері бар мұз алыбы.",
            cs: "Neptun je osmá planeta od Slunce. Je to ledový obr s mimořádně rychými větry.",
            uk: "Нептун — восьма планета від Сонця. Це крижаний гігант із дуже швидкими вітрами.",
            bg: "Нептун е осмата планета от Слънцето. Това е леден гигант с изключително силни ветрове.",
            mn: "Далай ван бол Нарнаас найм дахь гараг юм. Энэ бол маш хүчтэй салхитай мөсөн аварга гараг."
        },
        "Меркурий": {
            ru: "Меркурий — ближайшая к Солнцу и самая маленькая планета Солнечной системы. У него почти нет атмосферы.",
            en: "Mercury is the closest planet to the Sun and the smallest in the Solar System. It has almost no atmosphere.",
            fr: "Mercure est la planète la plus proche du Soleil et la plus petite du Système solaire. Son atmosphère est presque inexistante.",
            de: "Merkur ist der sonnennächste und kleinste Planet des Sonnensystems. Er hat fast keine Atmosphäre.",
            es: "Mercurio es el planeta más cercano al Sol y el más pequeño del sistema solar. Casi no tiene atmósfera.",
            it: "Mercurio è il pianeta più vicino al Sole e il più piccolo del Sistema solare. Ha un'atmosfera quasi inesistente.",
            pl: "Merkury jest najbliższą Słońcu i najmniejszą planetą Układu Słonecznego. Prawie nie ma atmosfery.",
            nl: "Mercurius is de planeet die het dichtst bij de zon staat en de kleinste planeet van het zonnestelsel. Hij heeft bijna geen atmosfeer.",
            kk: "Меркурий — Күнге ең жақын әрі Күн жүйесіндегі ең кішкентай ғаламшар. Оның атмосферасы дерлік жоқ.",
            cs: "Merkur je nejbližší planeta ke Slunci a nejmenší planeta Sluneční soustavy. Téměř nemá atmosféru.",
            uk: "Меркурій — найближча до Сонця і найменша планета Сонячної системи. У нього майже немає атмосфери.",
            bg: "Меркурий е най-близката до Слънцето и най-малката планета в Слънчевата система. Той почти няма атмосфера.",
            mn: "Буд бол Наранд хамгийн ойр бөгөөд Нарны аймгийн хамгийн жижиг гараг юм. Түүнд агаар мандал бараг байхгүй."
        },
        "Венера": {
            ru: "Венера — вторая планета от Солнца. Её плотная атмосфера удерживает тепло, делая её самой горячей планетой Солнечной системы.",
            en: "Venus is the second planet from the Sun. Its dense atmosphere traps heat, making it the hottest planet in the Solar System.",
            fr: "Vénus est la deuxième planète à partir du Soleil. Son atmosphère dense retient la chaleur, ce qui en fait la planète la plus chaude du Système solaire.",
            de: "Venus ist der zweite Planet von der Sonne. Ihre dichte Atmosphäre hält Wärme zurück und macht sie zum heißesten Planeten des Sonnensystems.",
            es: "Venus es el segundo planeta desde el Sol. Su densa atmósfera retiene el calor y la convierte en el planeta más caliente del sistema solar.",
            it: "Venere è il secondo pianeta dal Sole. La sua densa atmosfera trattiene il calore e la rende il pianeta più caldo del Sistema solare.",
            pl: "Wenus jest drugą planetą od Słońca. Jej gęsta atmosfera zatrzymuje ciepło, czyniąc ją najgorętszą planetą Układu Słonecznego.",
            nl: "Venus is de tweede planeet vanaf de zon. Haar dichte atmosfeer houdt warmte vast, waardoor ze de heetste planeet van het zonnestelsel is.",
            kk: "Шолпан — Күннен кейінгі екінші ғаламшар. Оның тығыз атмосферасы жылуды ұстап, оны Күн жүйесіндегі ең ыстық ғаламшар етеді.",
            cs: "Venuše je druhá planeta od Slunce. Její hustá atmosféra zadržuje teplo, a proto je nejteplejší planetou Sluneční soustavy.",
            uk: "Венера — друга планета від Сонця. Її щільна атмосфера утримує тепло, роблячи її найгарячішою планетою Сонячної системи.",
            bg: "Венера е втората планета от Слънцето. Плътната ѝ атмосфера задържа топлината и я прави най-горещата планета в Слънчевата система.",
            mn: "Сугар бол Нарнаас хоёр дахь гараг юм. Түүний өтгөн агаар мандал дулааныг хадгалж, Нарны аймгийн хамгийн халуун гараг болгодог."
        },
        "Уран": {
            ru: "Уран — ледяной гигант с голубовато-зелёным цветом. Его ось вращения сильно наклонена, поэтому кажется, что планета вращается на боку.",
            en: "Uranus is an ice giant with a blue-green colour. Its axis is tilted so far that it appears to rotate on its side.",
            fr: "Uranus est une géante glacée de couleur bleu-vert. Son axe est tellement incliné qu’elle semble tourner sur le côté.",
            de: "Uranus ist ein Eisriese mit blaugrüner Farbe. Seine Achse ist so stark geneigt, dass er scheinbar auf der Seite rotiert.",
            es: "Urano es un gigante helado de color azul verdoso. Su eje está tan inclinado que parece girar de lado.",
            it: "Urano è un gigante ghiacciato dal colore verde-azzurro. Il suo asse è così inclinato che sembra ruotare su un fianco.",
            pl: "Uran to lodowy olbrzym o niebieskozielonej barwie. Jego oś jest tak mocno nachylona, że planeta zdaje się obracać na boku.",
            nl: "Uranus is een ijsreus met een blauwgroene kleur. Zijn as is zo sterk gekanteld dat hij op zijn kant lijkt te draaien.",
            kk: "Уран — көгілдір-жасыл түсті мұз алыбы. Оның айналу осі қатты еңкейгендіктен, ғаламшар бүйірімен айналатындай көрінеді.",
            cs: "Uran je ledový obr modrozelené barvy. Jeho osa je tak výrazně nakloněná, že se zdá, jako by se otáčel na boku.",
            uk: "Уран — крижаний гігант блакитно-зеленого кольору. Його вісь обертання сильно нахилена, тому здається, що планета обертається на боці.",
            bg: "Уран е леден гигант със синьо-зелен цвят. Оста му на въртене е силно наклонена и изглежда сякаш се върти настрани.",
            mn: "Тэнгэрийн ван бол хөхөлбөр-ногоон өнгөтэй мөсөн аварга гараг юм. Тэнхлэгийн хазайлт нь маш их тул хажуугаараа эргэж байгаа мэт харагддаг."
        }
    };

    const DYNAMIC_LABELS = {
        en: { question: "Question", of: "of", score: "Score", finalScore: "Final score", explored: "Objects explored", overall: "Overall progress", quizDone: "Quiz complete! Your score: ", quizWrong: "❌ Not quite! Correct answer: ", bossWrong: "💥 Wrong! Correct answer: " },
        fr: { question: "Question", of: "sur", score: "Score", finalScore: "Score final", explored: "Objets explorés", overall: "Progression totale", quizDone: "Quiz terminé ! Ton résultat : ", quizWrong: "❌ Pas tout à fait ! Bonne réponse : ", bossWrong: "💥 Erreur ! Bonne réponse : " },
        de: { question: "Frage", of: "von", score: "Punkte", finalScore: "Endpunktzahl", explored: "Erforschte Objekte", overall: "Gesamtfortschritt", quizDone: "Quiz abgeschlossen! Dein Ergebnis: ", quizWrong: "❌ Nicht ganz! Richtige Antwort: ", bossWrong: "💥 Falsch! Richtige Antwort: " },
        es: { question: "Pregunta", of: "de", score: "Puntuación", finalScore: "Puntuación final", explored: "Objetos explorados", overall: "Progreso total", quizDone: "¡Cuestionario terminado! Tu resultado: ", quizWrong: "❌ ¡No exactamente! Respuesta correcta: ", bossWrong: "💥 ¡Error! Respuesta correcta: " },
        it: { question: "Domanda", of: "di", score: "Punteggio", finalScore: "Punteggio finale", explored: "Oggetti esplorati", overall: "Progresso totale", quizDone: "Quiz completato! Il tuo risultato: ", quizWrong: "❌ Non proprio! Risposta corretta: ", bossWrong: "💥 Errore! Risposta corretta: " },
        pl: { question: "Pytanie", of: "z", score: "Punkty", finalScore: "Wynik końcowy", explored: "Zbadane obiekty", overall: "Łączny postęp", quizDone: "Quiz ukończony! Twój wynik: ", quizWrong: "❌ Nie całkiem! Prawidłowa odpowiedź: ", bossWrong: "💥 Błąd! Prawidłowa odpowiedź: " },
        nl: { question: "Vraag", of: "van", score: "Score", finalScore: "Eindscore", explored: "Onderzochte objecten", overall: "Totale voortgang", quizDone: "Quiz voltooid! Jouw resultaat: ", quizWrong: "❌ Niet helemaal! Goed antwoord: ", bossWrong: "💥 Fout! Goed antwoord: " },
        kk: { question: "Сұрақ", of: "/", score: "Ұпай", finalScore: "Қорытынды ұпай", explored: "Зерттелген нысандар", overall: "Жалпы прогресс", quizDone: "Викторина аяқталды! Нәтижең: ", quizWrong: "❌ Онша дұрыс емес! Дұрыс жауап: ", bossWrong: "💥 Қате! Дұрыс жауап: " },
        cs: { question: "Otázka", of: "z", score: "Body", finalScore: "Celkové skóre", explored: "Prozkoumané objekty", overall: "Celkový postup", quizDone: "Kvíz dokončen! Tvůj výsledek: ", quizWrong: "❌ Ne tak docela! Správná odpověď: ", bossWrong: "💥 Chyba! Správná odpověď: " },
        uk: { question: "Запитання", of: "із", score: "Рахунок", finalScore: "Підсумковий рахунок", explored: "Досліджено об'єктів", overall: "Загальний прогрес", quizDone: "Вікторину завершено! Твій результат: ", quizWrong: "❌ Не зовсім так! Правильна відповідь: ", bossWrong: "💥 Помилка! Правильна відповідь: " },
        bg: { question: "Въпрос", of: "от", score: "Резултат", finalScore: "Краен резултат", explored: "Изследвани обекти", overall: "Общ напредък", quizDone: "Викторината приключи! Твоят резултат: ", quizWrong: "❌ Не съвсем! Верен отговор: ", bossWrong: "💥 Грешка! Верен отговор: " },
        mn: { question: "Асуулт", of: "/", score: "Оноо", finalScore: "Эцсийн оноо", explored: "Судалсан биетүүд", overall: "Нийт явц", quizDone: "Асуулт-хариулт дууслаа! Таны оноо: ", quizWrong: "❌ Яг тийм биш! Зөв хариулт: ", bossWrong: "💥 Алдаа! Зөв хариулт: " }
    };

    const PROGRESS_TEMPLATES = {
        uk: (n, t) => `Досліджено об'єктів: ${n} із ${t}`,
        bg: (n, t) => `Изследвани обекти: ${n} от ${t}`,
        mn: (n, t) => `Судалсан биет: ${n} / ${t}`
    };

    const ACHIEVEMENT_SUFFIXES = {
        uk: { unlocked: "відкрито!", locked: "закрито" },
        bg: { unlocked: "отключено!", locked: "заключено" },
        mn: { unlocked: "нээгдсэн!", locked: "хаалттай" }
    };

    const translationLookup = Object.create(null);
    Object.keys(PHRASES).forEach(key => {
        translationLookup[key.toLocaleLowerCase("ru-RU")] = PHRASES[key];
    });

    const sortedKeys = Object.keys(PHRASES).sort((a, b) => b.length - a.length);
    const combinedRegex = sortedKeys.length
        ? new RegExp(
            `(?<![\\p{L}\\p{N}])(?:${sortedKeys
                .map(key => key.split(/\s+/).map(escapeRegExp).join("\\s+"))
                .join("|")})(?![\\p{L}\\p{N}])`,
            "giu"
        )
        : null;

    const originalTextMap = new WeakMap();
    const lastTranslatedTextMap = new WeakMap();
    const originalAttributeMap = new WeakMap();

    function escapeRegExp(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function getLanguage() {
        try {
            const lang =
                localStorage.getItem(LANG_KEY) ||
                localStorage.getItem(LEGACY_LANG_KEY) ||
                "ru";
            return LANGUAGES.includes(lang) ? lang : "ru";
        } catch (_) {
            return "ru";
        }
    }

    function translateNewLangSpecial(text, language) {
        const idx = NEW_LANG_INDEX[language];
        if (idx === undefined) return null;

        const trimmed = text.trim();
        const progressMatch = trimmed.match(/^Исследовано объектов: (\d+) из (\d+)$/);
        if (progressMatch && PROGRESS_TEMPLATES[language]) {
            return text.replace(trimmed, PROGRESS_TEMPLATES[language](progressMatch[1], progressMatch[2]));
        }

        const suffixes = ACHIEVEMENT_SUFFIXES[language];
        if (suffixes) {
            if (trimmed.endsWith(" — открыто!")) {
                const title = trimmed.slice(0, -11);
                return text.replace(trimmed, `${translateText(title, language)} — ${suffixes.unlocked}`);
            }
            if (trimmed.endsWith(" — закрыто")) {
                const title = trimmed.slice(0, -10);
                return text.replace(trimmed, `${translateText(title, language)} — ${suffixes.locked}`);
            }
        }

        return null;
    }

    function translateDynamicText(text, language) {
        const labels = DYNAMIC_LABELS[language];
        if (!labels) return null;

        const trimmed = text.trim();
        let match;

        match = trimmed.match(/^Вопрос (\d+) из (\d+): (.+)$/);
        if (match) {
            return text.replace(
                trimmed,
                `${labels.question} ${match[1]} ${labels.of} ${match[2]}: ${translateText(match[3], language)}`
            );
        }

        match = trimmed.match(/^Вопрос (\d+) из (\d+)$/);
        if (match) {
            return text.replace(trimmed, `${labels.question} ${match[1]} ${labels.of} ${match[2]}`);
        }

        match = trimmed.match(/^Исследовано объектов: (\d+) из (\d+)$/);
        if (match) {
            return text.replace(trimmed, `${labels.explored}: ${match[1]} / ${match[2]}`);
        }

        match = trimmed.match(/^Общий прогресс: (\d+)%$/);
        if (match) {
            return text.replace(trimmed, `${labels.overall}: ${match[1]}%`);
        }

        match = trimmed.match(/^Очки: (\d+)$/);
        if (match) {
            return text.replace(trimmed, `${labels.score}: ${match[1]}`);
        }

        match = trimmed.match(/^Итоговые очки: (\d+) из (\d+)$/);
        if (match) {
            return text.replace(trimmed, `${labels.finalScore}: ${match[1]} ${labels.of} ${match[2]}`);
        }

        match = trimmed.match(/^🏆 Викторина завершена! Твой результат: (\d+) из (\d+)\.$/);
        if (match) {
            return text.replace(trimmed, `🏆 ${labels.quizDone}${match[1]} ${labels.of} ${match[2]}.`);
        }

        match = trimmed.match(/^❌ Не совсем! Правильный ответ: (.+)\.$/);
        if (match) {
            return text.replace(trimmed, `${labels.quizWrong}${translateText(match[1], language)}.`);
        }

        match = trimmed.match(/^💥 Ошибка! Правильный ответ: (.+)\.$/);
        if (match) {
            return text.replace(trimmed, `${labels.bossWrong}${translateText(match[1], language)}.`);
        }

        return null;
    }

    function translateText(text, language) {
        if (!text || language === "ru") return text;

        const index = LANGUAGE_INDEX[language];
        if (index === undefined) return text;

        const trimmed = text.trim();
        if (!trimmed) return text;

        const exact = PHRASES[trimmed];
        if (exact && exact[index]) {
            return text.replace(trimmed, exact[index]);
        }

        const special = translateNewLangSpecial(text, language);
        if (special !== null) return special;

        const dynamic = translateDynamicText(text, language);
        if (dynamic !== null) return dynamic;

        if (!combinedRegex) return text;

        return text.replace(combinedRegex, match => {
            const entry = translationLookup[match.toLocaleLowerCase("ru-RU")];
            return entry && entry[index] ? entry[index] : match;
        });
    }

    function translateTextNode(node, language) {
        if (!node || node.nodeType !== Node.TEXT_NODE) return;

        const current = node.nodeValue;
        if (!current || !current.trim()) return;

        if (!originalTextMap.has(node)) {
            originalTextMap.set(node, current);
        } else {
            const lastTranslated = lastTranslatedTextMap.get(node);
            if (lastTranslated !== undefined && current !== lastTranslated) {
                originalTextMap.set(node, current);
            }
        }

        const original = originalTextMap.get(node);
        const translated = translateText(original, language);

        if (node.nodeValue !== translated) {
            node.nodeValue = translated;
        }
        lastTranslatedTextMap.set(node, translated);
    }

    function translateElement(element, language) {
        if (!element || element.nodeType !== Node.ELEMENT_NODE) return;
        if (element.matches("script, style, textarea, input, select, option")) return;

        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (node.parentElement?.closest("script, style, textarea, input, select, option")) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });

        const nodes = [];
        while (walker.nextNode()) {
            nodes.push(walker.currentNode);
        }
        nodes.forEach(node => translateTextNode(node, language));

        const attributes = ["title", "aria-label", "placeholder", "alt", "value"];
        attributes.forEach(attribute => {
            if (!element.hasAttribute(attribute)) return;

            let originals = originalAttributeMap.get(element);
            if (!originals) {
                originals = {};
                originalAttributeMap.set(element, originals);
            }
            if (!(attribute in originals)) {
                originals[attribute] = element.getAttribute(attribute);
            }

            const translated = translateText(originals[attribute], language);
            if (element.getAttribute(attribute) !== translated) {
                element.setAttribute(attribute, translated);
            }
        });
    }

    function findRussianObjectName(visibleName) {
        if (OBJECT_DESCRIPTIONS[visibleName]) return visibleName;

        const lower = visibleName.toLocaleLowerCase("ru-RU");
        return Object.keys(OBJECT_DESCRIPTIONS).find(ruName => {
            if (ruName.toLocaleLowerCase("ru-RU") === lower) return true;
            const variants = PHRASES[ruName] || [];
            return variants.some(v => v && v.toLocaleLowerCase("ru-RU") === lower);
        }) || null;
    }

    function translateOpenObject(language) {
        const title = document.getElementById("info-title");
        const description = document.getElementById("info-description");
        if (!title) return;

        const visibleName = title.textContent.trim();
        const detectedRuName = findRussianObjectName(visibleName);
        if (detectedRuName) {
            title.dataset.originalName = detectedRuName;
        } else if (!title.dataset.originalName) {
            title.dataset.originalName = visibleName;
        }

        const originalName = title.dataset.originalName;
        const translatedName = translateText(originalName, language);
        if (title.textContent !== translatedName) {
            title.textContent = translatedName;
        }

        if (description) {
            const descEntry = OBJECT_DESCRIPTIONS[originalName];
            if (descEntry) {
                const translatedDesc = descEntry[language] || descEntry.ru || "";
                if (description.textContent !== translatedDesc) {
                    description.textContent = translatedDesc;
                }
            }
        }
    }

    function translateStaticPage() {
        const language = getLanguage();
        document.documentElement.lang = language;

        document.querySelectorAll("body *").forEach(element => {
            translateElement(element, language);
        });

        document.querySelectorAll("title").forEach(element => {
            translateElement(element, language);
        });

        translateOpenObject(language);
    }

    function observeDynamicText() {
        if (!document.body) return;

        const observer = new MutationObserver(mutations => {
            const language = getLanguage();
            let objectDescriptionChanged = false;

            mutations.forEach(mutation => {
                const targetElement = mutation.target.nodeType === Node.ELEMENT_NODE
                    ? mutation.target
                    : mutation.target.parentElement;

                if (targetElement?.id === "info-description") {
                    objectDescriptionChanged = true;
                }

                if (mutation.type === "characterData") {
                    translateTextNode(mutation.target, language);
                    return;
                }

                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE) {
                        translateTextNode(node, language);
                    } else if (node.nodeType === Node.ELEMENT_NODE) {
                        translateElement(node, language);
                    }
                });
            });

            if (objectDescriptionChanged) {
                translateOpenObject(language);
            }
        });

        observer.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true
        });
    }

    function attachSearchFilter() {
        const searchInput = document.getElementById("search");
        if (!searchInput || searchInput.dataset.localizedSearchAttached) return;

        searchInput.dataset.localizedSearchAttached = "true";
        searchInput.addEventListener("input", function () {
            const query = this.value.trim().toLocaleLowerCase();
            document.querySelectorAll(".object-card").forEach(card => {
                const searchable = `${card.textContent} ${card.dataset.name || ""}`.toLocaleLowerCase();
                card.hidden = query ? !searchable.includes(query) : false;
            });
        });
    }

    function startLocalization() {
        translateStaticPage();
        observeDynamicText();
        attachSearchFilter();

        window.addEventListener("siteLanguageChanged", translateStaticPage);
        window.addEventListener("site:langchange", translateStaticPage);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startLocalization, { once: true });
    } else {
        startLocalization();
    }

    window.atlasTranslate = translateText;
    window.atlasDescriptions = OBJECT_DESCRIPTIONS;
})();