const GARDEN_STORAGE_KEYS = {
    lang: "siteLanguage",
    theme: "siteHalloweenTheme",
    lanterns: "kingerGardenLanterns",
    quoteIndex: "kingerGardenQuoteIndex",
    tipCategory: "kingerGardenTipCategory",
    tipIndex: "kingerGardenTipIndex"
};

const gardenTranslations = {
    ru: {
        pageTitle: "♛ Сад Королёра ♛",
        backHome: "← На главную",
        themeOn: "🎃 Хэллоуин: ВКЛ",
        themeOff: "🎃 Тема Хэллоуина",
        subtitle: "Тихая орбитальная оранжерея теней, звёздной пыли и мягкого света",
        counterLabel: "Зажжено огоньков в саду:",
        introTitle: "Добро пожаловать под купол тишины",
        introText: "Здесь растёт то, что не любит суеты. Нажимай на космические растения, чтобы зажигать или приглушать их тихое сияние.",
        stateLit: "Тихо светится",
        stateDim: "Дремлет в тени",
        btnDim: "Приглушить свет",
        btnLit: "Зажечь огонёк",
        notesTitle: "Записки Королёра",
        nextQuote: "Следующая мысль Королёра ✦",
        tipsTitle: "Советы от Королёра",
        nextTip: "Следующий совет ✦",
        catAll: "Все",
        catAstronauts: "🚀 Космонавтам",
        catProgrammers: "💻 Программистам",
        catGardeners: "🌱 Искателям",
        footer: "♛ Сад Королёра • Космическое приключение имени Папайруса © 2026",
        plants: {
            moonbell: {
                name: "Лунный колокольчик",
                desc: "Хрупкий цветок из ледяной пыли. В полумраке звенит почти неслышно и освещает дорожку.",
                orbit: "Орбита: Тень Луны"
            },
            crownfern: {
                name: "Корона-папоротник",
                desc: "Складывает резные листья в форму шахматной короны, когда вокруг спокойно и никто не шумит.",
                orbit: "Орбита: Кольца Сатурна"
            },
            mistpumpkin: {
                name: "Туманная тыква-фонарь",
                desc: "Хранит тёплый янтарный уголёк внутри. В хэллоуинскую ночь светит особенно загадочно.",
                orbit: "Орбита: Пояс Койпера"
            }
        },
        quotes: [
            "«Если в космосе слишком темно — это ещё не повод терять корону. Иногда достаточно одного маленького огонька.»",
            "«Растения на орбите никуда не торопятся. Нам тоже иногда полезно просто постоять и посмотреть на звёзды.»",
            "«Я пересчитал все кометы дважды… хотя, кажется, третья была просто светящимся лепестком.»"
        ],
        halloweenQuotes: [
            "«В хэллоуинскую ночь тыква-фонарь шепчет секреты туманностей. Главное — не уронить её в чёрную дыру.»",
            "«Тёмный купол сегодня особенно уютен. Все огоньки в саду держат строй, как настоящие фигуры на доске.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "Перед выходом в открытый космос проверь скафандр, кислород и то, не оставил ли корону на соседнем стуле."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "В невесомости крошки и заметки улетают быстрее, чем кажется — крепи важное на липучку или держи поближе."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "Не смотри прямо в яркое солнце без защитного фильтра — даже в космической оранжерее глазам нужен бережный свет."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "Когда проходишь мимо шлюза, притормози на пару секунд: спешка в космосе редко бывает полезной."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистам",
                    text: "Если баг не сдаётся полчаса — сделай шаг назад, перечитай условие и проверь, не перезаписывается ли переменная где-то ниже."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистам",
                    text: "Меняй понемногу и проверяй сразу: маленькие аккуратные шаги всегда спасают от ночной археологии по коду."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистам",
                    text: "Если функция стала слишком длинной, разбей её на понятные куски — так легче найти и ошибку, и лишнюю сложность."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистам",
                    text: "Сохраняй рабочую версию перед смелым экспериментом: спокойный откат лучше паники в полночь."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Искателям",
                    text: "Даже самому тихому саду нужен свой фонарик. Не обязательно светить на всю галактику — хватит мягкого тепла рядом."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Искателям",
                    text: "Не все ростки раскрываются мгновенно: иногда достаточно просто полить их вниманием и дать время."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Искателям",
                    text: "Заглядывай в тихие уголки без цели что-то починить — иногда самая полезная находка это передышка."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Хэллоуин • Искателям",
                    text: "Когда включается сумеречная тема, оранжерея становится тише: прислушайся, вдруг тыква-фонарь подскажет новую идею."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Хэллоуин • Космонавтам",
                    text: "В тёмную ночь у шлюза держи фонарик включённым — тени у купола любят притворяться загадочными фигурами."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Хэллоуин • Программистам",
                    text: "Если код в сумеречном режиме ведёт себя как привидение, проверь консоль и область видимости — призраки обычно прячутся там."
                }
            ]
    },
    kk: {
        pageTitle: "♛ Патшашының бағы ♛",
        backHome: "← Басты бетке",
        themeOn: "🎃 Хэллоуин: ҚОСУЛЫ",
        themeOff: "🎃 Хэллоуин тақырыбы",
        subtitle: "Көлеңкелер, жұлдыз шаңы және жұмсақ жарықтың тыныш орбиталық жылыжайы",
        counterLabel: "Бақта жағылған шамдар:",
        introTitle: "Тыныштық күмбезіне қош келдіңіз",
        introText: "Мұнда асығыстықты ұнатпайтын өсімдіктер өседі. Жұмсақ сәулесін жағу немесе бәсеңдету үшін ғарыштық өсімдіктерді басыңыз.",
        stateLit: "Жайлап жарқырайды",
        stateDim: "Көлеңкеде қалғиды",
        btnDim: "Жарықты бәсеңдету",
        btnLit: "Шамды жағу",
        notesTitle: "Патшашының жазбалары",
        nextQuote: "Келесі ой ✦",
        tipsTitle: "Патшашының кеңестері",
        nextTip: "Келесі кеңес ✦",
        catAll: "Барлығы",
        catAstronauts: "🚀 Ғарышкерлерге",
        catProgrammers: "💻 Бағдарламашыларға",
        catGardeners: "🌱 Іздеушілерге",
        footer: "♛ Патшашының бағы • Папайрус атындағы ғарыштық саяхат © 2026",
        plants: {
            moonbell: {
                name: "Ай қоңыраугүлі",
                desc: "Мұз шаңынан жаралған нәзік гүл. Көлеңкеде сыңғырлап, соқпаққа жұмсақ жарық түсіреді.",
                orbit: "Орбита: Ай көлеңкесі"
            },
            crownfern: {
                name: "Тәж-қырыққұлақ",
                desc: "Айнала тыныш болғанда өрнекті жапырақтарын шахмат тәжі пішініне келтіреді.",
                orbit: "Орбита: Сатурн сақиналары"
            },
            mistpumpkin: {
                name: "Тұманды асқабақ-шам",
                desc: "Ішінде жылы кәріптас шоғын сақтайды. Хэллоуин түнінде ерекше жұмбақ жарқырайды.",
                orbit: "Орбита: Койпер белдеуі"
            }
        },
        quotes: [
            "«Ғарыш тым қараңғы болса да, тәжді жоғалтуға себеп жоқ. Кейде бір кішкентай шам жеткілікті.»",
            "«Орбитадағы өсімдіктер ешқайда асықпайды. Бізге де кейде жұлдыздарға қарап тұру пайдалы.»",
            "«Мен барлық кометаларды екі рет санадым… бірақ үшіншісі жай ғана жарқыраған күлте сияқты.»"
        ],
        halloweenQuotes: [
            "«Хэллоуин түнінде асқабақ-шам тұмандықтардың құпиясын сыбырлайды.»",
            "«Бүгін қараңғы күмбез ерекше жайлы. Бақтағы барлық шамдар сап түзеп тұр.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Ғарышкерлерге",
                    text: "Ашық ғарышқа шығар алдында скафандрды, оттегін және тәжді орнында қалдырғаныңызды тексеріңіз."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Ғарышкерлерге",
                    text: "Салмақсыздықта үгінділер мен жазбалар ойлағаннан да тез ұшып кетеді — маңыздысын жақын ұстаңыз немесе бекітіңіз."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Ғарышкерлерге",
                    text: "Жарқын күнге қорғаныс сүзгісінсіз тіке қарамаңыз — ғарыштық жылыжайда да көзге жұмсақ жарық керек."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Ғарышкерлерге",
                    text: "Шлюз жанынан өткенде бір сәт баяулаңыз: ғарыштағы асығыстық сирек пайда әкеледі."
                },
                {
                    cat: "programmers",
                    tag: "💻 Бағдарламашыларға",
                    text: "Қате табылмаса, сәл кідіріп, шартты қайта оқып, айнымалының төменде қайта жазылмағанын тексеріңіз."
                },
                {
                    cat: "programmers",
                    tag: "💻 Бағдарламашыларға",
                    text: "Аз-аздан өзгертіп, бірден тексеріңіз: ұқыпты қадамдар түнгі код қазудан әрқашан құтқарады."
                },
                {
                    cat: "programmers",
                    tag: "💻 Бағдарламашыларға",
                    text: "Функция тым ұзарып кетсе, оны түсінікті бөліктерге бөліңіз — қатені де, артық күрделілікті де табу оңай болады."
                },
                {
                    cat: "programmers",
                    tag: "💻 Бағдарламашыларға",
                    text: "Батыл тәжірибе алдында жұмыс істейтін нұсқаны сақтап қойыңыз: түн ортасында сабырлы қайтару дүрбелеңнен артық."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Іздеушілерге",
                    text: "Ең тыныш баққа да өз шамы қажет. Бүкіл галактикаға шашу шарт емес, жанындағы жұмсақ жылу да жетеді."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Іздеушілерге",
                    text: "Барлық өскін бірден ашыла бермейді: кейде оларға назар аударып, уақыт берсеңіз жеткілікті."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Іздеушілерге",
                    text: "Бір нәрсені жөндеу мақсатынсыз тыныш бұрыштарға бас сұғыңыз — ең пайдалы олжа кейде жай ғана тынығу."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Хэллоуин • Іздеушілерге",
                    text: "Ымырт тақырыбы қосылғанда жылыжай тыныштала түседі — құлақ түріңіз, бәлкім асқабақ-шам жаңа ой айтар."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Хэллоуин • Ғарышкерлерге",
                    text: "Қараңғы түнде шлюз маңында шамыңызды қосулы ұстаңыз — күмбез жанындағы көлеңкелер жұмбақ пішінге ұқсағанды жақсы көреді."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Хэллоуин • Бағдарламашыларға",
                    text: "Ымырт режимінде код елес сияқты мінез көрсетсе, консоль мен көріну аймағын тексеріңіз — елестер көбіне сол жерде тығылады."
                }
            ]
    },
    cs: {
        pageTitle: "♛ Kingerova zahrada ♛",
        backHome: "← Na hlavní stránku",
        themeOn: "🎃 Halloween: ZAP",
        themeOff: "🎃 Halloweenské téma",
        subtitle: "Tichý orbitální skleník stínů, hvězdného prachu a jemného světla",
        counterLabel: "Rozsvícená světýlka v zahradě:",
        introTitle: "Vítejte pod kupolí ticha",
        introText: "Roste tu vše, co nemá rádo spěch. Klikněte na vesmírné rostliny a rozsviťte nebo ztlumte jejich záři.",
        stateLit: "Tiše září",
        stateDim: "Dříme ve stínu",
        btnDim: "Ztlumit světlo",
        btnLit: "Rozsvítit světýlko",
        notesTitle: "Kingerovy poznámky",
        nextQuote: "Další Kingerova myšlenka ✦",
        tipsTitle: "Kingerovy rady",
        nextTip: "Další rada ✦",
        catAll: "Vše",
        catAstronauts: "🚀 Astronautům",
        catProgrammers: "💻 Programátorům",
        catGardeners: "🌱 Hledačům",
        footer: "♛ Kingerova zahrada • Vesmírné dobrodružství Papyrusa © 2026",
        plants: {
            moonbell: {
                name: "Měsíční zvonek",
                desc: "Křehký květ z ledového prachu. V přítmí tiše zvoní a osvětluje pěšinu.",
                orbit: "Oběžná dráha: Stín Měsíce"
            },
            crownfern: {
                name: "Korunní kapradina",
                desc: "Skládá listy do tvaru šachové koruny, když je kolem klid a ticho.",
                orbit: "Oběžná dráha: Prstence Saturnu"
            },
            mistpumpkin: {
                name: "Mlhavá dýňová lucerna",
                desc: "Uchovává uvnitř teplý jantarový uhlík. O halloweenské noci září obzvlášť tajemně.",
                orbit: "Oběžná dráha: Kuiperův pás"
            }
        },
        quotes: [
            "„I když je ve vesmíru tma, není důvod ztrácet korunu. Někdy stačí jediné malé světýlko.“",
            "„Rostliny na oběžné dráze nikam nespěchají. I nám občas prospěje jen pozorovat hvězdy.“",
            "„Spočítal jsem všechny komety dvakrát… i když ta třetí byl asi jen svítící okvětní lístek.“"
        ],
        halloweenQuotes: [
            "„O halloweenské noci šeptá dýňová lucerna tajemství mlhovin.“",
            "„Tmavá kupole je dnes obzvlášť útulná. Všechna světýlka drží stráž jako figurky na šachovnici.“"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautům",
                    text: "Před výstupem do volného prostoru zkontroluj skafandr, kyslík i to, zda koruna nezůstala na židli."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautům",
                    text: "Ve stavu beztíže odletí drobky i poznámky rychleji, než se zdá — důležité věci si připevni nebo měj po ruce."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautům",
                    text: "Nedívej se přímo do jasného slunce bez ochranného filtru — i ve vesmírném skleníku potřebují oči jemné světlo."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautům",
                    text: "Když procházíš kolem přechodové komory, na vteřinu zpomal: spěch ve vesmíru se málokdy vyplatí."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programátorům",
                    text: "Když chyba vzdoruje, udělej krok zpět, přečti si zadání a ověř, zda se proměnná nepřepisuje o kus níž."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programátorům",
                    text: "Měň po malých částech a hned ověřuj: opatrné kroky tě vždy zachrání před nočním pátráním v kódu."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programátorům",
                    text: "Když je funkce příliš dlouhá, rozdělit ji na srozumitelné části pomůže najít chybu i zbytečnou složitost."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programátorům",
                    text: "Před odvážným experimentem si ulož funkční verzi: klidný návrat je lepší než půlnoční panika."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Hledačům",
                    text: "I tichá zahrada potřebuje vlastní lucernu. Nemusíš rozzářit celou galaxii, stačí jemné teplo nablízku."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Hledačům",
                    text: "Ne všechny výhonky se otevřou hned: někdy stačí věnovat jim pozornost a dát jim čas."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Hledačům",
                    text: "Zajdi do tichých koutů bez snahy hned něco opravovat — občas je nejlepším nálezem krátký oddech."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Hledačům",
                    text: "Když se zapne šerý motiv, skleník ztichne — zaposlouchej se, třeba dýňová lucerna poradí nový nápad."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronautům",
                    text: "V tmavé noci u přechodové komory nech svítilnu zapnutou — stíny u kupole se rády tváří tajemně."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programátorům",
                    text: "Když se kód v šerém režimu chová jako duch, zkontroluj konzoli a platnost proměnných — tam se schovává nejčastěji."
                }
            ]
    },
    en: {
        pageTitle: "♛ Kinger's Garden ♛",
        backHome: "← Back to Home",
        themeOn: "🎃 Halloween: ON",
        themeOff: "🎃 Halloween Theme",
        subtitle: "A quiet orbital conservatory of shadows, stardust, and gentle light",
        counterLabel: "Lanterns lit in the garden:",
        introTitle: "Welcome beneath the dome of quiet",
        introText: "Everything growing here dislikes rushing. Click the cosmic plants to kindle or soften their gentle glow.",
        stateLit: "Softly glowing",
        stateDim: "Resting in shadow",
        btnDim: "Dim the light",
        btnLit: "Light a lantern",
        notesTitle: "Kinger's Field Notes",
        nextQuote: "Next thought from Kinger ✦",
        tipsTitle: "Tips from Kinger",
        nextTip: "Next tip ✦",
        catAll: "All",
        catAstronauts: "🚀 Astronauts",
        catProgrammers: "💻 Programmers",
        catGardeners: "🌱 Wanderers",
        footer: "♛ Kinger's Garden • Papyrus Space Adventure © 2026",
        plants: {
            moonbell: {
                name: "Lunar Bellflower",
                desc: "A delicate blossom of ice dust. In twilight it chimes softly and lights the garden path.",
                orbit: "Orbit: Shadow of the Moon"
            },
            crownfern: {
                name: "Crown Fern",
                desc: "Folds its fronds into the shape of a chess crown whenever the greenhouse is peaceful.",
                orbit: "Orbit: Rings of Saturn"
            },
            mistpumpkin: {
                name: "Nebula Lantern Pumpkin",
                desc: "Holds a warm amber ember inside. On Halloween night it glows with extra mystery.",
                orbit: "Orbit: Kuiper Belt"
            }
        },
        quotes: [
            "“Even when space feels too dark, that's no reason to lose your crown. Sometimes one tiny lantern is enough.”",
            "“Orbital plants never hurry anywhere. Watching the stars quietly for a while is good for us too.”",
            "“I counted every comet twice… though I suspect the third one was just a glowing petal.”"
        ],
        halloweenQuotes: [
            "“On Halloween night, the lantern pumpkin whispers secrets of distant nebulae.”",
            "“The dark dome feels extra cozy tonight. Every light in the garden stands ready like chess pieces.”"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauts",
                    text: "Before stepping into open space, check your suit, oxygen, and make sure you didn't leave your crown on a chair."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauts",
                    text: "In zero gravity, crumbs and notes drift away faster than you'd think—secure important things or keep them close."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauts",
                    text: "Don't stare straight into bright sunlight without a visor filter—even in an orbital conservatory, your eyes need gentle light."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauts",
                    text: "Pause for a moment near the airlock: rushing in space rarely helps anything go smoother."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmers",
                    text: "When a bug refuses to budge, step back, re-read the logic, and check if a variable gets overwritten lower down."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmers",
                    text: "Change a little at a time and test right away: small careful steps save you from midnight code archaeology."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmers",
                    text: "If a function grows too long, break it into clear pieces—it's easier to spot bugs and extra complexity that way."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmers",
                    text: "Save a working snapshot before a bold experiment: a calm rollback beats midnight panic."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Wanderers",
                    text: "Even a quiet garden needs its own lantern. You don't have to light up the whole galaxy—a gentle glow nearby helps."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Wanderers",
                    text: "Not every sprout opens all at once: sometimes giving it quiet attention and time is all it needs."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Wanderers",
                    text: "Visit quiet corners without trying to fix anything—sometimes the best discovery is a simple breather."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Wanderers",
                    text: "When the twilight theme is on, the conservatory grows stiller—listen closely, the lantern pumpkin might spark an idea."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronauts",
                    text: "On a dark night near the airlock, keep your flashlight handy—shadows by the dome love playing mysterious shapes."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programmers",
                    text: "If your code acts like a ghost in twilight mode, check the console and variable scope—that's where phantoms hide."
                }
            ]
    },
    de: {
        pageTitle: "♛ Kingers Garten ♛",
        backHome: "← Zur Startseite",
        themeOn: "🎃 Halloween: AN",
        themeOff: "🎃 Halloween-Design",
        subtitle: "Ein ruhiges Orbitalgewächshaus aus Schatten, Sternenstaub und sanftem Licht",
        counterLabel: "Entzündete Lichter im Garten:",
        introTitle: "Willkommen unter der Kuppel der Stille",
        introText: "Hier wächst alles, was keine Eile mag. Klicke auf die kosmischen Pflanzen, um ihr Leuchten zu entfachen oder zu dämpfen.",
        stateLit: "Leuchtet sanft",
        stateDim: "Schlummert im Schatten",
        btnDim: "Licht dämpfen",
        btnLit: "Licht entzünden",
        notesTitle: "Kingers Notizen",
        nextQuote: "Nächster Gedanke von Kinger ✦",
        tipsTitle: "Tipps von Kinger",
        nextTip: "Nächster Tipp ✦",
        catAll: "Alle",
        catAstronauts: "🚀 Astronauten",
        catProgrammers: "💻 Programmierer",
        catGardeners: "🌱 Entdecker",
        footer: "♛ Kingers Garten • Papyrus' Weltraumabenteuer © 2026",
        plants: {
            moonbell: {
                name: "Mondglockenblume",
                desc: "Eine zarte Blüte aus Eisstaub. Im Halbdunkel klingt sie leise und erhellt den Pfad.",
                orbit: "Umlaufbahn: Schatten des Mondes"
            },
            crownfern: {
                name: "Kronenfarn",
                desc: "Faltet seine Wedel zur Form einer Schachkrone, wenn rundherum Ruhe einkehrt.",
                orbit: "Umlaufbahn: Ringe des Saturn"
            },
            mistpumpkin: {
                name: "Nebel-Kürbislaterne",
                desc: "Bewahrt eine warme Bernsteinglut im Inneren. In der Halloweennacht leuchtet sie besonders geheimnisvoll.",
                orbit: "Umlaufbahn: Kuipergürtel"
            }
        },
        quotes: [
            "„Selbst wenn der Weltraum zu dunkel wirkt, verliert man deswegen nicht seine Krone. Manchmal genügt ein kleines Licht.“",
            "„Pflanzen im Orbit haben es nie eilig. Ab und zu tut es gut, einfach nur die Sterne zu betrachten.“",
            "„Ich habe alle Kometen zweimal gezählt… wobei der dritte wohl nur ein leuchtendes Blütenblatt war.“"
        ],
        halloweenQuotes: [
            "„In der Halloweennacht flüstert die Kürbislaterne Geheimnisse ferner Nebel.“",
            "„Die dunkle Kuppel ist heute besonders gemütlich. Alle Lichter stehen bereit wie Figuren auf dem Brett.“"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "Prüfe vor dem Weltraumspaziergang Anzug, Sauerstoff und ob deine Krone nicht auf einem Stuhl liegen blieb."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "In der Schwerelosigkeit treiben Krümel und Notizen schneller fort als gedacht – halte Wichtiges fest oder griffbereit."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "Blicke nicht ohne Schutzfilter direkt in helles Licht – auch im Weltraumgewächshaus brauchen Augen sanftes Licht."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "Halte an der Schleuse kurz inne: Hektik im All hilft selten weiter."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmierer",
                    text: "Wenn ein Fehler bleibt, tritt einen Schritt zurück, lies die Logik neu und prüfe, ob ein Wert weiter unten überschrieben wird."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmierer",
                    text: "Ändere immer nur wenig und teste sofort: kleine saubere Schritte ersparen nächtliche Spurensuche im Code."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmierer",
                    text: "Wird eine Funktion zu lang, teile sie in klare Abschnitte – so fallen Fehler und unnötige Komplexität schneller auf."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmierer",
                    text: "Sichere vor einem mutigen Experiment einen funktionierenden Stand: ein ruhiges Zurücksetzen ist besser als Mitternachtspanik."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Entdecker",
                    text: "Auch ein stiller Garten braucht eine Laterne. Du musst nicht die ganze Galaxie erhellen – ein sanftes Licht reicht."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Entdecker",
                    text: "Nicht jeder Trieb öffnet sich sofort: manchmal reicht es, ihm Aufmerksamkeit und Zeit zu schenken."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Entdecker",
                    text: "Schau in ruhige Ecken, ohne gleich etwas reparieren zu wollen – manchmal ist eine kleine Pause der beste Fund."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Entdecker",
                    text: "Mit dem Dämmerungsthema wird es im Gewächshaus noch ruhiger – vielleicht flüstert die Kürbislaterne eine Idee."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronauten",
                    text: "Lass an der Schleuse in dunkler Nacht dein Licht an – Schatten an der Kuppel wirken schnell geheimnisvoll."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programmierer",
                    text: "Wenn sich dein Code im Dämmermodus wie ein Geist verhält, prüfe Konsole und Gültigkeitsbereich – dort verstecken sie sich."
                }
            ]
    },
    fr: {
        pageTitle: "♛ Jardin de Kinger ♛",
        backHome: "← Accueil",
        themeOn: "🎃 Halloween : ACTIVÉ",
        themeOff: "🎃 Thème Halloween",
        subtitle: "Une serre orbitale paisible d'ombres, de poussière d'étoiles et de lumière douce",
        counterLabel: "Lueurs allumées dans le jardin :",
        introTitle: "Bienvenue sous le dôme du silence",
        introText: "Ici pousse tout ce qui n'aime pas la hâte. Clique sur les plantes cosmiques pour allumer ou apaiser leur lueur.",
        stateLit: "Brille doucement",
        stateDim: "Sommeille dans l'ombre",
        btnDim: "Tamiser la lumière",
        btnLit: "Allumer une lueur",
        notesTitle: "Notes de Kinger",
        nextQuote: "Pensée suivante de Kinger ✦",
        tipsTitle: "Conseils de Kinger",
        nextTip: "Conseil suivant ✦",
        catAll: "Tous",
        catAstronauts: "🚀 Astronautes",
        catProgrammers: "💻 Programmeurs",
        catGardeners: "🌱 Explorateurs",
        footer: "♛ Jardin de Kinger • L'aventure spatiale de Papyrus © 2026",
        plants: {
            moonbell: {
                name: "Clochette lunaire",
                desc: "Une fleur fragile née de la poussière de glace. Dans la pénombre, elle tinte doucement et éclaire le sentier.",
                orbit: "Orbite : Ombre de la Lune"
            },
            crownfern: {
                name: "Fougère-couronne",
                desc: "Replie ses feuilles en forme de couronne d'échecs lorsque le calme règne autour d'elle.",
                orbit: "Orbite : Anneaux de Saturne"
            },
            mistpumpkin: {
                name: "Citrouille-lanterne des nébuleuses",
                desc: "Garde une braise ambrée bien au chaud. La nuit d'Halloween, sa lueur devient encore plus mystérieuse.",
                orbit: "Orbite : Ceinture de Kuiper"
            }
        },
        quotes: [
            "« Même quand l'espace semble trop sombre, ce n'est pas une raison pour perdre sa couronne. Une petite lueur suffit parfois. »",
            "« Les plantes orbitales ne sont jamais pressées. Observer les étoiles en silence fait aussi du bien. »",
            "« J'ai compté toutes les comètes deux fois… même si la troisième n'était qu'un pétale lumineux. »"
        ],
        halloweenQuotes: [
            "« La nuit d'Halloween, la citrouille-lanterne murmure les secrets des nébuleuses. »",
            "« Le dôme sombre est particulièrement accueillant ce soir. Toutes les lumières veillent comme des pièces d'échecs. »"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautes",
                    text: "Avant de sortir dans l'espace, vérifie ta combinaison, l'oxygène et assure-toi de ne pas laisser ta couronne sur une chaise."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautes",
                    text: "En apesanteur, miettes et notes s'éloignent plus vite qu'on ne le croit — garde l'essentiel à portée ou attaché."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautes",
                    text: "Ne regarde pas directement le soleil éclatant sans filtre — même dans une serre orbitale, tes yeux aiment la douceur."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautes",
                    text: "Marque une courte pause près du sas : se précipiter dans l'espace est rarement utile."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Quand un bug résiste, prends du recul, relis ta logique et vérifie si une variable est écrasée plus bas."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Modifie petit à petit et teste aussitôt : des pas soignés évitent l'archéologie nocturne dans le code."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Si une fonction devient trop longue, découpe-la en blocs clairs — tu repéreras plus vite les bugs et la complexité inutile."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Sauvegarde une version stable avant une expérience audacieuse : revenir en arrière calmement vaut mieux que la panique."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Explorateurs",
                    text: "Même un jardin paisible a besoin de sa lanterne. Pas besoin d'éclairer toute la galaxie, une douce lueur suffit."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Explorateurs",
                    text: "Toutes les pousses ne s'ouvrent pas d'un coup : parfois il suffit de leur offrir de l'attention et du temps."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Explorateurs",
                    text: "Explore les coins calmes sans chercher à tout réparer — parfois la meilleure trouvaille est simplement de souffler."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Explorateurs",
                    text: "Avec le thème d'Halloween, la serre devient plus calme — écoute bien, la citrouille-lanterne a peut-être une idée."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronautes",
                    text: "Par nuit noire près du sas, garde ta lampe allumée — les ombres du dôme aiment prendre des formes mystérieuses."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programmeurs",
                    text: "Si ton code se comporte en fantôme en mode crépuscule, vérifie la console et la portée des variables."
                }
            ]
    },
    es: {
        pageTitle: "♛ Jardín de Kinger ♛",
        backHome: "← Volver al inicio",
        themeOn: "🎃 Halloween: SÍ",
        themeOff: "🎃 Tema de Halloween",
        subtitle: "Un tranquilo invernadero orbital de sombras, polvo estelar y luz suave",
        counterLabel: "Luces encendidas en el jardín:",
        introTitle: "Bienvenido bajo la cúpula del silencio",
        introText: "Aquí crece todo lo que detesta las prisas. Pulsa las plantas cósmicas para encender o suavizar su brillo.",
        stateLit: "Brilla suavemente",
        stateDim: "Duerme en la sombra",
        btnDim: "Atenuar la luz",
        btnLit: "Encender una luz",
        notesTitle: "Apuntes de Kinger",
        nextQuote: "Siguiente pensamiento de Kinger ✦",
        tipsTitle: "Consejos de Kinger",
        nextTip: "Siguiente consejo ✦",
        catAll: "Todos",
        catAstronauts: "🚀 Astronautas",
        catProgrammers: "💻 Programadores",
        catGardeners: "🌱 Exploradores",
        footer: "♛ Jardín de Kinger • Aventura espacial de Papyrus © 2026",
        plants: {
            moonbell: {
                name: "Campanilla lunar",
                desc: "Una flor delicada de polvo helado. En la penumbra suena muy bajito e ilumina el sendero.",
                orbit: "Órbita: Sombra de la Luna"
            },
            crownfern: {
                name: "Helecho corona",
                desc: "Pliega sus hojas formando una corona de ajedrez cuando todo está en calma.",
                orbit: "Órbita: Anillos de Saturno"
            },
            mistpumpkin: {
                name: "Calabaza-farol de nebulosa",
                desc: "Guarda una brasa cálida de ámbar en su interior. En la noche de Halloween brilla con un toque misterioso.",
                orbit: "Órbita: Cinturón de Kuiper"
            }
        },
        quotes: [
            "«Aunque el espacio parezca demasiado oscuro, no hay motivo para perder la corona. A veces basta una pequeña luz.»",
            "«Las plantas orbitales nunca tienen prisa. Mirar las estrellas en calma también nos sienta bien.»",
            "«Conté todos los cometas dos veces… aunque creo que el tercero era solo un pétalo brillante.»"
        ],
        halloweenQuotes: [
            "«En la noche de Halloween, la calabaza-farol susurra secretos de las nebulosas.»",
            "«La cúpula oscura hoy resulta especialmente acogedora. Todas las luces vigilan como piezas en el tablero.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautas",
                    text: "Antes de salir al espacio exterior, revisa el traje, el oxígeno y que no hayas dejado la corona en una silla."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautas",
                    text: "En ingravidez, las notas y migas se alejan más rápido de lo que parece: sujeta lo importante o tenlo cerca."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautas",
                    text: "No mires directo al sol intenso sin filtro protector; incluso en un invernadero orbital, la vista agradece la suavidad."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautas",
                    text: "Detente un segundo junto a la escotilla: correr en el espacio rara vez ayuda."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programadores",
                    text: "Si un error no cede, da un paso atrás, repasa la lógica y mira si alguna variable se sobrescribe más abajo."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programadores",
                    text: "Cambia poco a poco y prueba al instante: los pasos ordenados evitan excavar código a medianoche."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programadores",
                    text: "Si una función se hace muy larga, divídela en partes claras; así encontrarás antes los fallos y lo que sobre."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programadores",
                    text: "Guarda una versión que funcione antes de un experimento atrevido: volver atrás con calma es mejor que el apuro."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Exploradores",
                    text: "Hasta un jardín tranquilo necesita su farol. No hace falta iluminar toda la galaxia; basta un brillo suave."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Exploradores",
                    text: "No todos los brotes se abren al instante: a veces basta darles atención y algo de tiempo."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Exploradores",
                    text: "Pasa por rincones quietos sin intentar arreglar nada; a veces el mejor hallazgo es tomar aire."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Exploradores",
                    text: "Con el modo de Halloween el invernadero se vuelve más sereno: escucha, quizá la calabaza-farol tenga una idea."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronautas",
                    text: "En una noche oscura junto a la escotilla, mantén la linterna encendida: las sombras cerca de la cúpula engañan."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programadores",
                    text: "Si el código actúa como un fantasma en modo crepúsculo, revisa la consola y el alcance de las variables."
                }
            ]
    },
    it: {
        pageTitle: "♛ Giardino di Kinger ♛",
        backHome: "← Torna alla home",
        themeOn: "🎃 Halloween: ON",
        themeOff: "🎃 Tema di Halloween",
        subtitle: "Una serra orbitale silenziosa di ombre, polvere di stelle e luce soffusa",
        counterLabel: "Luci accese nel giardino:",
        introTitle: "Benvenuto sotto la cupola del silenzio",
        introText: "Qui cresce tutto ciò che non ama la fretta. Tocca le piante cosmiche per accendere o attenuare il loro bagliore.",
        stateLit: "Brilla dolcemente",
        stateDim: "Riposa nell'ombra",
        btnDim: "Attenua la luce",
        btnLit: "Accendi una luce",
        notesTitle: "Appunti di Kinger",
        nextQuote: "Prossimo pensiero di Kinger ✦",
        tipsTitle: "Consigli di Kinger",
        nextTip: "Prossimo consiglio ✦",
        catAll: "Tutti",
        catAstronauts: "🚀 Astronauti",
        catProgrammers: "💻 Programmatori",
        catGardeners: "🌱 Esploratori",
        footer: "♛ Giardino di Kinger • Avventura spaziale di Papyrus © 2026",
        plants: {
            moonbell: {
                name: "Campanula lunare",
                desc: "Un fiore fragile di polvere ghiacciata. Nella penombra tintinna piano e illumina il sentiero.",
                orbit: "Orbita: Ombra della Luna"
            },
            crownfern: {
                name: "Felce corona",
                desc: "Ripiega le fronde a forma di corona degli scacchi quando intorno regna la quiete.",
                orbit: "Orbita: Anelli di Saturno"
            },
            mistpumpkin: {
                name: "Zucca-lanterna nebulare",
                desc: "Custodisce una brace ambrata al suo interno. Nella notte di Halloween splende in modo misterioso.",
                orbit: "Orbita: Fascia di Kuiper"
            }
        },
        quotes: [
            "«Anche quando lo spazio sembra troppo buio, non è un buon motivo per perdere la corona. A volte basta una piccola luce.»",
            "«Le piante orbitali non hanno mai fretta. Anche a noi ogni tanto fa bene guardare le stelle in silenzio.»",
            "«Ho contato tutte le comete due volte… anche se la terza era probabilmente solo un petalo luminoso.»"
        ],
        halloweenQuotes: [
            "«Nella notte di Halloween la zucca-lanterna sussurra i segreti delle nebulose.»",
            "«La cupola scura stasera è particolarmente accogliente. Tutte le luci fanno la guardia come pezzi sulla scacchiera.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauti",
                    text: "Prima di uscire nello spazio, controlla tuta, ossigeno e di non aver lasciato la corona su una sedia."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauti",
                    text: "In assenza di gravità, appunti e briciole volano via più in fretta del previsto: tieni vicino ciò che conta."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauti",
                    text: "Non fissare la luce intensa senza filtro: anche in una serra orbitale gli occhi apprezzano una luce gentile."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauti",
                    text: "Fermati un attimo vicino al portello: avere fretta nello spazio aiuta di rado."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmatori",
                    text: "Quando un bug resiste, fai un passo indietro, rileggi la logica e verifica se una variabile viene sovrascritta."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmatori",
                    text: "Fai piccole modifiche e provale subito: passi ordinati ti salvano dalle ricerche notturne nel codice."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmatori",
                    text: "Se una funzione diventa troppo lunga, dividila in parti chiare: è più facile trovare errori e complessità superflua."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmatori",
                    text: "Salva una versione funzionante prima di un esperimento audace: tornare indietro con calma batte il panico."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Esploratori",
                    text: "Anche un giardino quieto ha bisogno della sua lanterna. Non serve illuminare l'intera galassia, basta una luce dolce."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Esploratori",
                    text: "Non tutti i germogli si aprono subito: a volte basta dedicare loro attenzione e lasciare passare un po' di tempo."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Esploratori",
                    text: "Visita angoli tranquilli senza voler aggiustare nulla: a volte la scoperta migliore è prendersi fiato."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Esploratori",
                    text: "Con il tema di Halloween la serra si fa più tranquilla: ascolta, forse la zucca-lanterna ha un'idea."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronauti",
                    text: "Nelle notti buie vicino al portello tieni accesa la torcia: le ombre presso la cupola sembrano figure misteriose."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programmatori",
                    text: "Se il codice sembra un fantasma in modalità crepuscolo, controlla console e visibilità delle variabili."
                }
            ]
    },
    pl: {
        pageTitle: "♛ Ogród Kingera ♛",
        backHome: "← Strona główna",
        themeOn: "🎃 Halloween: WŁ.",
        themeOff: "🎃 Motyw Halloween",
        subtitle: "Cicha orbitalna oranżeria cieni, gwiezdnego pyłu i łagodnego światła",
        counterLabel: "Zapalone światełka w ogrodzie:",
        introTitle: "Witaj pod kopułą ciszy",
        introText: "Rośnie tu wszystko, co nie lubi pośpiechu. Klikaj kosmiczne rośliny, aby zapalać lub przyciemniać ich blask.",
        stateLit: "Cicho świeci",
        stateDim: "Drzemie w cieniu",
        btnDim: "Przyciemnij światło",
        btnLit: "Zapal światełko",
        notesTitle: "Notatki Kingera",
        nextQuote: "Kolejna myśl Kingera ✦",
        tipsTitle: "Porady od Kingera",
        nextTip: "Kolejna porada ✦",
        catAll: "Wszystkie",
        catAstronauts: "🚀 Astronautom",
        catProgrammers: "💻 Programistom",
        catGardeners: "🌱 Poszukiwaczom",
        footer: "♛ Ogród Kingera • Kosmiczna przygoda Papyrusa © 2026",
        plants: {
            moonbell: {
                name: "Księżycowy dzwoneczek",
                desc: "Kruchy kwiat z lodowego pyłu. W półmroku dzwoni cichutko i oświetla ścieżkę.",
                orbit: "Orbita: Cień Księżyca"
            },
            crownfern: {
                name: "Paproć koronowa",
                desc: "Składa liście w kształt szachowej korony, gdy wokół panuje spokój i cisza.",
                orbit: "Orbita: Pierścienie Saturna"
            },
            mistpumpkin: {
                name: "Mgławicowa dynia-latarnia",
                desc: "Skrywa w środku ciepły bursztynowy żar. W noc Halloween świeci wyjątkowo tajemniczo.",
                orbit: "Orbita: Pas Kuipera"
            }
        },
        quotes: [
            "„Nawet gdy w kosmosie jest zbyt ciemno, to nie powód, by gubić koronę. Czasem wystarczy jedno małe światełko.”",
            "„Rośliny na orbicie nigdzie się nie spieszą. Nam też czasem dobrze zrobi zwykłe patrzenie w gwiazdy.”",
            "„Policzyłem wszystkie komety dwa razy… chociaż trzecia była chyba tylko świecącym płatkiem.”"
        ],
        halloweenQuotes: [
            "„W noc Halloween dynia-latarnia szepcze sekrety mgławic.”",
            "„Ciemna kopuła jest dziś wyjątkowo przytulna. Wszystkie światełka stoją na straży jak figury na szachownicy.”"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautom",
                    text: "Przed wyjściem w przestrzeń sprawdź skafander, tlen i czy korona nie została na sąsiednim krześle."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautom",
                    text: "W stanie nieważkości notatki i okruszki odlatują szybciej, niż się wydaje — trzymaj ważne rzeczy blisko."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautom",
                    text: "Nie patrz prosto w jasne światło bez filtra — nawet w kosmicznej oranżerii oczy wolą łagodny blask."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronautom",
                    text: "Zwolnij na chwilę przy śluzie: pośpiech w kosmosie rzadko pomaga."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programistom",
                    text: "Gdy błąd nie daje spokoju, zrób krok w tył, przejrzyj logikę i sprawdź, czy zmienna nie jest nadpisywana niżej."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programistom",
                    text: "Zmieniaj po trochu i sprawdzaj od razu: małe, dokładne kroki chronią przed nocnym przekopywaniem kodu."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programistom",
                    text: "Jeśli funkcja robi się zbyt długa, podziel ją na czytelne części — łatwiej wyłapać błąd i zbędną złożoność."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programistom",
                    text: "Zapisz działającą wersję przed odważnym eksperymentem: spokojny powrót jest lepszy niż nocna panika."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Poszukiwaczom",
                    text: "Nawet cichy ogród potrzebuje latarni. Nie trzeba oświetlać całej galaktyki — wystarczy łagodny blask obok."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Poszukiwaczom",
                    text: "Nie każdy pęd rozwija się od razu: czasem wystarczy poświęcić mu uwagę i dać trochę czasu."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Poszukiwaczom",
                    text: "Zaglądaj w spokojne zakątki bez celu naprawiania czegokolwiek — czasem najlepszym odkryciem jest chwila wytchnienia."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Poszukiwaczom",
                    text: "Gdy włączony jest motyw Halloween, oranżeria cichnie — wsłuchaj się, może dynia-latarnia podsunie pomysł."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronautom",
                    text: "W ciemną noc przy śluzie trzymaj latarkę włączoną — cienie przy kopule lubią udawać tajemnicze kształty."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programistom",
                    text: "Gdy kod w trybie zmroku zachowuje się jak duch, sprawdź konsolę i zasięg zmiennych — tam często się kryją."
                }
            ]
    },
    nl: {
        pageTitle: "♛ Kingers tuin ♛",
        backHome: "← Naar startpagina",
        themeOn: "🎃 Halloween: AAN",
        themeOff: "🎃 Halloween-thema",
        subtitle: "Een stille orbitale kas vol schaduwen, sterrenstof en zacht licht",
        counterLabel: "Aangestoken lichtjes in de tuin:",
        introTitle: "Welkom onder de koepel van stilte",
        introText: "Hier groeit alles wat niet van haast houdt. Klik op de kosmische planten om hun zachte gloed aan te steken of te dempen.",
        stateLit: "Straalt zachtjes",
        stateDim: "Sluimert in de schaduw",
        btnDim: "Licht dempen",
        btnLit: "Lichtje aansteken",
        notesTitle: "Notities van Kinger",
        nextQuote: "Volgende gedachte van Kinger ✦",
        tipsTitle: "Tips van Kinger",
        nextTip: "Volgende tip ✦",
        catAll: "Alles",
        catAstronauts: "🚀 Astronauten",
        catProgrammers: "💻 Programmeurs",
        catGardeners: "🌱 Ontdekkers",
        footer: "♛ Kingers tuin • Ruimteavontuur van Papyrus © 2026",
        plants: {
            moonbell: {
                name: "Maanklokje",
                desc: "Een tere bloem van ijsstof. In de schemering rinkelt hij zachtjes en verlicht het pad.",
                orbit: "Baan: Schaduw van de Maan"
            },
            crownfern: {
                name: "Kroonvaren",
                desc: "Vouwt zijn bladeren in de vorm van een schaakkroon zodra het rustig en stil is.",
                orbit: "Baan: Ringen van Saturnus"
            },
            mistpumpkin: {
                name: "Nevel-pompoenlantaarn",
                desc: "Bewaart vanbinnen een warme amberkleurige gloed. Op Halloweennacht schijnt hij extra geheimzinnig.",
                orbit: "Baan: Kuipergordel"
            }
        },
        quotes: [
            "“Zelfs als de ruimte te donker lijkt, is dat geen reden om je kroon te verliezen. Soms is één klein lichtje genoeg.”",
            "“Planten in een baan om de planeet hebben nooit haast. Af en toe rustig naar de sterren kijken doet ons ook goed.”",
            "“Ik heb alle kometen twee keer geteld… al was de derde volgens mij gewoon een lichtgevend bloemblaadje.”"
        ],
        halloweenQuotes: [
            "“Op Halloweennacht fluistert de pompoenlantaarn geheimen van verre nevels.”",
            "“De donkere koepel is vanavond extra knus. Alle lichtjes staan paraat als schaakstukken op het bord.”"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "Controleer voor een ruimtewandeling je pak, zuurstof en of je kroon niet op een stoel is blijven liggen."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "In gewichtloosheid zweven kruimels en briefjes sneller weg dan je denkt — zet belangrijke dingen vast of houd ze dichtbij."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "Kijk niet recht in fel licht zonder filter — ook in een ruimtekas hebben je ogen baat bij zacht licht."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Astronauten",
                    text: "Doe het even rustig aan bij de luchtsluis: haast in de ruimte helpt zelden."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Als een bug blijft dwarsliggen, neem even afstand, lees de logica na en kijk of een variabele lager wordt overschreven."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Verander kleine stapjes en test meteen: rustige stappen besparen je nachtelijk speurwerk in de code."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Als een functie te lang wordt, splits haar dan in heldere delen — zo vind je sneller fouten en overbodige complexiteit."
                },
                {
                    cat: "programmers",
                    tag: "💻 Programmeurs",
                    text: "Bewaar een werkende versie voor een gewaagd experiment: rustig terugdraaien is beter dan paniek om middernacht."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Ontdekkers",
                    text: "Zelfs een stille tuin heeft een lantaarn nodig. Je hoeft niet het hele heelal te verlichten; zacht licht is genoeg."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Ontdekkers",
                    text: "Niet elke knop gaat meteen open: soms is wat aandacht en tijd geven al genoeg."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Ontdekkers",
                    text: "Loop eens langs stille hoekjes zonder iets te willen repareren — soms is even op adem komen de beste vondst."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Halloween • Ontdekkers",
                    text: "Met het Halloweenthema wordt de kas nog stiller — luister goed, misschien fluistert de pompoenlantaarn een idee."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Halloween • Astronauten",
                    text: "Houd bij de luchtsluis in het donker je zaklamp aan — schaduwen bij de koepel lijken al snel geheimzinnig."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Halloween • Programmeurs",
                    text: "Als je code zich in de schemerstand als een spook gedraagt, check dan console en bereik van variabelen."
                }
            ]
    },
    uk: {
        pageTitle: "♛ Сад Корольора ♛",
        backHome: "← На головну",
        themeOn: "🎃 Хелловін: УВІМК.",
        themeOff: "🎃 Тема Хелловіну",
        subtitle: "Тиха орбітальна оранжерея тіней, зоряного пилу та м'якого світла",
        counterLabel: "Увімкнені вогники в саду:",
        introTitle: "Ласкаво просимо під купол тиші",
        introText: "Тут росте все, що не любить метушні. Натискай на космічні рослини, щоб засвітити або приглушити їхню м'яку сяйво.",
        stateLit: "Тихо сяє",
        stateDim: "Дрімає в тіні",
        btnDim: "Приглушити світло",
        btnLit: "Запалити вогник",
        notesTitle: "Записки Корольора",
        nextQuote: "Наступна думка Корольора ✦",
        tipsTitle: "Поради від Корольора",
        nextTip: "Наступна порада ✦",
        catAll: "Усі",
        catAstronauts: "🚀 Космонавтам",
        catProgrammers: "💻 Програмістам",
        catGardeners: "🌱 Шукачам",
        footer: "♛ Сад Корольора • Космічна пригода Папайруса © 2026",
        plants: {
            moonbell: {
                name: "Місячний дзвіночок",
                desc: "Крихітна квітка з крижаного пилу. У напівтемряві дзвенить майже неслышно й освітлює стежку.",
                orbit: "Орбіта: Тінь Місяця"
            },
            crownfern: {
                name: "Корона-папороть",
                desc: "Складає різьблене листя у форму шахової корони, коли навколо спокійно й тихо.",
                orbit: "Орбіта: Кільця Сатурна"
            },
            mistpumpkin: {
                name: "Туманна гарбузова ліхтарня",
                desc: "Зберігає всередині тепле бурштинове вугілля. На ніч Хелловіну сяє особливо загадково.",
                orbit: "Орбіта: Пояс Койпера"
            }
        },
        quotes: [
            "«Якщо в космосі занадто темно, це не привід втрачати корону. Іноді достатньо одного маленького вогника.»",
            "«Рослини на орбіті нікуди не поспішають. Нам теж іноді корисно просто постояти й подивитися на зорі.»",
            "«Я порахував усі комети двічі… хоча третя була, схоже, просто світним пелюстком.»"
        ],
        halloweenQuotes: [
            "«У ніч Хелловіну гарбузова ліхтарня шепоче таємницю туманностей.»",
            "«Темний купол сьогодні особливо затишний. Усі вогники тримають стрій, як фігури на шахівниці.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "Перед виходом у відкритий космос перевір скафандр, кисень і чи не залишилася корона на сусідньому стільці."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "У невагомості крихти та нотатки відлітають швидше, ніж здається — тримай важливе поруч або закріпи."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "Не дивися прямо в яскраве сонце без захисного фільтра — навіть у космічній оранжереї очам потрібне м'яке світло."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Космонавтам",
                    text: "Проходячи повз шлюз, пригальмуй на мить: поспіх у космосі рідко буває корисним."
                },
                {
                    cat: "programmers",
                    tag: "💻 Програмістам",
                    text: "Якщо баг не піддається, зроби крок назад, перечитай умову й перевір, чи не перезаписується змінна нижче."
                },
                {
                    cat: "programmers",
                    tag: "💻 Програмістам",
                    text: "Змінюй потроху й перевіряй одразу: акуратні кроки завжди рятують від нічних пошуків у коді."
                },
                {
                    cat: "programmers",
                    tag: "💻 Програмістам",
                    text: "Якщо функція стала надто довгою, розбий її на зрозумілі частини — так легше помітити помилку й зайву складність."
                },
                {
                    cat: "programmers",
                    tag: "💻 Програмістам",
                    text: "Зберігай робочу версію перед сміливим експериментом: спокійний відкат кращий за опівнічну паніку."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Шукачам",
                    text: "Навіть тихому саду потрібен власний ліхтарик. Не обов'язково освітлювати всю галактику — достатньо м'якого тепла поруч."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Шукачам",
                    text: "Не всі паростки розкриваються миттєво: інколи достатньо приділити їм увагу й дати трохи часу."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Шукачам",
                    text: "Зазирай у тихі куточки без мети щось полагодити — інколи найкраща знахідка це перепочинок."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Хелловін • Шукачам",
                    text: "Коли ввімкнена сутінкова тема, оранжерея стає тихішою: прислухайся — можливо, гарбузова ліхтарня підкаже нову ідею."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Хелловін • Космонавтам",
                    text: "У темну ніч біля шлюзу тримай ліхтарик увімкненим — тіні біля купола люблять прикидатися загадковими фігурами."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Хелловін • Програмістам",
                    text: "Якщо код у сутінковому режимі поводиться як привид, перевір консоль та область видимості — привиди зазвичай там."
                }
            ]
    },
    bg: {
        pageTitle: "♛ Градината на Кингър ♛",
        backHome: "← Към началната страница",
        themeOn: "🎃 Хелоуин: ВКЛ.",
        themeOff: "🎃 Тема Хелоуин",
        subtitle: "Тих орбитален оранжерен купол от сенки, звезден прах и нежна светлина",
        counterLabel: "Запалени светлинки в градината:",
        introTitle: "Добре дошъл под купола на тишината",
        introText: "Тук расте всичко, което не обича бързане. Натискай космическите растения, за да запалиш или притъмниш тяхната нежна светлина.",
        stateLit: "Свети тихо",
        stateDim: "Дрема в сянка",
        btnDim: "Притъмни светлината",
        btnLit: "Запали светлинка",
        notesTitle: "Бележки от Кингър",
        nextQuote: "Следваща мисъл на Кингър ✦",
        tipsTitle: "Съвети от Кингър",
        nextTip: "Следващ съвет ✦",
        catAll: "Всички",
        catAstronauts: "🚀 За астронавти",
        catProgrammers: "💻 За програмисти",
        catGardeners: "🌱 За откриватели",
        footer: "♛ Градината на Кингър • Космическото приключение на Папирус © 2026",
        plants: {
            moonbell: {
                name: "Лунна камбанка",
                desc: "Крехко цвете от леден прах. В полумрака звънти едва чуто и осветява пътеката.",
                orbit: "Орбита: Сянката на Луната"
            },
            crownfern: {
                name: "Корона-папрат",
                desc: "Сгъва нарязани листа в форма на шахматна корона, когато наоколо е спокойно.",
                orbit: "Орбита: Пръстените на Сатурн"
            },
            mistpumpkin: {
                name: "Мъглива тиква-фенер",
                desc: "Съхранява топъл кехлибарен жар в себе си. На Хелоуин свети особено загадочно.",
                orbit: "Орбита: Поясът на Койпер"
            }
        },
        quotes: [
            "«Ако в космоса е твърде тъмно, това не е причина да загубиш короната си. Понякога стига една малка светлина.»",
            "«Орбиталните растения никога не бързат. И на нас понякога ни е полезно да спрем и да погледнем звездите.»",
            "«Преброих всички комети два пъти… макар че третата вероятно беше просто сияещо листенце.»"
        ],
        halloweenQuotes: [
            "«На Хелоуин тиквата-фенер прошепва тайните на мъглявините.»",
            "«Мрачният купол е особено уютен тази вечер. Всички светлинки пазят ред като шахматни фигури.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 За астронавти",
                    text: "Преди излизане в космоса проверете скафандъра, кислорода и дали сте оставили короната на стол."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 За астронавти",
                    text: "В безтегловност трохите и бележките отлитат по-бързо, отколкото изглежда — дръж важното близо или го закрепи."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 За астронавти",
                    text: "Не гледайте право в ярката светлина без защитен филтър — дори в космическата оранжерия очите се нуждаят от нежна светлина."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 За астронавти",
                    text: "Когато минавате покрай шлюза, забавете за миг: прибързването в космоса рядко помага."
                },
                {
                    cat: "programmers",
                    tag: "💻 За програмисти",
                    text: "Когато дадена грешка не се поддава, направете крачка назад, препрочетете условието и проверете дали променливата се презаписва по-надолу."
                },
                {
                    cat: "programmers",
                    tag: "💻 За програмисти",
                    text: "Променяйте по малко и проверявайте веднага: малките подредени стъпки спасяват от нощно ровене в кода."
                },
                {
                    cat: "programmers",
                    tag: "💻 За програмисти",
                    text: "Ако една функция стане прекалено дълга, разделете я на ясни части — така по-лесно се откриват грешки и излишна сложност."
                },
                {
                    cat: "programmers",
                    tag: "💻 За програмисти",
                    text: "Запазете работеща версия преди смел експеримент: спокойното връщане назад е по-добро от среднощна паника."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 За откриватели",
                    text: "Дори тихата градина има нужда от фенерче. Не е нужно да осветяваш цялата галактика — достатъчна е нежна светлина."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 За откриватели",
                    text: "Не всички стръкове се разтварят веднага: понякога е достатъчно да им дадеш внимание и малко време."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 За откриватели",
                    text: "Надниквай в тихите кътчета без цел да поправяш нещо — понякога най-ценната находка е кратка почивка."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Хелоуин • За откриватели",
                    text: "Когато е включена здрачната тема, оранжерията става по-тиха — слушай внимателно, може тиквата-фенер да подсказва нова идея."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Хелоуин • За астронавти",
                    text: "В тъмна нощ до шлюза дръжте фенерчето включено — сенките край купола обичат да приемат загадъчни очертания."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Хелоуин • За програмисти",
                    text: "Ако кодът в здрачен режим се държи като призрак, проверете конзолата и обхвата на променливите."
                }
            ]
    },
    mn: {
        pageTitle: "♛ Кингерийн цэцэрлэг ♛",
        backHome: "← Нүүр хуудас руу",
        themeOn: "🎃 Хэллоуин: АСААЛТТАЙ",
        themeOff: "🎃 Хэллоуины загвар",
        subtitle: "Сүүдэр, оддын тоос, зөөлөн гэрлийн чимээгүй тойрог дулаан ордон",
        counterLabel: "Цэцэрлэгт ассан дэнлүү:",
        introTitle: "Чимээгүй байршлын хавтан доор тавтай морил",
        introText: "Энд яаралгүй өсдөг зүйлс ургадаг. Сансрын ургамлуудыг дарж тэдний зөөлөн гийгүүлэх эсвэл багасгаарай.",
        stateLit: "Зөөлөн гэрэлтэнэ",
        stateDim: "Сүүдэрт унтаж байна",
        btnDim: "Гэрлийг багасгах",
        btnLit: "Лампа асаах",
        notesTitle: "Кингерийн тэмдэглэл",
        nextQuote: "Кингерийн дараагийн бодол ✦",
        tipsTitle: "Кингерийн зөвлөмж",
        nextTip: "Дараагийн зөвлөмж ✦",
        catAll: "Бүгд",
        catAstronauts: "🚀 Сансрын нисэгчдэд",
        catProgrammers: "💻 Программистуудад",
        catGardeners: "🌱 Нээлт хийгчдэд",
        footer: "♛ Кингерийн цэцэрлэг • Папирусын сансрын адал явдал © 2026",
        plants: {
            moonbell: {
                name: "Сарны хонх цэцэг",
                desc: "Мөстэй тоосноос үүссэн эвдрэмтгий цэцэг. Бүдэг харанхуйд бараг сонсогддог дуу гаргаж замыг гэрэлтүүлдэг.",
                orbit: "Тойрог: Сарны сүүдэр"
            },
            crownfern: {
                name: "Титэм ой мод",
                desc: "Санагдах газарт тайван байх үед ишийг шатрын титэм хэлбэртэй болгож хураана.",
                orbit: "Тойрог: Санчир гаргийн бөгж"
            },
            mistpumpkin: {
                name: "Манан хулуу дэнлүү",
                desc: "Дотор нь дулаан шаргал галт асуулт хадгалдаг. Хэллоуины шөнө онцгой нууцлаг гэрэлтдэг.",
                orbit: "Тойрог: Куперы бүс"
            }
        },
        quotes: [
            "«Сансар хэт харанхуй байвал титмээ алдах шалтгаан биш. Заримдаа нэг жижиг дэнлүү л хангалттай.»",
            "«Тойрог дахь ургамлууд хэзээ ч яаралтай байдаггүй. Бид ч заримдаа оддыг хараад л зогсоход ашигтай.»",
            "«Би бүх сүүлт оддыг хоёр удаа тоолсон… гуравдахь нь зөвхөн гэрэлтсэн дэлбээ байж магадгүй.»"
        ],
        halloweenQuotes: [
            "«Хэллоуины шөнө хулуу дэнлүү манан бүсний нууцыг шивнэдэг.»",
            "«Өнөөдөр харанхуй дэнлүү ялангуяа тав тухтай харагдана. Цэцэрлэгийн бүх дэнлүү шатрын дүрс мэт эргэж байна.»"
        ],
        tips: [
                {
                    cat: "astronauts",
                    tag: "🚀 Сансрын нисэгчдэд",
                    text: "Нээлттэй орон зайд гарахаасаа өмнө скафандр, хүчилтөрөгчөө шалгаад титэмээ хөршийн сандалд үлдээсэн эсэхээ шалгаарай."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Сансрын нисэгчдэд",
                    text: "Жингүйдлийн үед тэмдэглэл, жижиг зүйлс төсөөлснөөс хурдан хөвөн одно — чухлыг нь ойр байлгаж бэхлээрэй."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Сансрын нисэгчдэд",
                    text: "Хурц гэрэл рүү хамгаалалтгүйгээр эгц ширтэж болохгүй — сансрын оранжерейд ч нүдэнд зөөлөн гэрэл хэрэгтэй."
                },
                {
                    cat: "astronauts",
                    tag: "🚀 Сансрын нисэгчдэд",
                    text: "Шлюзийн дэргэдүүр өнгөрөхдөө хэсэг удаашир: сансарт яарах нь ховор тус болдог."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистуудад",
                    text: "Алдаа намгархахгүй бол нэг алхам ухраад нөхцөлийг дахин уншаад хувьсагч дор талд дахин бичигдэж буй эсэхийг шалга."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистуудад",
                    text: "Бага багаар өөрчилж шууд шалгаарай: нямбай алхмууд шөнө дунд код ухахаас үргэлж авардаг."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистуудад",
                    text: "Функц хэт урт болбол ойлгомжтой хэсгүүдэд хуваа — алдаа болон илүү төвөгшил амархан олдоно."
                },
                {
                    cat: "programmers",
                    tag: "💻 Программистуудад",
                    text: "Зоригтой туршилтын өмнө ажиллаж буй хувилбарыг хадгал: тайван буцаах нь шөнө дундын сандралаас дээр."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Нээлт хийгчдэд",
                    text: "Чимээгүй цэцэрлэг ч өөрийн дэнлүүтэй. Бүх галактикаг гэрэлтүүлэх шаардлагагүй — ойролцоох зөөлөн гэрэл хангалттай."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Нээлт хийгчдэд",
                    text: "Нахиа бүр тэр даруй дэлгэрдэггүй: заримдаа анхаарал хандуулж, бага зэрэг хугацаа өгөхөд л хангалттай."
                },
                {
                    cat: "gardeners",
                    tag: "🌱 Нээлт хийгчдэд",
                    text: "Ямар нэг зүйл засах зорилгогүйгээр чимээгүй булангаар шагай — заримдаа хамгийн сайн олдвор бол амсхийх юм."
                }
            ],
        halloweenTips: [
                {
                    cat: "gardeners",
                    tag: "🎃 Хэллоуин • Нээлт хийгчдэд",
                    text: "Бүрэнхий загвар асаалттай үед оранжерей чимээгүй болно: хулуу дэнлүү шинэ санаа өгөх үү гэдгийг анзаараарай."
                },
                {
                    cat: "astronauts",
                    tag: "🎃 Хэллоуин • Сансрын нисэгчдэд",
                    text: "Харанхуй шөнө шлюзийн дэргэд дэнлүүгээ асаалттай байлгаарай — бөмбөгөрийн сүүдэр нууцлаг дүрс шиг харагддаг."
                },
                {
                    cat: "programmers",
                    tag: "🎃 Хэллоуин • Программистуудад",
                    text: "Бүрэнхий горимд код сүнс шиг аашилбал консоль болон хувьсагчийн хүрээг шалгаарай — тэнд нуугддаг."
                }
            ]
    }
};

