/* =========================================
   КАРЛИКОВЫЕ ПЛАНЕТЫ
========================================= */

let currentLanguage =
    localStorage.getItem("siteLanguage") || "ru";

let currentDwarfPlanet = null;


/* =========================================
   ПЕРЕВОДЫ
========================================= */

const dwarfTranslations = {

    ru: {

        name: "Русский",

        title: "🪐 Карликовые планеты",

        subtitle:
            "Маленькие миры Солнечной системы.",

        back:
            "← Космическое приключение",

        sectionTitle:
            "🌌 Известные карликовые планеты",

        sectionDescription:
            "Исследуй необычные миры Солнечной системы.",

        explore:
            "🔭 Исследовать",

        close:
            "Закрыть",

        footer:
            "🌌 Космическое приключение имени Папайруса © 2026",

        planets: {

            "Плутон": {
                name: "Плутон",
                short:
                    "Известный карликовый мир на окраине Солнечной системы.",
                description:
                    "Плутон находится в поясе Койпера за орбитой Нептуна. Он состоит из смеси каменных материалов и льдов. На его поверхности обнаружены азотный, метановый и водяной лёд. У Плутона есть пять известных спутников, крупнейший из которых — Харон.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Церера",
                short:
                    "Крупнейший объект главного пояса астероидов.",
                description:
                    "Церера находится в главном поясе астероидов между орбитами Марса и Юпитера. Это единственная официально признанная карликовая планета во внутренней части Солнечной системы. Церера богата каменистым материалом и льдом.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Хаумеа",
                short:
                    "Быстро вращающийся ледяной мир пояса Койпера.",
                description:
                    "Хаумеа находится в поясе Койпера за орбитой Нептуна. Она необычно быстро вращается, из-за чего имеет вытянутую форму. У Хаумеа есть два известных спутника и собственная система колец.",
                image:
                    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Макемаке",
                short:
                    "Холодный ледяной мир за орбитой Нептуна.",
                description:
                    "Макемаке — крупный объект пояса Койпера, расположенный далеко за орбитой Нептуна. Его поверхность покрыта большим количеством замёрзших летучих веществ, включая метан. У Макемаке известен один спутник.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Эрида",
                short:
                    "Очень далёкий карликовый мир рассеянного диска.",
                description:
                    "Эрида находится в очень далёкой области Солнечной системы, связанной с рассеянным диском. По размеру она близка к Плутону. У Эриды есть известный спутник Дисномия.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


    kk: {

        name: "Қазақша",

        title:
            "🪐 Ергежейлі планеталар",

        subtitle:
            "Күн жүйесінің шағын әлемдері.",

        back:
            "← Ғарыштық саяхат",

        sectionTitle:
            "🌌 Белгілі ергежейлі планеталар",

        sectionDescription:
            "Күн жүйесінің ерекше әлемдерін зертте.",

        explore:
            "🔭 Зерттеу",

        close:
            "Жабу",

        footer:
            "🌌 Папайрустың ғарыштық саяхаты © 2026",

        planets: {

            "Плутон": {
                name: "Плутон",
                short:
                    "Күн жүйесінің шетіндегі әйгілі ергежейлі әлем.",
                description:
                    "Плутон Нептун орбитасының ар жағындағы Койпер белдеуінде орналасқан. Ол тас материалдар мен мұздардың қоспасынан тұрады. Оның бетінде азот, метан және су мұзы бар. Плутонның бес белгілі серігі бар, олардың ең үлкені — Харон.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Церера",
                short:
                    "Астероидтардың негізгі белдеуіндегі ең ірі дене.",
                description:
                    "Церера Марс пен Юпитер орбиталарының арасындағы негізгі астероид белдеуінде орналасқан. Ол Күн жүйесінің ішкі бөлігіндегі ресми түрде танылған жалғыз ергежейлі планета. Церера тас материалдар мен мұзға бай.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Хаумеа",
                short:
                    "Койпер белдеуіндегі жылдам айналатын мұзды әлем.",
                description:
                    "Хаумеа Нептун орбитасының ар жағындағы Койпер белдеуінде орналасқан. Ол өте жылдам айналатындықтан, пішіні созылыңқы. Хаумеаның екі белгілі серігі және сақина жүйесі бар.",
                image:
    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Макемаке",
                short:
                    "Нептун орбитасының ар жағындағы суық мұзды әлем.",
                description:
                    "Макемаке — Нептуннан өте алыс орналасқан Койпер белдеуінің ірі денелерінің бірі. Оның бетінде метанды қоса алғанда, қатқан ұшқыш заттар көп. Макемакенің бір белгілі серігі бар.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Эрида",
                short:
                    "Шашыраңқы дискідегі өте алыс ергежейлі әлем.",
                description:
                    "Эрида Күн жүйесінің шашыраңқы дискімен байланысты өте алыс аймағында орналасқан. Оның өлшемі Плутонға жақын. Эриданың Дисномия атты белгілі серігі бар.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


    cs: {

        name: "Čeština",

        title:
            "🪐 Trpasličí planety",

        subtitle:
            "Malé světy Sluneční soustavy.",

        back:
            "← Vesmírné dobrodružství",

        sectionTitle:
            "🌌 Známé trpasličí planety",

        sectionDescription:
            "Prozkoumej neobvyklé světy Sluneční soustavy.",

        explore:
            "🔭 Prozkoumat",

        close:
            "Zavřít",

        footer:
            "🌌 Vesmírné dobrodružství Papyruse © 2026",

        planets: {

            "Плутон": {
                name: "Pluto",
                short:
                    "Známý trpasličí svět na okraji Sluneční soustavy.",
                description:
                    "Pluto se nachází v Kuiperově pásu za oběžnou dráhou Neptunu. Skládá se ze směsi hornin a ledu. Na jeho povrchu se nachází dusíkový, metanový a vodní led. Pluto má pět známých měsíců, z nichž největší je Charon.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Ceres",
                short:
                    "Největší těleso hlavního pásu asteroidů.",
                description:
                    "Ceres se nachází v hlavním pásu asteroidů mezi oběžnými drahami Marsu a Jupiteru. Je jedinou oficiálně uznávanou trpasličí planetou ve vnitřní části Sluneční soustavy. Obsahuje horniny a led.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Haumea",
                short:
                    "Rychle rotující ledový svět Kuiperova pásu.",
                description:
                    "Haumea se nachází v Kuiperově pásu za Neptunem. Rotuje neobvykle rychle, a proto má protáhlý tvar. Má dva známé měsíce a vlastní prstencový systém.",
                image:
    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Makemake",
                short:
                    "Chladný ledový svět za oběžnou dráhou Neptunu.",
                description:
                    "Makemake je velké těleso Kuiperova pásu, které se nachází daleko za Neptunem. Jeho povrch obsahuje velké množství zmrzlých těkavých látek včetně metanu. Má jeden známý měsíc.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Eris",
                short:
                    "Velmi vzdálený trpasličí svět rozptýleného disku.",
                description:
                    "Eris se nachází ve velmi vzdálené oblasti Sluneční soustavy spojené s rozptýleným diskem. Její velikost je podobná Plutu. Eris má známý měsíc Dysnomia.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


    en: {

        name: "English",

        title:
            "🪐 Dwarf Planets",

        subtitle:
            "Small worlds of the Solar System.",

        back:
            "← Space Adventure",

        sectionTitle:
            "🌌 Known Dwarf Planets",

        sectionDescription:
            "Explore unusual worlds of the Solar System.",

        explore:
            "🔭 Explore",

        close:
            "Close",

        footer:
            "🌌 Papyrus's Space Adventure © 2026",

        planets: {

            "Плутон": {
                name: "Pluto",
                short:
                    "A famous dwarf world at the edge of the Solar System.",
                description:
                    "Pluto is located in the Kuiper Belt beyond Neptune's orbit. It is made of a mixture of rock and ice. Its surface contains nitrogen, methane and water ice. Pluto has five known moons, the largest of which is Charon.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Ceres",
                short:
                    "The largest object in the main asteroid belt.",
                description:
                    "Ceres is located in the main asteroid belt between the orbits of Mars and Jupiter. It is the only officially recognized dwarf planet in the inner Solar System. Ceres contains rocky material and ice.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Haumea",
                short:
                    "A rapidly rotating icy world in the Kuiper Belt.",
                description:
                    "Haumea is located in the Kuiper Belt beyond Neptune. It rotates unusually fast, giving it an elongated shape. Haumea has two known moons and a ring system.",
                image:
    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Makemake",
                short:
                    "A cold icy world beyond Neptune's orbit.",
                description:
                    "Makemake is a large Kuiper Belt object located far beyond Neptune. Its surface contains large amounts of frozen volatile materials, including methane. Makemake has one known moon.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Eris",
                short:
                    "A very distant dwarf world of the scattered disk.",
                description:
                    "Eris is located in a very distant region of the Solar System associated with the scattered disk. It is similar in size to Pluto. Eris has one known moon, Dysnomia.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


    de: {

        name: "Deutsch",

        title:
            "🪐 Zwergplaneten",

        subtitle:
            "Kleine Welten des Sonnensystems.",

        back:
            "← Weltraumabenteuer",

        sectionTitle:
            "🌌 Bekannte Zwergplaneten",

        sectionDescription:
            "Erkunde ungewöhnliche Welten des Sonnensystems.",

        explore:
            "🔭 Erkunden",

        close:
            "Schließen",

        footer:
            "🌌 Papyrus' Weltraumabenteuer © 2026",

        planets: {

            "Плутон": {
                name: "Pluto",
                short:
                    "Eine bekannte Zwergwelt am Rand des Sonnensystems.",
                description:
                    "Pluto befindet sich im Kuipergürtel jenseits der Neptunbahn. Er besteht aus einer Mischung aus Gestein und Eis. Auf seiner Oberfläche gibt es Stickstoff-, Methan- und Wassereis. Pluto besitzt fünf bekannte Monde, von denen Charon der größte ist.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Ceres",
                short:
                    "Das größte Objekt des Hauptasteroidengürtels.",
                description:
                    "Ceres befindet sich im Hauptasteroidengürtel zwischen den Umlaufbahnen von Mars und Jupiter. Sie ist der einzige offiziell anerkannte Zwergplanet im inneren Sonnensystem. Ceres enthält Gestein und Eis.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Haumea",
                short:
                    "Eine schnell rotierende Eiswelt im Kuipergürtel.",
                description:
                    "Haumea befindet sich im Kuipergürtel jenseits der Neptunbahn. Sie rotiert ungewöhnlich schnell und besitzt deshalb eine längliche Form. Haumea hat zwei bekannte Monde und ein Ringsystem.",
                image:
    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Makemake",
                short:
                    "Eine kalte Eiswelt jenseits der Neptunbahn.",
                description:
                    "Makemake ist ein großes Objekt des Kuipergürtels weit jenseits von Neptun. Seine Oberfläche enthält große Mengen gefrorener flüchtiger Stoffe, darunter Methan. Makemake besitzt einen bekannten Mond.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Eris",
                short:
                    "Eine sehr weit entfernte Zwergwelt der Streuscheibe.",
                description:
                    "Eris befindet sich in einer sehr weit entfernten Region des Sonnensystems, die mit der Streuscheibe verbunden ist. Ihre Größe ähnelt der von Pluto. Eris besitzt den bekannten Mond Dysnomia.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


    fr: {

        name: "Français",

        title:
            "🪐 Planètes naines",

        subtitle:
            "Les petits mondes du Système solaire.",

        back:
            "← Aventure spatiale",

        sectionTitle:
            "🌌 Planètes naines connues",

        sectionDescription:
            "Explore les mondes inhabituels du Système solaire.",

        explore:
            "🔭 Explorer",

        close:
            "Fermer",

        footer:
            "🌌 Aventure spatiale de Papyrus © 2026",

        planets: {

            "Плутон": {
                name: "Pluton",
                short:
                    "Un monde nain célèbre aux confins du Système solaire.",
                description:
                    "Pluton se trouve dans la ceinture de Kuiper au-delà de l'orbite de Neptune. Il est composé d'un mélange de roches et de glaces. Sa surface contient de la glace d'azote, de méthane et d'eau. Pluton possède cinq lunes connues, dont la plus grande est Charon.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Cérès",
                short:
                    "Le plus grand objet de la ceinture principale d'astéroïdes.",
                description:
                    "Cérès se trouve dans la ceinture principale d'astéroïdes entre les orbites de Mars et de Jupiter. C'est la seule planète naine officiellement reconnue dans la partie interne du Système solaire. Cérès contient des matériaux rocheux et de la glace.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Hauméa",
                short:
                    "Un monde glacé à rotation rapide de la ceinture de Kuiper.",
                description:
                    "Hauméa se trouve dans la ceinture de Kuiper au-delà de Neptune. Elle tourne très rapidement et possède donc une forme allongée. Hauméa possède deux lunes connues et un système d'anneaux.",
                image:
    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Makémaké",
                short:
                    "Un monde glacé et froid au-delà de Neptune.",
                description:
                    "Makémaké est un grand objet de la ceinture de Kuiper situé très loin au-delà de Neptune. Sa surface contient beaucoup de substances volatiles gelées, notamment du méthane. Makémaké possède une lune connue.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Éris",
                short:
                    "Un monde nain très éloigné du disque dispersé.",
                description:
                    "Éris se trouve dans une région très éloignée du Système solaire associée au disque dispersé. Sa taille est proche de celle de Pluton. Éris possède une lune connue, Dysnomie.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


    es: {

        name: "Español",

        title:
            "🪐 Planetas enanos",

        subtitle:
            "Pequeños mundos del Sistema Solar.",

        back:
            "← Aventura espacial",

        sectionTitle:
            "🌌 Planetas enanos conocidos",

        sectionDescription:
            "Explora los mundos inusuales del Sistema Solar.",

        explore:
            "🔭 Explorar",

        close:
            "Cerrar",

        footer:
            "🌌 Aventura espacial de Papyrus © 2026",

        planets: {

            "Плутон": {
                name: "Plutón",
                short:
                    "Un famoso mundo enano en los límites del Sistema Solar.",
                description:
                    "Plutón se encuentra en el cinturón de Kuiper, más allá de la órbita de Neptuno. Está formado por una mezcla de roca y hielo. Su superficie contiene hielo de nitrógeno, metano y agua. Plutón tiene cinco lunas conocidas, y la mayor es Caronte.",
                image:
                    "images/pluto.jpg",
                symbol: "♇"
            },

            "Церера": {
                name: "Ceres",
                short:
                    "El objeto más grande del cinturón principal de asteroides.",
                description:
                    "Ceres se encuentra en el cinturón principal de asteroides, entre las órbitas de Marte y Júpiter. Es el único planeta enano reconocido oficialmente en la parte interior del Sistema Solar. Ceres contiene materiales rocosos y hielo.",
                image:
                    "images/ceres.jpg",
                symbol: "⚳"
            },

            "Хаумеа": {
                name: "Haumea",
                short:
                    "Un mundo helado de rotación rápida del cinturón de Kuiper.",
                description:
                    "Haumea se encuentra en el cinturón de Kuiper, más allá de Neptuno. Gira de forma muy rápida, por lo que tiene una forma alargada. Tiene dos lunas conocidas y un sistema de anillos.",
                image:
    "images/Haumea.jpg",
                symbol: "🪐"
            },

            "Макемаке": {
                name: "Makemake",
                short:
                    "Un mundo helado y frío más allá de Neptuno.",
                description:
                    "Makemake es un gran objeto del cinturón de Kuiper situado muy lejos de Neptuno. Su superficie contiene grandes cantidades de sustancias volátiles congeladas, incluido metano. Makemake tiene una luna conocida.",
                image:
                    "images/makemake.jpg",
                symbol: "🪐"
            },

            "Эрида": {
                name: "Eris",
                short:
                    "Un mundo enano muy lejano del disco disperso.",
                description:
                    "Eris se encuentra en una región muy distante del Sistema Solar asociada con el disco disperso. Su tamaño es similar al de Plutón. Eris tiene una luna conocida, Disnomia.",
                image:
                    "images/eris.jpg",
                symbol: "🪐"
            }

        }

    },


       it: {
        name: "Italiano",
        title: "🪐 Pianeti nani",
        subtitle: "Piccoli mondi del Sistema Solare.",
        back: "← Avventura spaziale",
        sectionTitle: "🌌 Pianeti nani conosciuti",
        sectionDescription: "Esplora i mondi insoliti del Sistema Solare.",
        explore: "🔭 Esplora",
        close: "Chiudi",
        footer: "🌌 Avventura spaziale di Papyrus © 2026",

        planets: {
            "Плутон": {
                name: "Plutone",
                short: "Un famoso mondo nano ai confini del Sistema Solare.",
                description: "Plutone si trova nella fascia di Kuiper oltre l'orbita di Nettuno. È composto da una miscela di roccia e ghiaccio. La sua superficie contiene ghiaccio di azoto, metano e acqua. Plutone ha cinque lune conosciute, la più grande delle quali è Caronte.",
                image: "images/pluto.jpg",
                symbol: "♇"
            },
            "Церера": {
                name: "Cerere",
                short: "Il più grande oggetto della fascia principale degli asteroidi.",
                description: "Cerere si trova nella fascia principale degli asteroidi, tra le orbite di Marte e Giove. È l'unico pianeta nano ufficialmente riconosciuto nella parte interna del Sistema Solare. Cerere contiene materiale roccioso e ghiaccio.",
                image: "images/ceres.jpg",
                symbol: "⚳"
            },
            "Хаумеа": {
                name: "Haumea",
                short: "Un mondo ghiacciato a rotazione rapida della fascia di Kuiper.",
                description: "Haumea si trova nella fascia di Kuiper oltre Nettuno. Ruota molto velocemente e per questo ha una forma allungata. Ha due lune conosciute e un sistema di anelli.",
                image: "images/Haumea.jpg",
                symbol: "🪐"
            },
            "Макемаке": {
                name: "Makemake",
                short: "Un freddo mondo ghiacciato oltre Nettuno.",
                description: "Makemake è un grande oggetto della fascia di Kuiper situato molto oltre Nettuno. La sua superficie contiene grandi quantità di sostanze volatili congelate, tra cui il metano. Makemake ha una luna conosciuta.",
                image: "images/makemake.jpg",
                symbol: "🪐"
            },
            "Эрида": {
                name: "Eris",
                short: "Un mondo nano molto lontano del disco diffuso.",
                description: "Eris si trova in una regione molto lontana del Sistema Solare associata al disco diffuso. Le sue dimensioni sono simili a quelle di Plutone. Eris ha una luna conosciuta, Disnomia.",
                image: "images/eris.jpg",
                symbol: "🪐"
            }
        }
    },

    pl: {
        name: "Polski",
        title: "🪐 Planety karłowate",
        subtitle: "Małe światy Układu Słonecznego.",
        back: "← Kosmiczna przygoda",
        sectionTitle: "🌌 Znane planety karłowate",
        sectionDescription: "Odkrywaj niezwykłe światy Układu Słonecznego.",
        explore: "🔭 Odkrywaj",
        close: "Zamknij",
        footer: "🌌 Kosmiczna przygoda Papyrusa © 2026",

        planets: {
            "Плутон": {
                name: "Pluton",
                short: "Znany świat karłowaty na obrzeżach Układu Słonecznego.",
                description: "Pluton znajduje się w Pasie Kuipera, za orbitą Neptuna. Składa się z mieszaniny skał i lodu. Na jego powierzchni występują lód azotowy, metanowy i wodny. Pluton ma pięć znanych księżyców, z których największy to Charon.",
                image: "images/pluto.jpg",
                symbol: "♇"
            },
            "Церера": {
                name: "Ceres",
                short: "Największy obiekt głównego pasa planetoid.",
                description: "Ceres znajduje się w głównym pasie planetoid między orbitami Marsa i Jowisza. Jest jedyną oficjalnie uznaną planetą karłowatą w wewnętrznej części Układu Słonecznego. Zawiera materiały skalne i lód.",
                image: "images/ceres.jpg",
                symbol: "⚳"
            },
            "Хаумеа": {
                name: "Haumea",
                short: "Szybko obracający się lodowy świat w Pasie Kuipera.",
                description: "Haumea znajduje się w Pasie Kuipera za orbitą Neptuna. Obraca się wyjątkowo szybko, dlatego ma wydłużony kształt. Ma dwa znane księżyce i własny system pierścieni.",
                image: "images/Haumea.jpg",
                symbol: "🪐"
            },
            "Макемаке": {
                name: "Makemake",
                short: "Zimny, lodowy świat za orbitą Neptuna.",
                description: "Makemake to duży obiekt Pasa Kuipera położony daleko za Neptunem. Jego powierzchnia zawiera dużo zamarzniętych substancji lotnych, w tym metan. Makemake ma jeden znany księżyc.",
                image: "images/makemake.jpg",
                symbol: "🪐"
            },
            "Эрида": {
                name: "Eris",
                short: "Bardzo odległy świat karłowaty dysku rozproszonego.",
                description: "Eris znajduje się w bardzo odległym regionie Układu Słonecznego związanym z dyskiem rozproszonym. Jej rozmiar jest zbliżony do rozmiaru Plutona. Eris ma jeden znany księżyc, Dysnomię.",
                image: "images/eris.jpg",
                symbol: "🪐"
            }
        }
    },

    nl: {
        name: "Nederlands",
        title: "🪐 Dwergplaneten",
        subtitle: "Kleine werelden van het zonnestelsel.",
        back: "← Ruimteavontuur",
        sectionTitle: "🌌 Bekende dwergplaneten",
        sectionDescription: "Ontdek de bijzondere werelden van het zonnestelsel.",
        explore: "🔭 Ontdekken",
        close: "Sluiten",
        footer: "🌌 Het ruimteavontuur van Papyrus © 2026",

        planets: {
            "Плутон": {
                name: "Pluto",
                short: "Een bekende dwergwereld aan de rand van het zonnestelsel.",
                description: "Pluto bevindt zich in de Kuipergordel, voorbij de baan van Neptunus. De planeet bestaat uit een mengsel van gesteente en ijs. Het oppervlak bevat stikstof-, methaan- en waterijs. Pluto heeft vijf bekende manen, waarvan Charon de grootste is.",
                image: "images/pluto.jpg",
                symbol: "♇"
            },
            "Церера": {
                name: "Ceres",
                short: "Het grootste object in de belangrijkste planetoïdengordel.",
                description: "Ceres bevindt zich in de belangrijkste planetoïdengordel tussen de banen van Mars en Jupiter. Het is de enige officieel erkende dwergplaneet in het binnenste deel van het zonnestelsel. Ceres bevat gesteente en ijs.",
                image: "images/ceres.jpg",
                symbol: "⚳"
            },
            "Хаумеа": {
                name: "Haumea",
                short: "Een snel draaiende ijswereld in de Kuipergordel.",
                description: "Haumea bevindt zich in de Kuipergordel, voorbij de baan van Neptunus. Ze draait uitzonderlijk snel en heeft daardoor een langgerekte vorm. Haumea heeft twee bekende manen en een eigen ringensysteem.",
                image: "images/Haumea.jpg",
                symbol: "🪐"
            },
            "Макемаке": {
                name: "Makemake",
                short: "Een koude ijswereld voorbij de baan van Neptunus.",
                description: "Makemake is een groot object in de Kuipergordel, ver voorbij Neptunus. Het oppervlak bevat veel bevroren vluchtige stoffen, waaronder methaan. Makemake heeft één bekende maan.",
                image: "images/makemake.jpg",
                symbol: "🪐"
            },
            "Эрида": {
                name: "Eris",
                short: "Een zeer verre dwergwereld in de verstrooide schijf.",
                description: "Eris bevindt zich in een zeer ver gebied van het zonnestelsel dat samenhangt met de verstrooide schijf. Ze is ongeveer vergelijkbaar in grootte met Pluto. Eris heeft één bekende maan, Dysnomia.",
                image: "images/eris.jpg",
                symbol: "🪐"
            }
        }
    },

    uk: {
        name: "Українська",
        title: "🪐 Карликові планети",
        subtitle: "Маленькі світи Сонячної системи.",
        back: "← Космічна пригода",
        sectionTitle: "🌌 Відомі карликові планети",
        sectionDescription: "Досліджуй незвичайні світи Сонячної системи.",
        explore: "🔭 Дослідити",
        close: "Закрити",
        footer: "🌌 Космічна пригода імені Папайруса © 2026",

        planets: {
            "Плутон": {
                name: "Плутон",
                short: "Відомий карликовий світ на околиці Сонячної системи.",
                description: "Плутон розташований у поясі Койпера за орбітою Нептуна. Він складається із суміші кам'янистих матеріалів і льодів. На його поверхні виявлено азотний, метановий та водяний лід. Плутон має п'ять відомих супутників, найбільший з яких — Харон.",
                image: "images/pluto.jpg",
                symbol: "♇"
            },
            "Церера": {
                name: "Церера",
                short: "Найбільший об'єкт головного поясу астероїдів.",
                description: "Церера розташована в головному поясі астероїдів між орбітами Марса та Юпітера. Це єдина офіційно визнана карликова планета у внутрішній частині Сонячної системи. Церера багата на кам'янистий матеріал і лід.",
                image: "images/ceres.jpg",
                symbol: "⚳"
            },
            "Хаумеа": {
                name: "Хаумеа",
                short: "Крижаний світ поясу Койпера, що швидко обертається.",
                description: "Хаумеа розташована в поясі Койпера за орбітою Нептуна. Вона надзвичайно швидко обертається, через що має видовжену форму. Хаумеа має два відомих супутники та власну систему кілець.",
                image: "images/Haumea.jpg",
                symbol: "🪐"
            },
            "Макемаке": {
                name: "Макемаке",
                short: "Холодний крижаний світ за орбітою Нептуна.",
                description: "Макемаке — великий об'єкт поясу Койпера, розташований далеко за орбітою Нептуна. Його поверхня вкрита значною кількістю замерзлих летких речовин, включно з метаном. Макемаке має один відомий супутник.",
                image: "images/makemake.jpg",
                symbol: "🪐"
            },
            "Эрида": {
                name: "Ерида",
                short: "Дуже далекий карликовий світ розсіяного диска.",
                description: "Ерида розташована у дуже далекій області Сонячної системи, пов'язаній із розсіяним диском. За розміром вона близька до Плутона. Ерида має відомий супутник Дисномію.",
                image: "images/eris.jpg",
                symbol: "🪐"
            }
        }
    },

    bg: {
        name: "Български",
        title: "🪐 Планети джуджета",
        subtitle: "Малките светове на Слънчевата система.",
        back: "← Космическо приключение",
        sectionTitle: "🌌 Известни планети джуджета",
        sectionDescription: "Изследвай необичайните светове на Слънчевата система.",
        explore: "🔭 Изследвай",
        close: "Затвори",
        footer: "🌌 Космическо приключение на Папирус © 2026",

        planets: {
            "Плутон": {
                name: "Плутон",
                short: "Известен свят джудже в покрайнините на Слънчевата система.",
                description: "Плутон се намира в пояса на Кайпер отвъд орбитата на Нептун. Състои се от смес от скални материали и ледове. По повърхността му са открити азотен, метанов и воден лед. Плутон има пет известни спътника, най-големият от които е Харон.",
                image: "images/pluto.jpg",
                symbol: "♇"
            },
            "Церера": {
                name: "Церера",
                short: "Най-големият обект в главния астероиден пояс.",
                description: "Церера се намира в главния астероиден пояс между орбитите на Марс и Юпитер. Тя е единствената официално призната планета джудже във вътрешната част на Слънчевата система. Церера е богата на скален материал и лед.",
                image: "images/ceres.jpg",
                symbol: "⚳"
            },
            "Хаумеа": {
                name: "Хаумеа",
                short: "Бързо въртящ се леден свят от пояса на Кайпер.",
                description: "Хаумеа се намира в пояса на Кайпер отвъд орбитата на Нептун. Тя се върти необичайно бързо и затова има издължена форма. Хаумеа има два известни спътника и собствена пръстенова система.",
                image: "images/Haumea.jpg",
                symbol: "🪐"
            },
            "Макемаке": {
                name: "Макемаке",
                short: "Студен леден свят отвъд орбитата на Нептун.",
                description: "Макемаке е голям обект от пояса на Кайпер, разположен далеч отвъд орбитата на Нептун. Повърхността му е покрита с много замръзнали летливи вещества, включително метан. Макемаке има един известен спътник.",
                image: "images/makemake.jpg",
                symbol: "🪐"
            },
            "Эрида": {
                name: "Ерида",
                short: "Много далечен свят джудже от разсеяния диск.",
                description: "Ерида се намира в много далечна област на Слънчевата система, свързана с разсеяния диск. По размер е близка до Плутон. Ерида има известен спътник Дисномия.",
                image: "images/eris.jpg",
                symbol: "🪐"
            }
        }
    },

    mn: {
        name: "Монгол",
        title: "🪐 Одой гарагууд",
        subtitle: "Нарны аймгийн жижиг ертөнцүүд.",
        back: "← Сансрын адал явдал",
        sectionTitle: "🌌 Мэдэгдэж буй одой гарагууд",
        sectionDescription: "Нарны аймгийн ер бусын ертөнцүүдийг судлаарай.",
        explore: "🔭 Судлах",
        close: "Хаах",
        footer: "🌌 Папирусын сансрын адал явдал © 2026",

        planets: {
            "Плутон": {
                name: "Плутон",
                short: "Нарны аймгийн захад орших алдартай одой ертөнц.",
                description: "Плутон нь Далайн вангаас цааш орших Койперын бүсэд байрладаг. Энэ нь чулуун материал болон мөсний холимогоос тогтоно. Гадарга дээр нь азот, метан болон усны мөс илэрсэн. Плутон таван мэдэгдэж буй дагуултай бөгөөд хамгийн том нь Харон юм.",
                image: "images/pluto.jpg",
                symbol: "♇"
            },
            "Церера": {
                name: "Церера",
                short: "Солирын үндсэн бүсийн хамгийн том биет.",
                description: "Церера нь Ангараг болон Бархасбадийн тойргийн хоорондох солирын үндсэн бүсэд оршдог. Энэ нь Нарны аймгийн дотоод хэсэгт албан ёсоор хүлээн зөвшөөрөгдсөн цорын ганц одой гараг юм. Церера чулуун материал болон мөсөөр баялаг.",
                image: "images/ceres.jpg",
                symbol: "⚳"
            },
            "Хаумеа": {
                name: "Хаумеа",
                short: "Койперын бүсийн хурдан эргэдэг мөсөн ертөнц.",
                description: "Хаумеа нь Далайн вангаас цааш орших Койперын бүсэд байдаг. Маш хурдан эргэдэг тул сунасан хэлбэртэй. Хаумеа хоёр мэдэгдэж буй дагуул болон өөрийн цагирагийн системтэй.",
                image: "images/Haumea.jpg",
                symbol: "🪐"
            },
            "Макемаке": {
                name: "Макемаке",
                short: "Далайн вангаас цааш орших хүйтэн мөсөн ертөнц.",
                description: "Макемаке нь Далайн вангаас хол зайд орших Койперын бүсийн том биет юм. Гадарга нь метан зэрэг хөлдсөн дэгдэмхий бодисоор бүрхэгдсэн байдаг. Макемаке нэг мэдэгдэж буй дагуултай.",
                image: "images/makemake.jpg",
                symbol: "🪐"
            },
            "Эрида": {
                name: "Эрида",
                short: "Тархсан дискийн маш алслагдсан одой ертөнц.",
                description: "Эрида нь тархсан дисктэй холбоотой Нарны аймгийн маш алслагдсан бүсэд оршдог. Хэмжээгээрээ Плутонтой ойролцоо. Эрида нь Дисномиа нэртэй мэдэгдэж буй дагуултай.",
                image: "images/eris.jpg",
                symbol: "🪐"
            }
        }
    }

};


/* =========================================
   ПЕРЕВОД НАЗВАНИЙ
========================================= */

function getPlanetData(originalName) {

    const language =
        dwarfTranslations[currentLanguage] ||
        dwarfTranslations.ru;

    return (
        language.planets[originalName] ||
        dwarfTranslations.ru.planets[originalName]
    );
}


/* =========================================
   ОБНОВЛЕНИЕ СТРАНИЦЫ
========================================= */

function updatePage() {

    const language =
        dwarfTranslations[currentLanguage] ||
        dwarfTranslations.ru;


    document.documentElement.lang =
        currentLanguage;

    document.title =
        language.title;


    const title =
        document.getElementById("pageTitle");

    const subtitle =
        document.getElementById("pageSubtitle");

    const back =
        document.getElementById("backLink");

    const sectionTitle =
        document.getElementById("sectionTitle");

    const sectionDescription =
        document.getElementById("sectionDescription");

    const footer =
        document.getElementById("footerText");

    const currentLanguageName =
        document.getElementById(
            "currentLanguageName"
        );


    if (title) {
        title.textContent =
            language.title;
    }

    if (subtitle) {
        subtitle.textContent =
            language.subtitle;
    }

    if (back) {
        back.textContent =
            language.back;
    }

    if (sectionTitle) {
        sectionTitle.textContent =
            language.sectionTitle;
    }

    if (sectionDescription) {
        sectionDescription.textContent =
            language.sectionDescription;
    }

    if (footer) {
        footer.textContent =
            language.footer;
    }

    if (currentLanguageName) {
        currentLanguageName.textContent =
            language.name;
    }

    const modalClose =
        document.querySelector(".modal-close");

    if (modalClose) {
        modalClose.setAttribute(
            "aria-label",
            language.close
        );
    }


    const planets =
        [
            "Плутон",
            "Церера",
            "Хаумеа",
            "Макемаке",
            "Эрида"
        ];


    planets.forEach(
        originalName => {

            const data =
                getPlanetData(originalName);

            if (!data) {
                return;
            }


            const card =
                document.querySelector(
                    `[data-planet="${originalName}"]`
                );

            if (!card) {
                return;
            }


            const cardContainer =
                card.closest(".dwarf-card");


            const heading =
                cardContainer
                    ?.querySelector("h3");


            const paragraph =
                cardContainer
                    ?.querySelector("p");


            const button =
                cardContainer
                    ?.querySelector(".explore-button");

            const image =
                cardContainer
                    ?.querySelector(".planet-image img");


            if (heading) {
                heading.textContent =
                    data.name;
            }

            if (paragraph) {
                paragraph.textContent =
                    data.short;
            }

            if (button) {
                button.textContent =
                    language.explore;
            }

            if (image) {
                image.alt =
                    data.name;
            }

        }
    );


    updateModalLanguage();
}


/* =========================================
   МОДАЛЬНОЕ ОКНО
========================================= */

function openDwarfModal(originalName) {
    console.log("НОВАЯ ВЕРСИЯ OPEN DWARF");

    currentDwarfPlanet =
        originalName;


    const data =
        getPlanetData(originalName);


    const modal =
        document.getElementById("dwarfModal");

    const image =
        document.getElementById("modalImage");

    const title =
        document.getElementById("modalTitle");

    const description =
        document.getElementById("modalDescription");

    const symbol =
        document.getElementById("modalSymbol");


    if (!data || !modal) {
        return;
    }


if (image) {
    image.src = data.image;
    image.alt = data.name;
}


    if (title) {
        title.textContent =
            data.name;
    }


    if (description) {
        description.textContent =
            data.description;
    }


    if (symbol) {
        symbol.textContent =
            data.symbol;
    }


    modal.classList.add("open");

    document.body.style.overflow =
        "hidden";
}


/* =========================================
   ОБНОВЛЕНИЕ ОТКРЫТОГО ОКНА
========================================= */

function updateModalLanguage() {

    if (!currentDwarfPlanet) {
        return;
    }


    const modal =
        document.getElementById("dwarfModal");


    if (!modal ||
        !modal.classList.contains("open")) {

        return;
    }


    const data =
        getPlanetData(currentDwarfPlanet);


    if (!data) {
        return;
    }


    const image =
        document.getElementById("modalImage");

    const title =
        document.getElementById("modalTitle");

    const description =
        document.getElementById("modalDescription");

    const symbol =
        document.getElementById("modalSymbol");


    if (image) {
        image.src =
            data.image;

        image.alt =
            data.name;
    }

    if (title) {
        title.textContent =
            data.name;
    }

    if (description) {
        description.textContent =
            data.description;
    }

    if (symbol) {
        symbol.textContent =
            data.symbol;
    }

}


/* =========================================
   ЗАКРЫТИЕ
========================================= */

function closeDwarfModal() {

    const modal =
        document.getElementById("dwarfModal");


    if (modal) {
        modal.classList.remove("open");
    }


    document.body.style.overflow =
        "";


    currentDwarfPlanet =
        null;
}


/* =========================================
   ЯЗЫК
========================================= */

function changeLanguage(language) {

    if (!dwarfTranslations[language]) {
        return;
    }


    currentLanguage =
        language;


    localStorage.setItem(
        "siteLanguage",
        language
    );


    updatePage();


    const dropdown =
        document.getElementById(
            "languageDropdown"
        );


    if (dropdown) {
        dropdown.classList.remove("open");
    }
}


/* =========================================
   МЕНЮ ЯЗЫКОВ
========================================= */

function toggleLanguageMenu() {

    const dropdown =
        document.getElementById(
            "languageDropdown"
        );


    if (dropdown) {
        dropdown.classList.toggle("open");
    }

}


/* =========================================
   ЗАКРЫТИЕ МЕНЮ ПРИ КЛИКЕ СНАРУЖИ
========================================= */

document.addEventListener(
    "click",
    function (event) {

        const menu =
            document.querySelector(
                ".language-menu"
            );

        const dropdown =
            document.getElementById(
                "languageDropdown"
            );


        if (!menu || !dropdown) {
            return;
        }


        if (!menu.contains(event.target)) {

            dropdown.classList.remove(
                "open"
            );

        }

    }
);


/* =========================================
   ЗАКРЫТИЕ MODAL
========================================= */

document.addEventListener(
    "click",
    function (event) {

        const modal =
            document.getElementById(
                "dwarfModal"
            );


        if (
            modal &&
            event.target === modal
        ) {

            closeDwarfModal();

        }

    }
);


/* =========================================
   ESC
========================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeDwarfModal();

        }

    }
);


/* =========================================
   ЗАПУСК
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (
            !dwarfTranslations[
                currentLanguage
            ]
        ) {

            currentLanguage =
                "ru";

        }


        updatePage();

    }
);