let currentGardenLang = localStorage.getItem(GARDEN_STORAGE_KEYS.lang) || "ru";
if (!gardenTranslations[currentGardenLang]) {
    currentGardenLang = "ru";
}

let quoteIndex = Number.parseInt(localStorage.getItem(GARDEN_STORAGE_KEYS.quoteIndex) || "0", 10);
if (Number.isNaN(quoteIndex) || quoteIndex < 0) {
    quoteIndex = 0;
}

let currentTipCategory = localStorage.getItem(GARDEN_STORAGE_KEYS.tipCategory) || "all";
let tipIndex = Number.parseInt(localStorage.getItem(GARDEN_STORAGE_KEYS.tipIndex) || "0", 10);
if (Number.isNaN(tipIndex) || tipIndex < 0) {
    tipIndex = 0;
}

function isHalloweenStorageEnabled(value) {
    return value === "on" || value === "true" || value === "enabled";
}

function applySavedHalloweenTheme() {
    const savedTheme = localStorage.getItem(GARDEN_STORAGE_KEYS.theme) || "off";
    const enabled = isHalloweenStorageEnabled(savedTheme);
    document.body.classList.toggle("halloween-theme", enabled);
}

function saveLanternStates() {
    const states = {};
    document.querySelectorAll(".plant-card").forEach((card) => {
        const key = card.dataset.plant;
        if (key) {
            states[key] = card.classList.contains("is-lit");
        }
    });
    localStorage.setItem(GARDEN_STORAGE_KEYS.lanterns, JSON.stringify(states));
}

function restoreLanternStates() {
    const raw = localStorage.getItem(GARDEN_STORAGE_KEYS.lanterns);
    if (!raw) return;

    try {
        const states = JSON.parse(raw);
        if (!states || typeof states !== "object") return;

        document.querySelectorAll(".plant-card").forEach((card) => {
            const key = card.dataset.plant;
            if (key && Object.prototype.hasOwnProperty.call(states, key)) {
                card.classList.toggle("is-lit", Boolean(states[key]));
            }
        });
    } catch (_) {
        // Игнорируем повреждённое значение в localStorage
    }
}

function getActiveQuotes(t) {
    const isHalloween = document.body.classList.contains("halloween-theme");
    return isHalloween ? [...t.quotes, ...t.halloweenQuotes] : t.quotes;
}

function getActiveTips(t) {
    const isHalloween = document.body.classList.contains("halloween-theme");
    const combined = isHalloween ? [...t.tips, ...t.halloweenTips] : t.tips;

    if (currentTipCategory === "all") {
        return combined;
    }

    const filtered = combined.filter((item) => item.cat === currentTipCategory);
    return filtered.length > 0 ? filtered : combined;
}

function updateLanternCounter() {
    const cards = document.querySelectorAll(".plant-card");
    const litCount = document.querySelectorAll(".plant-card.is-lit").length;
    const counterValue = document.getElementById("lanternCounterValue");

    if (counterValue) {
        counterValue.textContent = `${litCount} / ${cards.length}`;
    }
}

function renderCurrentTip(t) {
    const tips = getActiveTips(t);
    if (tips.length === 0) return;

    const activeTip = tips[tipIndex % tips.length];
    const tagEl = document.getElementById("tipCategoryBadge");
    const textEl = document.getElementById("kingerTipText");

    if (tagEl) {
        tagEl.textContent = activeTip.tag;
    }
    if (textEl) {
        textEl.textContent = activeTip.text;
    }
}

function syncTipFilterButtons() {
    document.querySelectorAll(".tip-filter-btn").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.tipCat === currentTipCategory);
    });
}

function applyGardenLanguage(lang) {
    currentGardenLang = gardenTranslations[lang] ? lang : "ru";
    localStorage.setItem(GARDEN_STORAGE_KEYS.lang, currentGardenLang);
    document.documentElement.lang = currentGardenLang;

    const t = gardenTranslations[currentGardenLang];
    document.title = t.pageTitle;

    const select = document.getElementById("gardenLangSelect");
    if (select) {
        select.value = currentGardenLang;
    }

    const textMap = {
        backHomeBtn: t.backHome,
        gardenPageTitle: t.pageTitle,
        gardenPageSubtitle: t.subtitle,
        lanternCounterLabel: t.counterLabel,
        gardenIntroTitle: t.introTitle,
        gardenIntroText: t.introText,
        kingerNotesTitle: t.notesTitle,
        nextQuoteBtn: t.nextQuote,
        kingerTipsTitle: t.tipsTitle,
        nextTipBtn: t.nextTip,
        tipCatAll: t.catAll,
        tipCatAstronauts: t.catAstronauts,
        tipCatProgrammers: t.catProgrammers,
        tipCatGardeners: t.catGardeners,
        gardenFooterText: t.footer
    };

    Object.entries(textMap).forEach(([id, text]) => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = text;
        }
    });

    const themeBtn = document.getElementById("gardenThemeBtn");
    if (themeBtn) {
        const isHalloween = document.body.classList.contains("halloween-theme");
        themeBtn.textContent = isHalloween ? t.themeOn : t.themeOff;
    }

    document.querySelectorAll(".plant-card").forEach((card) => {
        const key = card.dataset.plant;
        const plantInfo = t.plants[key];
        const isLit = card.classList.contains("is-lit");

        if (plantInfo) {
            const nameEl = card.querySelector('[data-role="name"]');
            const descEl = card.querySelector('[data-role="desc"]');
            const orbitEl = card.querySelector('[data-role="orbit"]');

            if (nameEl) nameEl.textContent = plantInfo.name;
            if (descEl) descEl.textContent = plantInfo.desc;
            if (orbitEl) orbitEl.textContent = plantInfo.orbit;
        }

        const stateEl = card.querySelector('[data-role="state"]');
        const actionEl = card.querySelector('[data-role="action"]');

        if (stateEl) stateEl.textContent = isLit ? t.stateLit : t.stateDim;
        if (actionEl) actionEl.textContent = isLit ? t.btnDim : t.btnLit;
    });

    const quotes = getActiveQuotes(t);
    const quoteEl = document.getElementById("kingerQuoteText");
    if (quoteEl && quotes.length > 0) {
        quoteEl.textContent = quotes[quoteIndex % quotes.length];
    }

    syncTipFilterButtons();
    renderCurrentTip(t);
    updateLanternCounter();
}

function createGardenStars() {
    const container = document.getElementById("gardenStars");
    if (!container) return;

    for (let i = 0; i < 85; i++) {
        const star = document.createElement("span");
        star.className = "garden-star";
        const size = (Math.random() * 2.4 + 1).toFixed(1);
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
        star.style.animationDuration = `${(Math.random() * 3 + 2).toFixed(2)}s`;
        star.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
        container.appendChild(star);
    }
}

function spawnGardenComet() {
    const container = document.getElementById("gardenComets");
    if (!container) return;

    const comet = document.createElement("div");
    comet.className = "garden-comet";
    comet.style.left = "-8vw";
    comet.style.top = `${Math.floor(Math.random() * 45)}%`;
    comet.style.animationDuration = `${(Math.random() * 2 + 3.2).toFixed(2)}s`;

    container.appendChild(comet);
    setTimeout(() => comet.remove(), 5500);
}

document.addEventListener("DOMContentLoaded", () => {
    applySavedHalloweenTheme();
    restoreLanternStates();
    createGardenStars();
    setInterval(spawnGardenComet, 6500);

    const langSelect = document.getElementById("gardenLangSelect");
    if (langSelect) {
        langSelect.addEventListener("change", (event) => {
            applyGardenLanguage(event.target.value);
        });
    }

    const themeBtn = document.getElementById("gardenThemeBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("halloween-theme");
            const isHalloween = document.body.classList.contains("halloween-theme");
            localStorage.setItem(GARDEN_STORAGE_KEYS.theme, isHalloween ? "on" : "off");
            applyGardenLanguage(currentGardenLang);
        });
    }

    window.addEventListener("pageshow", () => {
        applySavedHalloweenTheme();
        applyGardenLanguage(currentGardenLang);
    });

    document.querySelectorAll(".plant-card").forEach((card) => {
        card.addEventListener("click", () => {
            card.classList.toggle("is-lit");
            saveLanternStates();
            applyGardenLanguage(currentGardenLang);
        });
    });

    const nextQuoteBtn = document.getElementById("nextQuoteBtn");
    if (nextQuoteBtn) {
        nextQuoteBtn.addEventListener("click", () => {
            const t = gardenTranslations[currentGardenLang];
            const quotes = getActiveQuotes(t);
            quoteIndex = (quoteIndex + 1) % quotes.length;
            localStorage.setItem(GARDEN_STORAGE_KEYS.quoteIndex, String(quoteIndex));

            const quoteEl = document.getElementById("kingerQuoteText");
            if (quoteEl) {
                quoteEl.textContent = quotes[quoteIndex];
            }
        });
    }

    document.querySelectorAll(".tip-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            currentTipCategory = btn.dataset.tipCat || "all";
            tipIndex = 0;
            localStorage.setItem(GARDEN_STORAGE_KEYS.tipCategory, currentTipCategory);
            localStorage.setItem(GARDEN_STORAGE_KEYS.tipIndex, "0");
            applyGardenLanguage(currentGardenLang);
        });
    });

    const nextTipBtn = document.getElementById("nextTipBtn");
    if (nextTipBtn) {
        nextTipBtn.addEventListener("click", () => {
            const t = gardenTranslations[currentGardenLang];
            const tips = getActiveTips(t);
            tipIndex = (tipIndex + 1) % tips.length;
            localStorage.setItem(GARDEN_STORAGE_KEYS.tipIndex, String(tipIndex));
            renderCurrentTip(t);
        });
    }

    applyGardenLanguage(currentGardenLang);
});