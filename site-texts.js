// site-texts.js
(function (global) {
  "use strict";

  const SUPPORTED_LANGS = [
    "ru", "kk", "cs", "en", "de", "fr", "es", "it", "pl", "nl", "uk", "bg", "mn"
  ];

  const SITE_TEXTS = {
    index: {
      ru: {
        pageTitle: "Космическое приключение имени Папайруса",
        welcomeTitle: "ДОБРО ПОЖАЛОВАТЬ В КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ ИМЕНИ ПАПАЙРУСА!",
        welcomeSub: "ВЕЛИКИЙ ПАПАЙРУС ПРИВЕТСТВУЕТ ТЕБЯ! ГОТОВ К ПРИКЛЮЧЕНИЯМ?",
        startBtn: "НАЧАТЬ ПУТЕШЕСТВИЕ",
        mainTitle: "КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ ИМЕНИ ПАПАЙРУСА",
        subtitle: "ИССЛЕДУЙТЕ КОСМОС ВМЕСТЕ С ПАПАЙРУСОМ!",
        langLabel: "Язык:",
        themeLabel: "Тема оформления:",
        themeNormal: "Обычная",
        themeHalloween: "Хэллоуин",
        themeWinter: "Зимняя",
        themeDec16: "16 декабря",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Планеты Солнечной системы",
        moonsTitle: "Спутники планет",
        closeModal: "Закрыть",
        sansBtnTitle: "ОБНОВЛЕНИЯ ОТ САНСА",
        sansBtnSub: "НОВЫЕ РАЗДЕЛЫ",
        sansBadge: "НОВЫЕ РАЗДЕЛЫ",
        sansModalTitle: "ОБНОВЛЕНИЯ ОТ САНСА",
        sansModalText: "САНС ДОБАВИЛ НОВЫЕ РАЗДЕЛЫ И СЕКРЕТЫ! ПРОВЕРЬ САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЮ БЕЗУМНОГО ДЭЙВА И МЕЧТЫ ЧАРЛИ МОРНИНГСТАР!",
        authorBtnTitle: "ОБЪЯВЛЕНИЕ ОТ АВТОРА ПРОЕКТА",
        authorBtnSub: "ВАЖНОЕ СООБЩЕНИЕ",
        authorBadge: "ВАЖНО",
        authorModalTitle: "ОБЪЯВЛЕНИЕ ОТ АВТОРА ПРОЕКТА",
        authorModalText: "ПРИВЕТ, ИССЛЕДОВАТЕЛЬ! ПРОЕКТ «КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ ИМЕНИ ПАПАЙРУСА» ПОСТОЯННО РАЗВИВАЕТСЯ — НОВЫЕ МИРЫ, КАРТОЧКИ И РАЗДЕЛЫ УЖЕ ЖДУТ ТЕБЯ В НАВИГАЦИИ!",
        winterGreeting: "С ЗИМОЙ И НОВЫМ ГОДОМ ОТ ВЕЛИКОГО ПАПАЙРУСА!",
        dec16Greeting: "С 16 ДЕКАБРЯ! КОСМИЧЕСКИЙ ПРИВЕТ ОТ ПАПАЙРУСА!",
        planets: {
          mercury: { name: "Меркурий", desc: "Самая близкая к Солнцу и самая быстрая планета Солнечной системы." },
          venus: { name: "Венера", desc: "Самая горячая планета с плотной атмосферой и мощным парниковым эффектом." },
          earth: { name: "Земля", desc: "Наш родной дом и единственная известная планета с жизнью и океанами." },
          mars: { name: "Марс", desc: "Красная планета, где находится вулкан Олимп — самая высокая гора системы." },
          jupiter: { name: "Юпитер", desc: "Крупнейший газовый гигант Солнечной системы со знаменитым Большим Красным Пятном." },
          saturn: { name: "Сатурн", desc: "Газовый гигант, прославившийся яркими ледяными и каменными кольцами." },
          uranus: { name: "Уран", desc: "Ледяной гигант голубого цвета, вращающийся вокруг Солнца «лёжа на боку»." },
          neptune: { name: "Нептун", desc: "Самая дальняя планета Солнечной системы с самыми сильными ветрами." }
        },
        moons: {
          moon: { name: "Луна", desc: "Естественный спутник Земли, вызывающий морские приливы и отливы." },
          phobos: { name: "Фобос", desc: "Крупнейший и ближайший спутник Марса на низкой орбите." },
          deimos: { name: "Деймос", desc: "Второй, меньший и более удалённый спутник Марса." },
          io: { name: "Ио", desc: "Самый вулканически активный спутник Юпитера и всей Солнечной системы." },
          europa: { name: "Европа", desc: "Ледяной спутник Юпитера, под корой которого скрывается подповерхностный океан." },
          ganymede: { name: "Ганимед", desc: "Крупнейший спутник в Солнечной системе — больше планеты Меркурий." },
          callisto: { name: "Каллисто", desc: "Древний ледяно-каменный спутник Юпитера, покрытый кратерами." },
          titan: { name: "Титан", desc: "Крупнейший спутник Сатурна с плотной атмосферой и озёрами жидких углеводородов." },
          enceladus: { name: "Энцелад", desc: "Ледяной спутник Сатурна с гейзерами водяного пара на южном полюсе." },
          miranda: { name: "Миранда", desc: "Необычный спутник Урана с гигантскими каньонами и разнообразным рельефом." },
          triton: { name: "Тритон", desc: "Крупнейший спутник Нептуна с ретроградной орбитой и азотными гейзерами." }
        }
      },

      uk: {
        pageTitle: "Космічна пригода імені Папайруса",
        welcomeTitle: "ЛАСКАВО ПРОСИМО ДО КОСМІЧНОЇ ПРИГОДИ ІМЕНІ ПАПАЙРУСА!",
        welcomeSub: "ВЕЛИКИЙ ПАПАЙРУС ВІТАЄ ТЕБЕ! ГОТОВИЙ ДО ПРИГОД?",
        startBtn: "ПОЧАТИ ПОДОРОЖ",
        mainTitle: "КОСМІЧНА ПРИГОДА ІМЕНІ ПАПАЙРУСА",
        subtitle: "ДОСЛІДЖУЙТЕ КОСМОС РАЗОМ З ПАПАЙРУСОМ!",
        langLabel: "Мова:",
        themeLabel: "Тема оформлення:",
        themeNormal: "Звичайна",
        themeHalloween: "Гелловін",
        themeWinter: "Зимова",
        themeDec16: "16 грудня",
        navGarden: "Сад Корольора",
        navPomni: "Атлас Помні",
        navDave: "Лабораторія божевільного Дейва",
        navCharlie: "Мрії Чарлі Морнінгстар",
        navDwarfs: "Карликові планети",
        navObjects: "Космічні об'єкти",
        navCaine: "Енциклопедія Кейна",
        navJax: "джекс твій",
        navNewYear: "З Новим роком",
        planetsTitle: "Планети Сонячної системи",
        moonsTitle: "Супутники планет",
        closeModal: "Закрити",
        sansBtnTitle: "ОНОВЛЕННЯ ВІД САНСА",
        sansBtnSub: "НОВІ РОЗДІЛИ",
        sansBadge: "НОВІ РОЗДІЛИ",
        sansModalTitle: "ОНОВЛЕННЯ ВІД САНСА",
        sansModalText: "САНС ДОДАВ НОВІ РОЗДІЛИ ТА СЕКРЕТИ! ПЕРЕВІР САД КОРОЛЬОРА, АТЛАС ПОМНІ, ЛАБОРАТОРІЮ БОЖЕВІЛЬНОГО ДЕЙВА ТА МРІЇ ЧАРЛІ МОРНІНГСТАР!",
        authorBtnTitle: "ОГОЛОШЕННЯ ВІД АВТОРА ПРОЄКТУ",
        authorBtnSub: "ВАЖЛИВЕ ПОВІДОМЛЕННЯ",
        authorBadge: "ВАЖЛИВО",
        authorModalTitle: "ОГОЛОШЕННЯ ВІД АВТОРА ПРОЄКТУ",
        authorModalText: "ПРИВІТ, ДОСЛІДНИКУ! ПРОЄКТ «КОСМІЧНА ПРИГОДА ІМЕНІ ПАПАЙРУСА» ПОСТІЙНО РОЗВИВАЄТЬСЯ — НОВІ СВІТИ, КАРТКИ ТА РОЗДІЛИ ВЖЕ ЧЕКАЮТЬ НА ТЕБЕ В НАВІГАЦІЇ!",
        winterGreeting: "З ЗИМОЮ ТА НОВИМ РОКОМ ВІД ВЕЛИКОГО ПАПАЙРУСА!",
        dec16Greeting: "З 16 ГРУДНЯ! КОСМІЧНИЙ ПРИВІТ ВІД ПАПАЙРУСА!",
        planets: {
          mercury: { name: "Меркурій", desc: "Найближча до Сонця і найшвидша планета Сонячної системи." },
          venus: { name: "Венера", desc: "Найгарячіша планета з щільною атмосферою та сильним парниковим ефектом." },
          earth: { name: "Земля", desc: "Наш рідний дім і єдина відома планета з життям та океанами." },
          mars: { name: "Марс", desc: "Червона планета, де розташований вулкан Олімп — найвища гора системи." },
          jupiter: { name: "Юпітер", desc: "Найбільший газовий гігант Сонячної системи зі знаменитою Великою Червоною Плямою." },
          saturn: { name: "Сатурн", desc: "Газовий гігант, відомий яскравими крижаними та кам'яними кільцями." },
          uranus: { name: "Уран", desc: "Крижаний гігант блакитного кольору, що обертається навколо Сонця «лежачи на боці»." },
          neptune: { name: "Нептун", desc: "Найдальша планета Сонячної системи з найсильнішими вітрами." }
        },
        moons: {
          moon: { name: "Місяць", desc: "Природний супутник Землі, який викликає морські припливи та відпливи." },
          phobos: { name: "Фобос", desc: "Найбільший і найближчий супутник Марса на низькій орбіті." },
          deimos: { name: "Деймос", desc: "Другий, менший і більш віддалений супутник Марса." },
          io: { name: "Іо", desc: "Найбільш вулканічно активний супутник Юпітера та всієї Сонячної системи." },
          europa: { name: "Європа", desc: "Крижаний супутник Юпітера, під корою якого прихований підповерхневий океан." },
          ganymede: { name: "Ганімед", desc: "Найбільший супутник у Сонячній системі — більший за планету Меркурій." },
          callisto: { name: "Каллісто", desc: "Давній крижано-кам'яний супутник Юпітера, вкритий кратерами." },
          titan: { name: "Титан", desc: "Найбільший супутник Сатурна з щільною атмосферою та озерами рідких вуглеводнів." },
          enceladus: { name: "Енцелад", desc: "Крижаний супутник Сатурна з гейзерами водяної пари на південному полюсі." },
          miranda: { name: "Міранда", desc: "Незвичний супутник Урана з гігантськими каньйонами та різноманітним рельєфом." },
          triton: { name: "Тритон", desc: "Найбільший супутник Нептуна з ретроградною орбітою та азотними гейзерами." }
        }
      },

      bg: {
        pageTitle: "Космическо приключение на името на Папайрус",
        welcomeTitle: "ДОБРЕ ДОШЛИ В КОСМИЧЕСКОТО ПРИКЛЮЧЕНИЕ НА ИМЕТО НА ПАПАЙРУС!",
        welcomeSub: "ВЕЛИКИЯТ ПАПАЙРУС ТЕ ПРИВЕТСТВА! ГОТОВ ЛИ СИ ЗА ПРИКЛЮЧЕНИЯ?",
        startBtn: "ЗАПОЧНИ ПЪТЕШЕСТВИЕТО",
        mainTitle: "КОСМИЧЕСКО ПРИКЛЮЧЕНИЕ НА ИМЕТО НА ПАПАЙРУС",
        subtitle: "ИЗСЛЕДВАЙТЕ КОСМОСА ЗАЕДНО С ПАПАЙРУС!",
        langLabel: "Език:",
        themeLabel: "Тема на оформление:",
        themeNormal: "Обикновена",
        themeHalloween: "Хелоуин",
        themeWinter: "Зимна",
        themeDec16: "16 декември",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Планети от Слънчевата система",
        moonsTitle: "Спътници на планетите",
        closeModal: "Затвори",
        sansBtnTitle: "ОБНОВЛЕНИЯ ОТ САНС",
        sansBtnSub: "НОВИ РАЗДЕЛИ",
        sansBadge: "НОВИ РАЗДЕЛИ",
        sansModalTitle: "ОБНОВЛЕНИЯ ОТ САНС",
        sansModalText: "САНС ДОБАВИ НОВИ РАЗДЕЛИ И ТАЙНИ! ПРОВЕРИ САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА И МЕЧТЫ ЧАРЛИ МОРНИНГСТАР!",
        authorBtnTitle: "ОБЯВЛЕНИЕ ОТ АВТОРА НА ПРОЕКТА",
        authorBtnSub: "ВАЖНО СЪОБЩЕНИЕ",
        authorBadge: "ВАЖНО",
        authorModalTitle: "ОБЯВЛЕНИЕ ОТ АВТОРА НА ПРОЕКТА",
        authorModalText: "ЗДРАВЕЙ, ИЗСЛЕДОВАТЕЛЮ! ПРОЕКТЪТ «КОСМИЧЕСКО ПРИКЛЮЧЕНИЕ НА ИМЕТО НА ПАПАЙРУС» ПОСТОЯННО СЕ РАЗВИВА — НОВИ СВЕТОВЕ, КАРТИ И РАЗДЕЛИ ВЕЧЕ ТЕ ОЧАКВАТ В НАВИГАЦИЯТА!",
        winterGreeting: "ЧЕСТИТА ЗИМА И НОВА ГОДИНА ОТ ВЕЛИКИЯ ПАПАЙРУС!",
        dec16Greeting: "ЧЕСТИТ 16 ДЕКЕМВРИ! КОСМИЧЕСКИ ПОЗДРАВ ОТ ПАПАЙРУС!",
        planets: {
          mercury: { name: "Меркурий", desc: "Най-близката до Слънцето и най-бърза планета в Слънчевата система." },
          venus: { name: "Венера", desc: "Най-горещата планета с плътна атмосфера и силен парников ефект." },
          earth: { name: "Земя", desc: "Нашият роден дом и единствената известна планета с живот и океани." },
          mars: { name: "Марс", desc: "Червената планета, където се намира вулканът Олимп — най-високата планина в системата." },
          jupiter: { name: "Юпитер", desc: "Най-големият газов гигант в Слънчевата система със знаменитото Голямо червено петно." },
          saturn: { name: "Сатурн", desc: "Газов гигант, известен с ярките си ледени и каменни пръстени." },
          uranus: { name: "Уран", desc: "Леден гигант със син цвят, който се върти около Слънцето «легнал настрани»." },
          neptune: { name: "Нептун", desc: "Най-далечната планета в Слънчевата система с най-силните ветрове." }
        },
        moons: {
          moon: { name: "Луна", desc: "Естествен спътник на Земята, който предизвиква морските приливи и отливи." },
          phobos: { name: "Фобос", desc: "Най-големият и най-близък спътник на Марс на ниска орбита." },
          deimos: { name: "Деймос", desc: "Вторият, по-малък и по-отдалечен спътник на Марс." },
          io: { name: "Йо", desc: "Най-вулканично активният спътник на Юпитер и в цялата Слънчева система." },
          europa: { name: "Европа", desc: "Леден спътник на Юпитер, под чиято кора се крие подповърхностен океан." },
          ganymede: { name: "Ганимед", desc: "Най-големият спътник в Слънчевата система — по-голям от планетата Меркурий." },
          callisto: { name: "Калисто", desc: "Древен ледено-каменен спътник на Юпитер, покрит с кратери." },
          titan: { name: "Титан", desc: "Най-големият спътник на Сатурн с плътна атмосфера и езера от течни въглеводороди." },
          enceladus: { name: "Енцелад", desc: "Леден спътник на Сатурн с гейзери от водна пара на южния полюс." },
          miranda: { name: "Миранда", desc: "Необичаен спътник на Уран с гигантски каньони и разнообразен релеф." },
          triton: { name: "Тритон", desc: "Най-големият спътник на Нептун с ретроградна орбита и азотни гейзери." }
        }
      },

      mn: {
        pageTitle: "Папайрусын нэрэмжит сансрын адал явдал",
        welcomeTitle: "ПАПАЙРУСЫН НЭРЭМЖИТ САНСРЫН АДАЛ ЯВДАЛД ТАВТАЙ МОРИЛ!",
        welcomeSub: "АГУУ ПАПАЙРУС ТАНД МЭНДЧИЛЖ БАЙНА! АДАЛ ЯВДАЛД БЭЛЭН ҮҮ?",
        startBtn: "АЯЛЛАА ЭХЛҮҮЛЭХ",
        mainTitle: "ПАПАЙРУСЫН НЭРЭМЖИТ САНСРЫН АДАЛ ЯВДАЛ",
        subtitle: "ПАПАЙРУСТАЙ ХАМТ САНСРЫГ СУДЛААРАЙ!",
        langLabel: "Хэл:",
        themeLabel: "Загварын сэдэв:",
        themeNormal: "Энгийн",
        themeHalloween: "Хэллоуин",
        themeWinter: "Өвлийн",
        themeDec16: "12-р сарын 16",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Нарны аймгийн гарагууд",
        moonsTitle: "Гарагуудын дагуулууд",
        closeModal: "Хаах",
        sansBtnTitle: "САНСЫН ШИНЭЧЛЭЛҮҮД",
        sansBtnSub: "ШИНЭ ХЭСГҮҮД",
        sansBadge: "ШИНЭ ХЭСГҮҮД",
        sansModalTitle: "САНСЫН ШИНЭЧЛЭЛҮҮД",
        sansModalText: "САНС ШИНЭ ХЭСЭГ БОЛОН НУУЦУУД НЭМЛЭЭ! САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА БОЛОН МЕЧТЫ ЧАРЛИ МОРНИНГСТАР ХЭСГҮҮДИЙГ ҮЗЭЭРЭЙ!",
        authorBtnTitle: "ТӨСЛИЙН ЗОХИОГЧИЙН ЗАРЛАЛ",
        authorBtnSub: "ЧУХАЛ МЭДЭГДЭЛ",
        authorBadge: "ЧУХАЛ",
        authorModalTitle: "ТӨСЛИЙН ЗОХИОГЧИЙН ЗАРЛАЛ",
        authorModalText: "СЭЙН БЭЭ, СУДЛААЧАА! «ПАПАЙРУСЫН НЭРЭМЖИТ САНСРЫН АДАЛ ЯВДАЛ» ТӨСӨЛ ТАСРАЛТГҮЙ ХӨГЖИЖ БАЙНА — ШИНЭ ЕРТӨНЦ, КАРТ БОЛОН ХЭСГҮҮД ЦЭСИЙН НАВИГАЦИД ТАНЫГ ХҮЛЭЭЖ БАЙНА!",
        winterGreeting: "АГУУ ПАПАЙРУСААС ӨВЛИЙН БОЛОН ШИНЭ ЖИЛИЙН МЭНД ХҮРГЭЕ!",
        dec16Greeting: "12-Р САРЫН 16-НЫ МЭНД! ПАПАЙРУСЫН САНСРЫН МЭНДЧИЛГЭЭ!",
        planets: {
          mercury: { name: "Буд", desc: "Нарны аймгийн Наранд хамгийн ойр бөгөөд хамгийн хурдан гараг." },
          venus: { name: "Сугар", desc: "Өтгөн агаар мандал, хүчтэй хүлэмжийн эффект бүхий хамгийн халуун гараг." },
          earth: { name: "Дэлхий", desc: "Манай төрөлх гэр бөгөөд амьдрал, далай тэнгистэй цорын ганц мэдэгдэж буй гараг." },
          mars: { name: "Ангараг", desc: "Нарны аймгийн хамгийн өндөр уул болох Олимп галт уул оршдог Улаан гараг." },
          jupiter: { name: "Бархасбадь", desc: "Алдарт Их Улаан Толбо бүхий Нарны аймгийн хамгийн том хийн аварга." },
          saturn: { name: "Санчир", desc: "Тод мөсөн болон чулуун цагиргуудаараа алдартай хийн аварга." },
          uranus: { name: "Тэнгэрийн ван", desc: "Нарыг «хажуугаараа хэвтэж» тойрон эргэдэг цэнхэр өнгийн мөсөн аварга." },
          neptune: { name: "Далайн ван", desc: "Хамгийн хүчтэй салхитай Нарны аймгийн хамгийн алслагдсан гараг." }
        },
        moons: {
          moon: { name: "Сар", desc: "Далайн түрлэг, татлагыг үүсгэдэг Дэлхийн байгалийн дагуул." },
          phobos: { name: "Фобос", desc: "Нам тойрог замд орших Ангараг гарагийн хамгийн том бөгөөд хамгийн ойр дагуул." },
          deimos: { name: "Деймос", desc: "Ангараг гарагийн хоёр дахь, жижиг бөгөөд илүү алслагдсан дагуул." },
          io: { name: "Ио", desc: "Бархасбадь болон бүх Нарны аймгийн галт уулын хамгийн идэвхтэй дагуул." },
          europa: { name: "Европа", desc: "Царцдасынх нь доор гадаргын доорх далай нуугдаж буй Бархасбадийн мөсөн дагуул." },
          ganymede: { name: "Ганимед", desc: "Нарны аймгийн хамгийн том дагуул — Буд гарагаас ч том." },
          callisto: { name: "Каллисто", desc: "Кратеруудаар бүрхэгдсэн Бархасбадийн эртний мөс-чулуун дагуул." },
          titan: { name: "Титан", desc: "Өтгөн агаар мандал, шингэн нүүрсустөрөгчийн нууртай Санчирын хамгийн том дагуул." },
          enceladus: { name: "Энцелад", desc: "Өмнөд туйлдаа усны уурын гейзертэй Санчирын мөсөн дагуул." },
          miranda: { name: "Миранда", desc: "Аварга хавцал, олон янзын гадаргуутай Тэнгэрийн ваны содон дагуул." },
          triton: { name: "Тритон", desc: "Ухрах тойрог зам, азотын гейзертэй Далайн ваны хамгийн том дагуул." }
        }
      },

      en: {
        pageTitle: "Space Adventure of Papyrus",
        welcomeTitle: "WELCOME TO THE SPACE ADVENTURE OF PAPYRUS!",
        welcomeSub: "THE GREAT PAPYRUS GREETS YOU! READY FOR ADVENTURE?",
        startBtn: "START JOURNEY",
        mainTitle: "SPACE ADVENTURE OF PAPYRUS",
        subtitle: "EXPLORE SPACE TOGETHER WITH PAPYRUS!",
        langLabel: "Language:",
        themeLabel: "Theme:",
        themeNormal: "Normal",
        themeHalloween: "Halloween",
        themeWinter: "Winter",
        themeDec16: "December 16",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Planets of the Solar System",
        moonsTitle: "Planetary Moons",
        closeModal: "Close",
        sansBtnTitle: "UPDATES FROM SANS",
        sansBtnSub: "NEW SECTIONS",
        sansBadge: "NEW SECTIONS",
        sansModalTitle: "UPDATES FROM SANS",
        sansModalText: "SANS ADDED NEW SECTIONS AND SECRETS! CHECK OUT САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА, AND МЕЧТЫ ЧАРЛИ МОРНИНГСТАР!",
        authorBtnTitle: "ANNOUNCEMENT FROM THE PROJECT AUTHOR",
        authorBtnSub: "IMPORTANT MESSAGE",
        authorBadge: "IMPORTANT",
        authorModalTitle: "ANNOUNCEMENT FROM THE PROJECT AUTHOR",
        authorModalText: "HELLO, EXPLORER! SPACE ADVENTURE OF PAPYRUS IS CONSTANTLY GROWING — NEW WORLDS, CARDS, AND SECTIONS ARE WAITING FOR YOU IN THE NAVIGATION!",
        winterGreeting: "HAPPY WINTER AND NEW YEAR FROM THE GREAT PAPYRUS!",
        dec16Greeting: "HAPPY DECEMBER 16! SPACE GREETINGS FROM PAPYRUS!",
        planets: {
          mercury: { name: "Mercury", desc: "The closest and fastest planet to the Sun in the Solar System." },
          venus: { name: "Venus", desc: "The hottest planet with a dense atmosphere and strong greenhouse effect." },
          earth: { name: "Earth", desc: "Our home world and the only known planet with life and oceans." },
          mars: { name: "Mars", desc: "The Red Planet, home to Olympus Mons — the tallest volcano in the system." },
          jupiter: { name: "Jupiter", desc: "The largest gas giant in the Solar System with the famous Great Red Spot." },
          saturn: { name: "Saturn", desc: "A gas giant famous for its bright icy and rocky rings." },
          uranus: { name: "Uranus", desc: "A blue ice giant that orbits the Sun lying on its side." },
          neptune: { name: "Neptune", desc: "The farthest planet in the Solar System with the strongest winds." }
        },
        moons: {
          moon: { name: "Moon", desc: "Earth's natural satellite that drives ocean tides." },
          phobos: { name: "Phobos", desc: "The largest and innermost moon of Mars in a low orbit." },
          deimos: { name: "Deimos", desc: "The second, smaller, and more distant moon of Mars." },
          io: { name: "Io", desc: "The most volcanically active moon of Jupiter and the Solar System." },
          europa: { name: "Europa", desc: "An icy moon of Jupiter hiding a subsurface ocean beneath its crust." },
          ganymede: { name: "Ganymede", desc: "The largest moon in the Solar System — larger than Mercury." },
          callisto: { name: "Callisto", desc: "An ancient icy-rocky moon of Jupiter covered in craters." },
          titan: { name: "Titan", desc: "Saturn's largest moon with a dense atmosphere and liquid hydrocarbon lakes." },
          enceladus: { name: "Enceladus", desc: "An icy moon of Saturn with water-vapor geysers at its south pole." },
          miranda: { name: "Miranda", desc: "An unusual moon of Uranus with giant canyons and varied terrain." },
          triton: { name: "Triton", desc: "Neptune's largest moon with a retrograde orbit and nitrogen geysers." }
        }
      }
    },

    atlas: (typeof global.SITE_TEXTS !== "undefined" && global.SITE_TEXTS.atlas) || {}
  };

  // Заполняем оставшиеся языки из ru/en fallback для раздела index
  SUPPORTED_LANGS.forEach((lang) => {
    if (!SITE_TEXTS.index[lang]) {
      SITE_TEXTS.index[lang] = {};
    }
    const fallback = SITE_TEXTS.index.en || SITE_TEXTS.index.ru;
    const target = SITE_TEXTS.index[lang];
    Object.keys(fallback).forEach((key) => {
      if (target[key] === undefined) {
        target[key] = fallback[key];
      }
    });
  });

  if (global.SITE_TEXTS && global.SITE_TEXTS.atlas) {
    SITE_TEXTS.atlas = global.SITE_TEXTS.atlas;
  }

  function formatTemplate(str, vars) {
    if (typeof str !== "string" || !vars) return str;
    return str.replace(/\{(\w+)\}/g, (_, name) =>
      vars[name] !== undefined ? String(vars[name]) : `{${name}}`
    );
  }

  function getCurrentLang() {
    const saved =
      (typeof localStorage !== "undefined" && localStorage.getItem("siteLanguage")) ||
      global.currentLanguage ||
      document.documentElement.lang ||
      "ru";
    return SUPPORTED_LANGS.includes(saved) ? saved : "ru";
  }

  function getSiteText(page, lang, key, vars) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : getCurrentLang();
    const pageDict = SITE_TEXTS[page] || {};
    const langDict = pageDict[activeLang] || pageDict.ru || {};
    const fallbackDict = pageDict.ru || {};
    const value = langDict[key] !== undefined ? langDict[key] : fallbackDict[key];
    return typeof value === "string" ? formatTemplate(value, vars) : value;
  }

  function applySiteTexts(lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : getCurrentLang();
    global.currentLanguage = activeLang;
    document.documentElement.lang = activeLang;

    const page = document.body?.dataset?.sitePage;
    if (page && SITE_TEXTS[page]) {
      const pageTitle = getSiteText(page, activeLang, "pageTitle");
      if (pageTitle) document.title = pageTitle;

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const text = getSiteText(page, activeLang, key);
        if (typeof text === "string") el.textContent = text;
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        const text = getSiteText(page, activeLang, key);
        if (typeof text === "string") el.setAttribute("placeholder", text);
      });

      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        const text = getSiteText(page, activeLang, key);
        if (typeof text === "string") el.setAttribute("aria-label", text);
      });
    }

    global.dispatchEvent(
      new CustomEvent("site:langchange", { detail: { lang: activeLang } })
    );
  }

  global.SITE_TEXTS = SITE_TEXTS;
  global.getSiteText = getSiteText;
  global.applySiteTexts = applySiteTexts;
})(window);
(() => {
    "use strict";

    const STORAGE_KEY = "site_lang";
    const LEGACY_STORAGE_KEY = "siteLanguage";
    const SUPPORTED_LANGS = ["ru", "kk", "cs", "en", "de", "fr", "es", "it", "pl", "nl", "uk", "bg", "mn"];

    const INDEX_TEXTS = {
        ru: {
            moonsHeading: "🌙 Спутники планет",
            moonsSubtitle: "Исследуй спутники Солнечной системы и узнай больше о космических мирах.",
            planets: {
                mercury: { name: "Меркурий", desc: "Ближайшая к Солнцу планета." },
                venus: { name: "Венера", desc: "Самая горячая планета." },
                earth: { name: "Земля", desc: "Наш родной дом." },
                mars: { name: "Марс", desc: "Красная планета." },
                jupiter: { name: "Юпитер", desc: "Крупнейшая планета Солнечной системы." },
                saturn: { name: "Сатурн", desc: "Планета с великолепными кольцами." },
                uranus: { name: "Уран", desc: "Ледяной гигант." },
                neptune: { name: "Нептун", desc: "Самая далёкая планета." },
                pluto: { name: "Плутон", desc: "Карликовая планета пояса Койпера." }
            },
            moons: {
                moon: { icon: "🌕", name: "Луна", desc: "Луна — естественный спутник Земли." },
                phobos: { icon: "🔴", name: "Фобос", desc: "Фобос — крупнейший и ближайший спутник Марса." },
                deimos: { icon: "🔴", name: "Деймос", desc: "Деймос — небольшой спутник Марса." },
                io: { icon: "🟠", name: "Ио", desc: "Ио — спутник Юпитера с чрезвычайно активными вулканами." },
                europa: { icon: "🧊", name: "Европа", desc: "Европа — ледяной спутник Юпитера." },
                ganymede: { icon: "🌑", name: "Ганимед", desc: "Ганимед — крупнейший спутник Солнечной системы." },
                callisto: { icon: "🌑", name: "Каллисто", desc: "Каллисто — один из крупнейших спутников Юпитера." },
                titan: { icon: "🪐", name: "Титан", desc: "Титан — крупнейший спутник Сатурна." },
                enceladus: { icon: "❄️", name: "Энцелад", desc: "Энцелад — небольшой ледяной спутник Сатурна." },
                triton: { icon: "🔵", name: "Тритон", desc: "Тритон — крупнейший спутник Нептуна." }
            }
        },
        en: {
            moonsHeading: "🌙 Planetary Moons",
            moonsSubtitle: "Explore the moons of the Solar System and learn more about cosmic worlds.",
            planets: {
                mercury: { name: "Mercury", desc: "The closest planet to the Sun." },
                venus: { name: "Venus", desc: "The hottest planet." },
                earth: { name: "Earth", desc: "Our home world." },
                mars: { name: "Mars", desc: "The Red Planet." },
                jupiter: { name: "Jupiter", desc: "The largest planet in the Solar System." },
                saturn: { name: "Saturn", desc: "The planet with magnificent rings." },
                uranus: { name: "Uranus", desc: "An ice giant." },
                neptune: { name: "Neptune", desc: "The farthest planet." },
                pluto: { name: "Pluto", desc: "A dwarf planet in the Kuiper belt." }
            },
            moons: {
                moon: { icon: "🌕", name: "Moon", desc: "The Moon is Earth's natural satellite." },
                phobos: { icon: "🔴", name: "Phobos", desc: "Phobos is the largest and closest moon of Mars." },
                deimos: { icon: "🔴", name: "Deimos", desc: "Deimos is a small moon of Mars." },
                io: { icon: "🟠", name: "Io", desc: "Io is a moon of Jupiter with extremely active volcanoes." },
                europa: { icon: "🧊", name: "Europa", desc: "Europa is an icy moon of Jupiter." },
                ganymede: { icon: "🌑", name: "Ganymede", desc: "Ganymede is the largest moon in the Solar System." },
                callisto: { icon: "🌑", name: "Callisto", desc: "Callisto is one of the largest moons of Jupiter." },
                titan: { icon: "🪐", name: "Titan", desc: "Titan is the largest moon of Saturn." },
                enceladus: { icon: "❄️", name: "Enceladus", desc: "Enceladus is a small icy moon of Saturn." },
                triton: { icon: "🔵", name: "Triton", desc: "Triton is the largest moon of Neptune." }
            }
        },
        uk: {
            moonsHeading: "🌙 Супутники планет",
            moonsSubtitle: "Досліджуй супутники Сонячної системи та дізнавайся більше про космічні світи.",
            planets: {
                mercury: { name: "Меркурій", desc: "Найближча до Сонця планета." },
                venus: { name: "Венера", desc: "Найгарячіша планета." },
                earth: { name: "Земля", desc: "Наш рідний дім." },
                mars: { name: "Марс", desc: "Червона планета." },
                jupiter: { name: "Юпітер", desc: "Найбільша планета Сонячної системи." },
                saturn: { name: "Сатурн", desc: "Планета з чудовими кільцями." },
                uranus: { name: "Уран", desc: "Крижаний гігант." },
                neptune: { name: "Нептун", desc: "Найдальша планета." },
                pluto: { name: "Плутон", desc: "Карликова планета поясу Койпера." }
            },
            moons: {
                moon: { icon: "🌕", name: "Місяць", desc: "Місяць — природний супутник Землі." },
                phobos: { icon: "🔴", name: "Фобос", desc: "Фобос — найбільший і найближчий супутник Марса." },
                deimos: { icon: "🔴", name: "Деймос", desc: "Деймос — невеликий супутник Марса." },
                io: { icon: "🟠", name: "Іо", desc: "Іо — супутник Юпітера з надзвичайно активними вулканами." },
                europa: { icon: "🧊", name: "Європа", desc: "Європа — крижаний супутник Юпітера." },
                ganymede: { icon: "🌑", name: "Ганімед", desc: "Ганімед — найбільший супутник Сонячної системи." },
                callisto: { icon: "🌑", name: "Каллісто", desc: "Каллісто — один із найбільших супутників Юпітера." },
                titan: { icon: "🪐", name: "Титан", desc: "Титан — найбільший супутник Сатурна." },
                enceladus: { icon: "❄️", name: "Енцелад", desc: "Енцелад — невеликий крижаний супутник Сатурна." },
                triton: { icon: "🔵", name: "Тритон", desc: "Тритон — найбільший супутник Нептуна." }
            }
        },
        bg: {
            moonsHeading: "🌙 Спътници на планетите",
            moonsSubtitle: "Изследвай спътниците в Слънчевата система и научи повече за космическите светове.",
            planets: {
                mercury: { name: "Меркурий", desc: "Най-близката до Слънцето планета." },
                venus: { name: "Венера", desc: "Най-горещата планета." },
                earth: { name: "Земя", desc: "Нашият роден дом." },
                mars: { name: "Марс", desc: "Червената планета." },
                jupiter: { name: "Юпитер", desc: "Най-голямата планета в Слънчевата система." },
                saturn: { name: "Сатурн", desc: "Планетата с великолепни пръстени." },
                uranus: { name: "Уран", desc: "Леден гигант." },
                neptune: { name: "Нептун", desc: "Най-далечната планета." },
                pluto: { name: "Плутон", desc: "Планета джудже от пояса на Кайпер." }
            },
            moons: {
                moon: { icon: "🌕", name: "Луна", desc: "Луната е естествен спътник на Земята." },
                phobos: { icon: "🔴", name: "Фобос", desc: "Фобос е най-големият и най-близък спътник на Марс." },
                deimos: { icon: "🔴", name: "Деймос", desc: "Деймос е малък спътник на Марс." },
                io: { icon: "🟠", name: "Йо", desc: "Йо е спътник на Юпитер с изключително активни вулкани." },
                europa: { icon: "🧊", name: "Европа", desc: "Европа е леден спътник на Юпитер." },
                ganymede: { icon: "🌑", name: "Ганимед", desc: "Ганимед е най-големият спътник в Слънчевата система." },
                callisto: { icon: "🌑", name: "Калисто", desc: "Калисто е един от най-големите спътници на Юпитер." },
                titan: { icon: "🪐", name: "Титан", desc: "Титан е най-големият спътник на Сатурн." },
                enceladus: { icon: "❄️", name: "Енцелад", desc: "Енцелад е малък леден спътник на Сатурн." },
                triton: { icon: "🔵", name: "Тритон", desc: "Тритон е най-големият спътник на Нептун." }
            }
        },
        mn: {
            moonsHeading: "🌙 Гаригийн дагуулууд",
            moonsSubtitle: "Нарны аймгийн дагуулуудыг судалж, сансрын ертөнцүүдийн талаар илүү ихийг мэдэж аваарай.",
            planets: {
                mercury: { name: "Буд", desc: "Нартай хамгийн ойр гараг." },
                venus: { name: "Сугар", desc: "Хамгийн халуун гараг." },
                earth: { name: "Дэлхий", desc: "Бидний төрөлх гэр." },
                mars: { name: "Ангараг", desc: "Улаан гараг." },
                jupiter: { name: "Бархасбадь", desc: "Нарны аймгийн хамгийн том гараг." },
                saturn: { name: "Санчир", desc: "Гайхамшигт цагирагтай гараг." },
                uranus: { name: "Тэнгэрийн ван", desc: "Мөсөн аварга гараг." },
                neptune: { name: "Далайн ван", desc: "Хамгийн алслагдмал гараг." },
                pluto: { name: "Дэлхий ваавай / Плутон", desc: "Койперын бүсийн одой гараг." }
            },
            moons: {
                moon: { icon: "🌕", name: "Сар", desc: "Сар бол Дэлхийн байгалийн дагуул юм." },
                phobos: { icon: "🔴", name: "Фобос", desc: "Фобос бол Ангарагийн хамгийн том бөгөөд хамгийн ойрын дагуул юм." },
                deimos: { icon: "🔴", name: "Деймос", desc: "Деймос бол Ангарагийн жижиг дагуул юм." },
                io: { icon: "🟠", name: "Ио", desc: "Ио бол маш идэвхтэй галт уулстай Бархасбадийн дагуул юм." },
                europa: { icon: "🧊", name: "Европа", desc: "Европа бол Бархасбадийн мөсөн дагуул юм." },
                ganymede: { icon: "🌑", name: "Ганимед", desc: "Ганимед бол Нарны аймгийн хамгийн том дагуул юм." },
                callisto: { icon: "🌑", name: "Каллисто", desc: "Каллисто бол Бархасбадийн хамгийн том дагуулуудын нэг юм." },
                titan: { icon: "🪐", name: "Титан", desc: "Титан бол Санчирын хамгийн том дагуул юм." },
                enceladus: { icon: "❄️", name: "Энцелад", desc: "Энцелад бол Санчирын жижиг мөсөн дагуул юм." },
                triton: { icon: "🔵", name: "Тритон", desc: "Тритон бол Далайн вангаас хамгийн том дагуул юм." }
            }
        }
    };

    const baseEntry = (indexEntry, newYearTitle, wishPlaceholder, backHome) => ({
        common: { backHome },
        newYear: { title: newYearTitle, wishPlaceholder },
        index: indexEntry
    });

    window.SITE_TEXTS = {
        ru: baseEntry(INDEX_TEXTS.ru, "🌌 Новогоднее поздравление — 2027 год", "Загадай желание под бой курантов...", "← На главную"),
        kk: baseEntry(INDEX_TEXTS.ru, "🌌 Жаңа жылдық құттықтау — 2027 жыл", "2027 жылға тілек тілеңіз...", "← Басты бетке"),
        cs: baseEntry(INDEX_TEXTS.ru, "🌌 Novoroční přání — 2027", "Přijďte si něco přát...", "← Na hlavní stránku"),
        en: baseEntry(INDEX_TEXTS.en, "🌌 New Year's Greeting — 2027", "Make a wish as the clock chimes...", "← Back to Home"),
        de: baseEntry(INDEX_TEXTS.ru, "🌌 Neujahrsgruß — 2027", "Wünsch dir etwas für 2027...", "← Zur Startseite"),
        fr: baseEntry(INDEX_TEXTS.ru, "🌌 Vœux du Nouvel An — 2027", "Faites un vœu pour 2027...", "← Accueil"),
        es: baseEntry(INDEX_TEXTS.ru, "🌌 Felicitación de Año Nuevo — 2027", "Pide un deseo para 2027...", "← Inicio"),
        it: baseEntry(INDEX_TEXTS.ru, "🌌 Auguri di Buon Anno — 2027", "Esprimi un desiderio per il 2027...", "← Home"),
        pl: baseEntry(INDEX_TEXTS.ru, "🌌 Noworoczne życzenia — 2027", "Złóż życzenie na 2027...", "← Strona główna"),
        nl: baseEntry(INDEX_TEXTS.ru, "🌌 Nieuwjaarswens — 2027", "Doe een wens voor 2027...", "← Naar home"),
        uk: baseEntry(INDEX_TEXTS.uk, "🌌 Новорічне привітання — 2027 рік", "Загадай бажання на 2027 рік...", "← На головну"),
        bg: baseEntry(INDEX_TEXTS.bg, "🌌 Новогодишен поздрав — 2027", "Пожелай си нещо за 2027...", "← Към началото"),
        mn: baseEntry(INDEX_TEXTS.mn, "🌌 Шинэ жилийн мэндчилгээ — 2027", "2027 оны хүслээ шивнээрэй...", "← Нүүр хуудас")
    };

    function resolveLang(lang) {
        if (lang && SUPPORTED_LANGS.includes(lang)) return lang;
        const fromUrl = new URLSearchParams(window.location.search).get("lang");
        if (fromUrl && SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
        try {
            const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
            if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
        } catch (_) {}
        return "ru";
    }

    function getByPath(obj, path) {
        return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
    }

    window.getSiteText = function getSiteText(path, lang) {
        const activeLang = resolveLang(lang || window.currentLanguage);
        const dict = window.SITE_TEXTS[activeLang] || window.SITE_TEXTS.ru;
        const fallbackDict = window.SITE_TEXTS.ru;
        return getByPath(dict, path) ?? getByPath(fallbackDict, path) ?? "";
    };

    window.applyDomTranslations = function applyDomTranslations(lang) {
        const activeLang = resolveLang(lang || window.currentLanguage);
        document.querySelectorAll("[data-i18n]").forEach((node) => {
            const val = window.getSiteText(node.dataset.i18n, activeLang);
            if (typeof val === "string") node.textContent = val;
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
            const val = window.getSiteText(node.dataset.i18nPlaceholder, activeLang);
            if (typeof val === "string") node.setAttribute("placeholder", val);
        });
    };

    window.setSiteLanguage = function setSiteLanguage(lang) {
        const target = SUPPORTED_LANGS.includes(lang) ? lang : "ru";
        window.currentLanguage = target;
        document.documentElement.lang = target;
        try {
            localStorage.setItem(STORAGE_KEY, target);
            localStorage.setItem(LEGACY_STORAGE_KEY, target);
        } catch (_) {}

        window.applyDomTranslations(target);
        window.dispatchEvent(new CustomEvent("site:langchange", { detail: { lang: target } }));
    };

    window.currentLanguage = resolveLang();
})();
(function (global) {
  "use strict";

  const SUPPORTED_LANGS = [
    "ru", "kk", "cs", "en", "de", "fr", "es", "it", "pl", "nl", "uk", "bg", "mn"
  ];

  const SITE_TEXTS = {
    atlas: {
      ru: {
        pageTitle: "Космический атлас: Великий Папайрус",
        headerTitle: "🌌 Космический атлас Великого Папайруса",
        backBtn: "← Вернуться назад",
        searchPlaceholder: "Поиск космического объекта...",
        searchAria: "Поиск космического объекта",
        muteBtn: "🔇 Выкл. звук",
        unmuteBtn: "🔊 Вкл. звук",
        infoDefaultTitle: "Выбери объект",
        infoDefaultText: "Нажми на любую карточку ниже, чтобы Папайрус рассказал тебе подробности!",
        questHeading: "🎯 Задание исследователя",
        questProgress: "Изучено: {count} из {total}",
        achievementsHeading: "🏆 Достижения",
        achExplorerTitle: "Начинающий астроном",
        achExplorerDesc: "Изучи 5 объектов",
        achMasterTitle: "Мастер космоса",
        achMasterDesc: "Изучи все {total} объектов",
        achBossTitle: "Победитель босса",
        achBossDesc: "Выиграй космическую викторину",
        quizBtn: "🧠 Космическая викторина",
        bossBtn: "👾 Сразиться с боссом",
        quizTitle: "Космическая викторина Папайруса",
        quizProgress: "Вопрос {current} из {total} • Очки: {score}",
        quizCorrect: "НЬЕХЕХЕ! БЛЕСТЯЩИЙ ОТВЕТ! +1 ОЧКО ВЕЛИКОЛЕПИЯ!",
        quizWrong: "ОЙ-ОЙ! НЕ ТОТ ОТВЕТ! ПРАВИЛЬНО: {answer}",
        quizFinishTitle: "ВИКТОРИНА ЗАВЕРШЕНА!",
        quizFinishSummary: "ТВОЙ РЕЗУЛЬТАТ: {score} ИЗ {total}!",
        quizFinishPerfect: "ТЫ АБСОЛЮТНЫЙ ГЕНИЙ КОСМОСА! ПАПАЙРУС ГОРДИТСЯ ТОБОЙ!",
        quizFinishGood: "ОТЛИЧНЫЙ РЕЗУЛЬТАТ! ЕЩЁ ЧУТЬ-ЧУТЬ И ТЫ СТАНЕШЬ МАСТЕРОМ!",
        quizFinishTryAgain: "НЕ ПЕРЕЖИВАЙ! ПОВТОРИ АТЛАС И ПОПРОБУЙ СНОВА!",
        quizRestartBtn: "🔄 Сыграть ещё раз",
        bossTitle: "Битва с Космическим Боссом",
        bossProgress: "Раунд {current} из {total}",
        bossCorrect: "ПРЯМОЕ ПОПАДАНИЕ! БОСС ПОТЕРЯЛ 20 HP!",
        bossWrong: "ПРОМАХ! БОСС АТАКУЕТ! ТЫ ПОТЕРЯЛ 34 HP! ПРАВИЛЬНО: {answer}",
        bossWinTitle: "ПОБЕДА! БОСС ПОВЕРЖЕН!",
        bossWinText: "ТЫ ЗАЩИТИЛ ГАЛАКТИКУ! ДОСТИЖЕНИЕ «ПОБЕДИТЕЛЬ БОССА» РАЗБЛОКИРОВАНО!",
        bossLoseTitle: "ПОРАЖЕНИЕ! КОРАБЛЬ ПОВРЕЖДЁН!",
        bossLoseText: "БОСС ОКАЗАЛСЯ СИЛЬНЕЕ В ЭТОТ РАЗ. ПОПРОБУЙ СНОВА!",
        bossRestartBtn: "⚔️ Сразиться снова",
        closeBtn: "Закрыть",
        objects: {
          sun: {
            name: "Солнце",
            badge: "Звезда",
            desc: "НЬЕХЕХЕ! ЭТО ЖЕ СОЛНЦЕ — НАША ГЛАВНАЯ ЗВЕЗДА! ОНО НАСТОЛЬКО ОГРОМНОЕ, ЧТО ВНУТРИ НЕГО ПОМЕСТИЛОСЬ БЫ БОЛЬШЕ МИЛЛИОНА ЗЕМЕЛЬ! БЕЗ НЕГО МОИ СПАГЕТТИ НИКОГДА БЫ НЕ СОГРЕЛИСЬ!"
          },
          earth: {
            name: "Земля",
            badge: "Планета",
            desc: "НАШ РОДНОЙ ДОМ! ЕДИНСТВЕННАЯ ИЗВЕСТНАЯ ПЛАНЕТА С ЖИЗНЬЮ, ОКЕАНАМИ И САМЫМИ ВКУСНЫМИ СПАГЕТТИ ВО ВСЕЛЕННОЙ! НЬЕХЕХЕ!"
          },
          mars: {
            name: "Марс",
            badge: "Планета",
            desc: "КРАСНАЯ ПЛАНЕТА! ЗДЕСЬ НАХОДИТСЯ ВУЛКАН ОЛИМП — САМАЯ ВЫСОКАЯ ГОРА В СОЛНЕЧНОЙ СИСТЕМЕ! ИДЕАЛЬНОЕ МЕСТО ДЛЯ ТРЕНИРОВОК ВЕЛИКОГО ПАПАЙРУСА!"
          },
          pluto: {
            name: "Плутон",
            badge: "Карликовая",
            desc: "МАЛЕНЬКИЙ, НО ОЧЕНЬ ГОРДЫЙ! ХОТЬ ЕГО И НАЗВАЛИ КАРЛИКОВОЙ ПЛАНЕТОЙ, У НЕГО ЕСТЬ ОГРОМНОЕ ЛЕДЯНОЕ СЕРДЦЕ! ПАПАЙРУС ВСЁ РАВНО СЧИТАЕТ ЕГО НАСТОЯЩИМ ГЕРОЕМ!"
          },
          mercury: {
            name: "Меркурий",
            badge: "Планета",
            desc: "САМАЯ БЛИЗКАЯ К СОЛНЦУ И САМАЯ БЫСТРАЯ ПЛАНЕТА! ОН НОСИТСЯ ПО ОРБИТЕ ТАК БЫСТРО, ЧТО ГОД ТАМ ДЛИТСЯ ВСЕГО 88 ДНЕЙ!"
          },
          venus: {
            name: "Венера",
            badge: "Планета",
            desc: "САМАЯ ГОРЯЧАЯ ПЛАНЕТА СОЛНЕЧНОЙ СИСТЕМЫ! ЕЁ ПЛОТНЫЕ ОБЛАКА УДЕРЖИВАЮТ ТЕПЛО ТАК СИЛЬНО, ЧТО ТАМ ЖАРЧЕ, ЧЕМ В ДУХОВКЕ ДЛЯ СПАГЕТТИ!"
          },
          uranus: {
            name: "Уран",
            badge: "Ледяной гигант",
            desc: "ЛЕДЯНОЙ ГИГАНТ, КОТОРЫЙ ВРАЩАЕТСЯ ЛЁЖА НА БОКУ! ОН ГОЛУБОГО ЦВЕТА ИЗ-ЗА МЕТАНА В АТМОСФЕРЕ И ОЧЕНЬ СТИЛЬНО ВЫГЛЯДИТ!"
          },
          moon: {
            name: "Луна",
            badge: "Спутник",
            desc: "ВЕРНЫЙ СПУТНИК ЗЕМЛИ! ОНА УПРАВЛЯЕТ ПРИЛИВАМИ И ОТЛИВАМИ В ОКЕАНАХ И СВЕТИТ НОЧЬЮ, ОТРАЖАЯ СОЛНЕЧНЫЙ СВЕТ!"
          },
          jupiter: {
            name: "Юпитер",
            badge: "Газовый гигант",
            desc: "КОРОЛЬ ПЛАНЕТ! САМЫЙ БОЛЬШОЙ ГАЗОВЫЙ ГИГАНТ В СОЛНЕЧНОЙ СИСТЕМЕ! ЕГО БОЛЬШОЕ КРАСНОЕ ПЯТНО — ЭТО ГИГАНТСКИЙ ШТОРМ, КОТОРЫЙ БУШУЕТ СОТНИ ЛЕТ!"
          },
          saturn: {
            name: "Сатурн",
            badge: "Газовый гигант",
            desc: "ВЛАСТЕЛИН КОЛЕЦ! ЕГО ВЕЛИКОЛЕПНЫЕ КОЛЬЦА СОСТОЯТ ИЗ МИЛЛИАРДОВ КУСОЧКОВ ЛЬДА И КАМНЯ! ОНИ ПОЧТИ ТАКИЕ ЖЕ ВЕЛИКОЛЕПНЫЕ, КАК Я!"
          },
          neptune: {
            name: "Нептун",
            badge: "Ледяной гигант",
            desc: "САМАЯ ДАЛЬНЯЯ ПЛАНЕТА СОЛНЕЧНОЙ СИСТЕМЫ! ТАМ ДУЮТ САМЫЕ СИЛЬНЫЕ СВЕРХЗВУКОВЫЕ ВЕТРЫ ВО ВСЕЙ СИСТЕМЕ!"
          }
        },
        quizQuestions: [
          {
            q: "Какая планета самая большая в Солнечной системе?",
            options: ["Сатурн", "Юпитер", "Нептун", "Земля"],
            correct: 1
          },
          {
            q: "Какая планета самая горячая в Солнечной системе?",
            options: ["Меркурий", "Марс", "Венера", "Юпитер"],
            correct: 2
          },
          {
            q: "Какая планета знаменита своими яркими ледяными кольцами?",
            options: ["Сатурн", "Уран", "Марс", "Меркурий"],
            correct: 0
          },
          {
            q: "На какой планете находится вулкан Олимп — самая высокая гора?",
            options: ["Земля", "Венера", "Марс", "Плутон"],
            correct: 2
          },
          {
            q: "Какая планета вращается вокруг Солнца «лёжа на боку»?",
            options: ["Нептун", "Уран", "Сатурн", "Меркурий"],
            correct: 1
          },
          {
            q: "Сколько длится год на Меркурии?",
            options: ["365 дней", "88 дней", "687 дней", "12 дней"],
            correct: 1
          },
          {
            q: "Чем является Солнце?",
            options: ["Планетой", "Спутником", "Звездой", "Кометой"],
            correct: 2
          },
          {
            q: "Какой объект является естественным спутником Земли?",
            options: ["Фобос", "Титан", "Луна", "Европа"],
            correct: 2
          },
          {
            q: "Какая планета находится дальше всех от Солнца?",
            options: ["Уран", "Сатурн", "Юпитер", "Нептун"],
            correct: 3
          },
          {
            q: "К какому классу объектов сейчас относится Плутон?",
            options: ["Газовый гигант", "Карликовая планета", "Звезда", "Астероид"],
            correct: 1
          }
        ],
        bossQuestions: [
          {
            q: "БОСС: Что такое Большое Красное Пятно на Юпитере?",
            options: ["Гигантский океан", "Огромный шторм", "Вулкан", "Тень спутника"],
            correct: 1
          },
          {
            q: "БОСС: Почему Уран и Нептун имеют голубой оттенок?",
            options: ["Из-за жидкой воды", "Из-за метана в атмосфере", "Из-за отражения Земли", "Из-за азотного снега"],
            correct: 1
          },
          {
            q: "БОСС: Из чего в основном состоят кольца Сатурна?",
            options: ["Из раскалённой лавы", "Из льда и камней", "Из облаков газа", "Из чистого золота"],
            correct: 1
          },
          {
            q: "БОСС: Почему на Венере жарче, чем на Меркурии?",
            options: ["Она ближе к Солнцу", "Из-за плотной атмосферы и парникового эффекта", "На ней больше вулканов", "Она быстрее вращается"],
            correct: 1
          },
          {
            q: "БОСС: Какой объект вызывает приливы и отливы на Земле?",
            options: ["Марс", "Луна", "Венера", "Юпитер"],
            correct: 1
          }
        ]
      },

      uk: {
        pageTitle: "Космічний атлас: Великий Папайрус",
        headerTitle: "🌌 Космічний атлас Великого Папайруса",
        backBtn: "← Повернутися назад",
        searchPlaceholder: "Пошук космічного об'єкта...",
        searchAria: "Пошук космічного об'єкта",
        muteBtn: "🔇 Вимк. звук",
        unmuteBtn: "🔊 Увімк. звук",
        infoDefaultTitle: "Обери об'єкт",
        infoDefaultText: "Натисни на будь-яку картку нижче, щоб Папайрус розповів тобі подробиці!",
        questHeading: "🎯 Завдання дослідника",
        questProgress: "Вивчено: {count} із {total}",
        achievementsHeading: "🏆 Досягнення",
        achExplorerTitle: "Астроном-початківець",
        achExplorerDesc: "Вивчи 5 об'єктів",
        achMasterTitle: "Майстер космосу",
        achMasterDesc: "Вивчи всі {total} об'єктів",
        achBossTitle: "Переможець боса",
        achBossDesc: "Виграй космічну вікторину",
        quizBtn: "🧠 Космічна вікторина",
        bossBtn: "👾 Битися з босом",
        quizTitle: "Космічна вікторина Папайруса",
        quizProgress: "Питання {current} із {total} • Очки: {score}",
        quizCorrect: "НЬЄХЕХЕ! БЛИСКУЧА ВІДПОВІДЬ! +1 ОЧКО ВЕЛИЧІ!",
        quizWrong: "ОЙ-ОЙ! НЕ ТА ВІДПОВІДЬ! ПРАВИЛЬНО: {answer}",
        quizFinishTitle: "ВІКТОРИНУ ЗАВЕРШЕНО!",
        quizFinishSummary: "ТВІЙ РЕЗУЛЬТАТ: {score} ІЗ {total}!",
        quizFinishPerfect: "ТИ АБСОЛЮТНИЙ ГЕНІЙ КОСМОСУ! ПАПАЙРУС ПИШАЄТЬСЯ ТОБОЮ!",
        quizFinishGood: "ЧУДОВИЙ РЕЗУЛЬТАТ! ЩЕ ТРОХИ І ТИ СТАНЕШ МАЙСТРОМ!",
        quizFinishTryAgain: "НЕ ХВИЛЮЙСЯ! ПОВТОРИ АТЛАС І СПРОБУЙ ЗНОВУ!",
        quizRestartBtn: "🔄 Зіграти ще раз",
        bossTitle: "Битва з Космічним Босом",
        bossProgress: "Раунд {current} із {total}",
        bossCorrect: "ПРЯМЕ ВЛУЧАННЯ! БОС ВТРАТИВ 20 HP!",
        bossWrong: "ПРОМАХ! БОС АТАКУЄ! ТИ ВТРАТИВ 34 HP! ПРАВИЛЬНО: {answer}",
        bossWinTitle: "ПЕРЕМОГА! БОСА ПЕРЕМОЖЕНО!",
        bossWinText: "ТИ ЗАХИСТИВ ГАЛАКТИКУ! ДОСЯГНЕННЯ «ПЕРЕМОЖЕЦЬ БОСА» РОЗБЛОКОВАНО!",
        bossLoseTitle: "ПОРАЗКА! КОРАБЕЛЬ ПОШКОДЖЕНО!",
        bossLoseText: "БОС ВИЯВИВСЯ СИЛЬНІШИМ ЦЬОГО РАЗУ. СПРОБУЙ ЗНОВУ!",
        bossRestartBtn: "⚔️ Битися знову",
        closeBtn: "Закрити",
        objects: {
          sun: {
            name: "Сонце",
            badge: "Зірка",
            desc: "НЬЄХЕХЕ! ЦЕ Ж СОНЦЕ — НАША ГОЛОВНА ЗІРКА! ВОНО НАСТІЛЬКИ ВЕЛИЧЕЗНЕ, ЩО ВСЕРЕДИНІ НЬОГО ПОМІСТИЛОСЯ Б ПОНАД МІЛЬЙОН ЗЕМЕЛЬ! БЕЗ НЬОГО МОЇ СПАГЕТІ НІКОЛИ Б НЕ ЗІГРІЛИСЯ!"
          },
          earth: {
            name: "Земля",
            badge: "Планета",
            desc: "НАШ РІДНИЙ ДІМ! ЄДИНА ВІДОМА ПЛАНЕТА З ЖИТТЯМ, ОКЕАНАМИ ТА НАЙСМАЧНІШИМИ СПАГЕТІ У ВСЕСВІТІ! НЬЄХЕХЕ!"
          },
          mars: {
            name: "Марс",
            badge: "Планета",
            desc: "ЧЕРВОНА ПЛАНЕТА! ТУТ ЗНАХОДИТЬСЯ ВУЛКАН ОЛІМП — НАЙВИЩА ГОРА В СОНЯЧНІЙ СИСТЕМІ! ІДЕАЛЬНЕ МІСЦЕ ДЛЯ ТРЕНУВАНЬ ВЕЛИКОГО ПАПАЙРУСА!"
          },
          pluto: {
            name: "Плутон",
            badge: "Карликова",
            desc: "МАЛЕНЬКИЙ, АЛЕ ДУЖЕ ГОРДИЙ! ХОЧ ЙОГО І НАЗВАЛИ КАРЛИКОВОЮ ПЛАНЕТОЮ, У НЬОГО Є ВЕЛИЧЕЗНЕ КРИЖАНЕ СЕРЦЕ! ПАПАЙРУС ВСЕ ОДНО ВВАЖАЄ ЙОГО СПРАВЖНІМ ГЕРОЄМ!"
          },
          mercury: {
            name: "Меркурій",
            badge: "Планета",
            desc: "НАЙБЛИЖЧА ДО СОНЦЯ І НАЙШВИДША ПЛАНЕТА! ВІН МЧИТЬ ОРБІТОЮ ТАК ШВИДКО, ЩО РІК ТАМ ТРИВАЄ ЛИШЕ 88 ДНІВ!"
          },
          venus: {
            name: "Венера",
            badge: "Планета",
            desc: "НАЙГАРЯЧІША ПЛАНЕТА СОНЯЧНОЇ СИСТЕМИ! ЇЇ ЩІЛЬНІ ХМАРИ УТРИМУЮТЬ ТЕПЛО ТАК СИЛЬНО, ЩО ТАМ СПЕКОТНІШЕ, НІЖ У ДУХОВЦІ ДЛЯ СПАГЕТІ!"
          },
          uranus: {
            name: "Уран",
            badge: "Крижаний гігант",
            desc: "КРИЖАНИЙ ГІГАНТ, ЯКИЙ ОБЕРТАЄТЬСЯ ЛЕЖАЧИ НА БОЦІ! ВІН БЛАКИТНОГО КОЛЬОРУ ЧЕРЕЗ МЕТАН В АТМОСФЕРІ І ДУЖЕ СТИЛЬНО ВИГЛЯДАЄ!"
          },
          moon: {
            name: "Місяць",
            badge: "Супутник",
            desc: "ВІРНИЙ СУПУТНИК ЗЕМЛІ! ВІН КЕРУЄ ПРИПЛИВАМИ ТА ВІДПЛИВАМИ В ОКЕАНАХ І СВІТИТЬ ВНОЧІ, ВІДБИВАЮЧИ СОНЯЧНЕ СВІТЛО!"
          },
          jupiter: {
            name: "Юпітер",
            badge: "Газовий гігант",
            desc: "КОРОЛЬ ПЛАНЕТ! НАЙБІЛЬШИЙ ГАЗОВИЙ ГІГАНТ У СОНЯЧНІЙ СИСТЕМІ! ЙОГО ВЕЛИКА ЧЕРВОНА ПЛЯМА — ЦЕ ГІГАНТСЬКИЙ ШТОРМ, ЩО ВИРУЄ СОТНІ РОКІВ!"
          },
          saturn: {
            name: "Сатурн",
            badge: "Газовий гігант",
            desc: "ВОЛОДАР КІЛЕЦЬ! ЙОГО ЧУДОВІ КІЛЬЦЯ СКЛАДАЮТЬСЯ З МІЛЬЯРДІВ ШМАТОЧКІВ ЛЬОДУ ТА КАМЕНЮ! ВОНИ МАЙЖЕ ТАКІ Ж ВЕЛИЧНІ, ЯК Я!"
          },
          neptune: {
            name: "Нептун",
            badge: "Крижаний гігант",
            desc: "НАЙДАЛЬША ПЛАНЕТА СОНЯЧНОЇ СИСТЕМИ! ТАМ ДМУТЬ НАЙСИЛЬНІШІ НАДЗВУКОВІ ВІТРИ В УСІЙ СИСТЕМІ!"
          }
        },
        quizQuestions: [
          {
            q: "Яка планета найбільша в Сонячній системі?",
            options: ["Сатурн", "Юпітер", "Нептун", "Земля"],
            correct: 1
          },
          {
            q: "Яка планета найгарячіша в Сонячній системі?",
            options: ["Меркурій", "Марс", "Венера", "Юпітер"],
            correct: 2
          },
          {
            q: "Яка планета знаменита своїми яскравими крижаними кільцями?",
            options: ["Сатурн", "Уран", "Марс", "Меркурій"],
            correct: 0
          },
          {
            q: "На якій планеті знаходиться вулкан Олімп — найвища гора?",
            options: ["Земля", "Венера", "Марс", "Плутон"],
            correct: 2
          },
          {
            q: "Яка планета обертається навколо Сонця «лежачи на боці»?",
            options: ["Нептун", "Уран", "Сатурн", "Меркурій"],
            correct: 1
          },
          {
            q: "Скільки триває рік на Меркурії?",
            options: ["365 днів", "88 днів", "687 днів", "12 днів"],
            correct: 1
          },
          {
            q: "Чим є Сонце?",
            options: ["Планетою", "Супутником", "Зіркою", "Кометою"],
            correct: 2
          },
          {
            q: "Який об'єкт є природним супутником Землі?",
            options: ["Фобос", "Титан", "Місяць", "Європа"],
            correct: 2
          },
          {
            q: "Яка планета знаходиться найдалі від Сонця?",
            options: ["Уран", "Сатурн", "Юпітер", "Нептун"],
            correct: 3
          },
          {
            q: "До якого класу об'єктів зараз належить Плутон?",
            options: ["Газовий гігант", "Карликова планета", "Зірка", "Астероїд"],
            correct: 1
          }
        ],
        bossQuestions: [
          {
            q: "БОС: Що таке Велика Червона Пляма на Юпітері?",
            options: ["Гігантський океан", "Величезний шторм", "Вулкан", "Тінь супутника"],
            correct: 1
          },
          {
            q: "БОС: Чому Уран і Нептун мають блакитний відтінок?",
            options: ["Через рідку воду", "Через метан в атмосфері", "Через відбиття Землі", "Через азотний сніг"],
            correct: 1
          },
          {
            q: "БОС: З чого здебільшого складаються кільця Сатурна?",
            options: ["З розпеченої лави", "З льоду та каміння", "З хмар газу", "З чистого золота"],
            correct: 1
          },
          {
            q: "БОС: Чому на Венері спекотніше, ніж на Меркурії?",
            options: ["Вона ближче до Сонця", "Через щільну атмосферу та парниковий ефект", "На ній більше вулканів", "Вона швидше обертається"],
            correct: 1
          },
          {
            q: "БОС: Який об'єкт викликає припливи та відпливи на Землі?",
            options: ["Марс", "Місяць", "Венера", "Юпітер"],
            correct: 1
          }
        ]
      },

      bg: {
        pageTitle: "Космически атлас: Великият Папайрус",
        headerTitle: "🌌 Космически атлас на Великия Папайрус",
        backBtn: "← Назад",
        searchPlaceholder: "Търсене на космически обект...",
        searchAria: "Търсене на космически обект",
        muteBtn: "🔇 Изкл. звук",
        unmuteBtn: "🔊 Вкл. звук",
        infoDefaultTitle: "Избери обект",
        infoDefaultText: "Натисни върху която и да е карта по-долу, за да ти разкаже Папайрус подробности!",
        questHeading: "🎯 Задача на изследователя",
        questProgress: "Изучени: {count} от {total}",
        achievementsHeading: "🏆 Постижения",
        achExplorerTitle: "Начинаещ астроном",
        achExplorerDesc: "Изучи 5 обекта",
        achMasterTitle: "Майстор на космоса",
        achMasterDesc: "Изучи всички {total} обекта",
        achBossTitle: "Победител на боса",
        achBossDesc: "Спечели космическата викторина",
        quizBtn: "🧠 Космическа викторина",
        bossBtn: "👾 Бий се с боса",
        quizTitle: "Космическа викторина на Папайрус",
        quizProgress: "Въпрос {current} от {total} • Точки: {score}",
        quizCorrect: "НЬЕХЕХЕ! БЛЕСТЯЩ ОТГОВОР! +1 ТОЧКА ВЕЛИКОЛЕПИЕ!",
        quizWrong: "ОЙ-ОЙ! ГРЕШЕН ОТГОВОР! ПРАВИЛНО: {answer}",
        quizFinishTitle: "ВИКТОРИНАТА ПРИКЛЮЧИ!",
        quizFinishSummary: "ТВОЯТ РЕЗУЛТАТ: {score} ОТ {total}!",
        quizFinishPerfect: "ТИ СИ АБСОЛЮТЕН ГЕНИЙ НА КОСМОСА! ПАПАЙРУС СЕ ГОРДЕЕ С ТЕБ!",
        quizFinishGood: "ОТЛИЧЕН РЕЗУЛТАТ! ОЩЕ МАЛКО И ЩЕ СТАНЕШ МАЙСТОР!",
        quizFinishTryAgain: "НЕ СЕ ПРИТЕСНЯВАЙ! ПРЕГОВОРИ АТЛАСА И ОПИТАЙ ОТНОВО!",
        quizRestartBtn: "🔄 Играй отново",
        bossTitle: "Битка с Космическия Бос",
        bossProgress: "Рунд {current} от {total}",
        bossCorrect: "ТОЧНО ПОПАДЕНИЕ! БОСЪТ ЗАГУБИ 20 HP!",
        bossWrong: "ПРОПУСК! БОСЪТ АТАКУВА! ЗАГУБИ 34 HP! ПРАВИЛНО: {answer}",
        bossWinTitle: "ПОБЕДА! БОСЪТ Е ПОБЕДЕН!",
        bossWinText: "ТИ ЗАЩИТИ ГАЛАКТИКАТА! ПОСТИЖЕНИЕТО «ПОБЕДИТЕЛ НА БОСА» Е ОТКЛЮЧЕНО!",
        bossLoseTitle: "ПОРАЖЕНИЕ! КОРАБЪТ Е ПОВРЕДЕН!",
        bossLoseText: "БОСЪТ СЕ ОКАЗА ПО-СИЛЕН ТОЗИ ПЪТ. ОПИТАЙ ОТНОВО!",
        bossRestartBtn: "⚔️ Бий се отново",
        closeBtn: "Затвори",
        objects: {
          sun: {
            name: "Слънце",
            badge: "Звезда",
            desc: "НЬЕХЕХЕ! ТОВА Е СЛЪНЦЕТО — НАШАТА ГЛАВНА ЗВЕЗДА! ТО Е ТОЛКОВА ОГРОМНО, ЧЕ ВЪТРЕ В НЕГО БИХА СЕ ПОБРАЛИ ПОВЕЧЕ ОТ МИЛИОН ЗЕМИ! БЕЗ НЕГО МОИТЕ СПАГЕТИ НИКОГА НЕ БИХА СЕ СТОПЛИЛИ!"
          },
          earth: {
            name: "Земя",
            badge: "Планета",
            desc: "НАШИЯТ РОДЕН ДОМ! ЕДИНСТВЕНАТА ИЗВЕСТНА ПЛАНЕТА С ЖИВОТ, ОКЕАНИ И НАЙ-ВКУСНИТЕ СПАГЕТИ ВЪВ ВСЕЛЕНАТА! НЬЕХЕХЕ!"
          },
          mars: {
            name: "Марс",
            badge: "Планета",
            desc: "ЧЕРВЕНАТА ПЛАНЕТА! ТУК СЕ НАМИРА ВУЛКАНЪТ ОЛИМП — НАЙ-ВИСОКАТА ПЛАНИНА В СЛЪНЧЕВАТА СИСТЕМА! ИДЕАЛНО МЯСТО ЗА ТРЕНИРОВКИ НА ВЕЛИКИЯ ПАПАЙРУС!"
          },
          pluto: {
            name: "Плутон",
            badge: "Джудже",
            desc: "МАЛЪК, НО МНОГО ГОРД! МАКАР ДА ГО НАРЕКОХА ПЛАНЕТА ДЖУДЖЕ, ТОЙ ИМА ОГРОМНО ЛЕДЕНО СЪРЦЕ! ПАПАЙРУС ВСЕ ПАК ГО СМЯТА ЗА ИСТИНСКИ ГЕРОЙ!"
          },
          mercury: {
            name: "Меркурий",
            badge: "Планета",
            desc: "НАЙ-БЛИЗКАТА ДО СЛЪНЦЕТО И НАЙ-БЪРЗАТА ПЛАНЕТА! ТОЙ СЕ НОСИ ПО ОРБИТАТА ТОЛКОВА БЪРЗО, ЧЕ ГОДИНАТА ТАМ ТРАЕ САМО 88 ДНИ!"
          },
          venus: {
            name: "Венера",
            badge: "Планета",
            desc: "НАЙ-ГОРЕЩАТА ПЛАНЕТА В СЛЪНЧЕВАТА СИСТЕМА! ПЛЪТНИТЕ Ѝ ОБЛАЦИ ЗАДЪРЖАТ ТОПЛИНАТА ТОЛКОВА СИЛНО, ЧЕ ТАМ Е ПО-ГОРЕЩО, ОТКОЛКОТО ВЪВ ФУРНА ЗА СПАГЕТИ!"
          },
          uranus: {
            name: "Уран",
            badge: "Леден гигант",
            desc: "ЛЕДЕН ГИГАНТ, КОЙТО СЕ ВЪРТИ ЛЕГНАЛ НАСТРАНИ! ТОЙ Е СИН НА ЦВЯТ ЗАРАДИ МЕТАНА В АТМОСФЕРАТА И ИЗГЛЕЖДА МНОГО СТИЛНО!"
          },
          moon: {
            name: "Луна",
            badge: "Спътник",
            desc: "ВЕРНИЯТ СПЪТНИК НА ЗЕМЯТА! ТЯ УПРАВЛЯВА ПРИЛИВИТЕ И ОТЛИВИТЕ В ОКЕАНИТЕ И СВЕТИ ПРЕЗ НОЩТА, ОТРАЗЯВАЙКИ СЛЪНЧЕВАТА СВЕТЛИНА!"
          },
          jupiter: {
            name: "Юпитер",
            badge: "Газов гигант",
            desc: "КРАЛЯТ НА ПЛАНЕТИТЕ! НАЙ-ГОЛЕМИЯТ ГАЗОВ ГИГАНТ В СЛЪНЧЕВАТА СИСТЕМА! НЕГОВОТО ГОЛЯМО ЧЕРВЕНО ПЕТНО Е ГИГАНТСКА БУРЯ, КОЯТО БУШУВА ОТ СТОТИЦИ ГОДИНИ!"
          },
          saturn: {
            name: "Сатурн",
            badge: "Газов гигант",
            desc: "ВЛАСТЕЛИНЪТ НА ПРЪСТЕНИТЕ! ВЕЛИКОЛЕПНИТЕ МУ ПРЪСТЕНИ СЕ СЪСТОЯТ ОТ МИЛИАРДИ ПАРЧЕНЦА ЛЕД И КАМЪК! ТЕ СА ПОЧТИ ТОЛКОВА ВЕЛИКОЛЕПНИ, КОЛКОТО И АЗ!"
          },
          neptune: {
            name: "Нептун",
            badge: "Леден гигант",
            desc: "НАЙ-ДАЛЕЧНАТА ПЛАНЕТА В СЛЪНЧЕВАТА СИСТЕМА! ТАМ ДУХАТ НАЙ-СИЛНИТЕ СВРЪХЗВУКОВИ ВЕТРОВЕ В ЦЯЛАТА СИСТЕМА!"
          }
        },
        quizQuestions: [
          {
            q: "Коя планета е най-голяма в Слънчевата система?",
            options: ["Сатурн", "Юпитер", "Нептун", "Земя"],
            correct: 1
          },
          {
            q: "Коя планета е най-гореща в Слънчевата система?",
            options: ["Меркурий", "Марс", "Венера", "Юпитер"],
            correct: 2
          },
          {
            q: "Коя планета е прочута с ярките си ледени пръстени?",
            options: ["Сатурн", "Уран", "Марс", "Меркурий"],
            correct: 0
          },
          {
            q: "На коя планета се намира вулканът Олимп — най-високата планина?",
            options: ["Земя", "Венера", "Марс", "Плутон"],
            correct: 2
          },
          {
            q: "Коя планета се върти около Слънцето «легнала настрани»?",
            options: ["Нептун", "Уран", "Сатурн", "Меркурий"],
            correct: 1
          },
          {
            q: "Колко дни трае годината на Меркурий?",
            options: ["365 дни", "88 дни", "687 дни", "12 дни"],
            correct: 1
          },
          {
            q: "Какво е Слънцето?",
            options: ["Планета", "Спътник", "Звезда", "Комета"],
            correct: 2
          },
          {
            q: "Кой обект е естествен спътник на Земята?",
            options: ["Фобос", "Титан", "Луна", "Европа"],
            correct: 2
          },
          {
            q: "Коя планета се намира най-далеч от Слънцето?",
            options: ["Уран", "Сатурн", "Юпитер", "Нептун"],
            correct: 3
          },
          {
            q: "Към кой клас обекти спада Плутон днес?",
            options: ["Газов гигант", "Планета джудже", "Звезда", "Астероид"],
            correct: 1
          }
        ],
        bossQuestions: [
          {
            q: "БОС: Какво представлява Голямото червено петно на Юпитер?",
            options: ["Гигантски океан", "Огромна буря", "Вулкан", "Сянка на спътник"],
            correct: 1
          },
          {
            q: "БОС: Защо Уран и Нептун имат син оттенък?",
            options: ["Заради течна вода", "Заради метан в атмосферата", "Заради отражение на Земята", "Заради азотен сняг"],
            correct: 1
          },
          {
            q: "БОС: От какво основно се състоят пръстените на Сатурн?",
            options: ["От разтопена лава", "От лед и камъни", "От газови облаци", "От чисто злато"],
            correct: 1
          },
          {
            q: "БОС: Защо на Венера е по-горещо, отколкото на Меркурий?",
            options: ["По-близо е до Слънцето", "Заради плътната атмосфера и парниковия ефект", "Има повече вулкани", "Върти се по-бързо"],
            correct: 1
          },
          {
            q: "БОС: Кой обект предизвиква приливите и отливите на Земята?",
            options: ["Марс", "Луна", "Венера", "Юпитер"],
            correct: 1
          }
        ]
      },

      mn: {
        pageTitle: "Сансрын атлас: Агуу Папайрус",
        headerTitle: "🌌 Агуу Папайрусын сансрын атлас",
        backBtn: "← Буцах",
        searchPlaceholder: "Сансрын биет хайх...",
        searchAria: "Сансрын биет хайх",
        muteBtn: "🔇 Дуу хаах",
        unmuteBtn: "🔊 Дуу нээх",
        infoDefaultTitle: "Биет сонгоно уу",
        infoDefaultText: "Папайрус танд дэлгэрэнгүй ярьж өгөхийн тулд доорх дурын карт дээр дарна уу!",
        questHeading: "🎯 Судлаачийн даалгавар",
        questProgress: "Судалсан: {count} / {total}",
        achievementsHeading: "🏆 Амжилтууд",
        achExplorerTitle: "Анхан шатны одон оронч",
        achExplorerDesc: "5 биет судлах",
        achMasterTitle: "Сансрын мастер",
        achMasterDesc: "Бүх {total} биетийг судлах",
        achBossTitle: "Боссыг ялагч",
        achBossDesc: "Сансрын асуулт хариултад ялах",
        quizBtn: "🧠 Сансрын асуулт хариулт",
        bossBtn: "👾 Босстой тулалдах",
        quizTitle: "Папайрусын сансрын асуулт хариулт",
        quizProgress: "Асуулт {current} / {total} • Оноо: {score}",
        quizCorrect: "НЬЕХЕХЕ! ГАЙХАЛТАЙ ХАРИУЛТ! +1 СҮР ЖАВХЛАНГИЙН ОНОО!",
        quizWrong: "ӨӨ! БУРУУ ХАРИУЛТ! ЗӨВ НЬ: {answer}",
        quizFinishTitle: "АСУУЛТ ХАРИУЛТ ДУУСЛАА!",
        quizFinishSummary: "ТАНЫ ҮР ДҮН: {total}-ААС {score}!",
        quizFinishPerfect: "ТА БОЛ САНСРЫН ЖИНХЭНЭ СУУТ УХААНТАН! ПАПАЙРУС ТАНААР БАХАРХАЖ БАЙНА!",
        quizFinishGood: "САЙН ҮР ДҮН! ДАХИАД ЖААХАН ХИЧЭЭВЭЛ МАСТЕР БОЛНО!",
        quizFinishTryAgain: "САНАА ЗОВОЛТГҮЙ! АТЛАСАА ДАВТААД ДАХИН ОРОЛДООРОЙ!",
        quizRestartBtn: "🔄 Дахин тоглох",
        bossTitle: "Сансрын Босстой хийх тулаан",
        bossProgress: "Үе {current} / {total}",
        bossCorrect: "ШУУД ОНОВ! БОСС 20 HP АЛДЛАА!",
        bossWrong: "АЛДЛАА! БОСС ДОВТОЛЖ БАЙНА! ТА 34 HP АЛДЛАА! ЗӨВ НЬ: {answer}",
        bossWinTitle: "ЯЛАЛТ! БОСС ЯЛАГДЛАА!",
        bossWinText: "ТА ГАЛАКТИКИЙГ ХАМГААЛЛАА! «БОССЫГ ЯЛАГЧ» АМЖИЛТ НЭЭГДЛЭЭ!",
        bossLoseTitle: "ЯЛАГДАЛ! ХӨЛӨГ ГЭМТЛЭЭ!",
        bossLoseText: "ЭНЭ УДАА БОСС ИЛҮҮ ХҮЧТЭЙ БАЙЛАА. ДАХИН ОРОЛДООРОЙ!",
        bossRestartBtn: "⚔️ Дахин тулалдах",
        closeBtn: "Хаах",
        objects: {
          sun: {
            name: "Нар",
            badge: "Од",
            desc: "НЬЕХЕХЕ! ЭНЭ БОЛ НАР — МАНАЙ ГОЛ ОД! ТЭР МАШ АВАРГА ТОМ БӨГӨӨД ДОТОР НЬ САЯ ГАРУЙ ДЭЛХИЙ БАГТАНА! ТҮҮНГҮЙГЭЭР МИНИЙ ШПАГЕТТИ ХЭЗЭЭ Ч ХАЛАХГҮЙ БАЙСАН!"
          },
          earth: {
            name: "Дэлхий",
            badge: "Гараг",
            desc: "МАНАЙ ТӨРӨЛХ ГЭР! АМЬДРАЛ, ДАЛАЙ ТЭНГИС БОЛОН ОРЧЛОНГИЙН ХАМГИЙН АМТТАЙ ШПАГЕТТИТЭЙ ЦОРЫН ГАНЦ МЭДЭГДЭЖ БУЙ ГАРАГ! НЬЕХЕХЕ!"
          },
          mars: {
            name: "Ангараг",
            badge: "Гараг",
            desc: "УЛААН ГАРАГ! ЭНД НАРНЫ АЙМГИЙН ХАМГИЙН ӨНДӨР УУЛ БОЛОХ ОЛИМП ГАЛТ УУЛ БАЙДАГ! АГУУ ПАПАЙРУСЫН БЭЛТГЭЛ ХИЙХЭД ТӨГС ГАЗАР!"
          },
          pluto: {
            name: "Дэлхий ван",
            badge: "Одой гараг",
            desc: "ЖИЖИГХЭН Ч ГЭСЭН МАШ БАХАРХАЛТАЙ! ОДОЙ ГАРАГ ГЭЖ НЭРЛЭСЭН Ч ТҮҮНД АВАРГА ТОМ МӨСӨН ЗҮРХ БИЙ! ПАПАЙРУС ТҮҮНИЙГ ЖИНХЭНЭ БААТАР ГЭЖ ҮЗДЭГ!"
          },
          mercury: {
            name: "Буд",
            badge: "Гараг",
            desc: "НАРАНД ХАМГИЙН ОЙР БӨГӨӨД ХАМГИЙН ХУРДАН ГАРАГ! ТЭР ТОЙРОГ ЗАМААРАА МАШ ХУРДАН ДАВХИДАГ ТУЛ ТЭНД НЭГ ЖИЛ ЕРДӨӨ 88 ХОНОГ ҮРГЭЛЖИЛДЭГ!"
          },
          venus: {
            name: "Сугар",
            badge: "Гараг",
            desc: "НАРНЫ АЙМГИЙН ХАМГИЙН ХАЛУУН ГАРАГ! ТҮҮНИЙ ӨТГӨН ҮҮЛ ДУЛААНЫГ МАШ ХҮЧТЭЙ БАРЬДАГ ТУЛ ШПАГЕТТИ ШАРАХ ШҮҮГЭЭНЭЭС Ч ХАЛУУН БАЙДАГ!"
          },
          uranus: {
            name: "Тэнгэрийн ван",
            badge: "Мөсөн аварга",
            desc: "ХАЖУУГААРАА ХЭВТЭЭГЭЭРЭЭ ЭРГЭДЭГ МӨСӨН АВАРГА! АГААР МАНДАЛ ДАХЬ МЕТАНААС БОЛЖ ЦЭНХЭР ӨНГӨТЭЙ БӨГӨӨД МАШ ЗАГВАРЛАГ ХАРАГДДАГ!"
          },
          moon: {
            name: "Сар",
            badge: "Дагуул",
            desc: "ДЭЛХИЙН ҮНЭНЧ ДАГУУЛ! ТЭР ДАЛАЙН ТҮРЛЭГ, ТАТЛАГЫГ УДИРДАЖ, ШӨНӨДӨӨ НАРНЫ ГЭРЛИЙГ ОЙЛГОН ГЭРЭЛТДЭГ!"
          },
          jupiter: {
            name: "Бархасбадь",
            badge: "Хийн аварга",
            desc: "ГАРАГУУДЫН ХААН! НАРНЫ АЙМГИЙН ХАМГИЙН ТОМ ХИЙН АВАРГА! ТҮҮНИЙ ИХ УЛААН ТОЛБО БОЛ ОЛОН ЗУУН ЖИЛ ШУУРЧ БУЙ АВАРГА ШУУРГА ЮМ!"
          },
          saturn: {
            name: "Санчир",
            badge: "Хийн аварга",
            desc: "ЦАГИРГИЙН ЭЗЭН! ТҮҮНИЙ ГАЙХАМШИГТ ЦАГИРАГУУД НЬ ТЭРБУМ ТЭРБУМ МӨС, ЧУЛУУНЫ ХЭЛТЭРХИЙНЭЭС ТОГТДОГ! ТЭД НАДТАЙ БАРАГ Л АДИЛХАН СҮР ЖАВХЛАНТАЙ!"
          },
          neptune: {
            name: "Далайн ван",
            badge: "Мөсөн аварга",
            desc: "НАРНЫ АЙМГИЙН ХАМГИЙН АЛСЛАГДСАН ГАРАГ! ТЭНД БҮХ СИСТЕМИЙН ХАМГИЙН ХҮЧТЭЙ ДУУНААС ХУРДАН САЛХИ ШУУРДАГ!"
          }
        },
        quizQuestions: [
          {
            q: "Нарны аймгийн хамгийн том гараг аль нь вэ?",
            options: ["Санчир", "Бархасбадь", "Далайн ван", "Дэлхий"],
            correct: 1
          },
          {
            q: "Нарны аймгийн хамгийн халуун гараг аль нь вэ?",
            options: ["Буд", "Ангараг", "Сугар", "Бархасбадь"],
            correct: 2
          },
          {
            q: "Тод мөсөн цагиргуудаараа алдартай гараг аль нь вэ?",
            options: ["Санчир", "Тэнгэрийн ван", "Ангараг", "Буд"],
            correct: 0
          },
          {
            q: "Хамгийн өндөр уул болох Олимп галт уул аль гараг дээр байдаг вэ?",
            options: ["Дэлхий", "Сугар", "Ангараг", "Дэлхий ван"],
            correct: 2
          },
          {
            q: "Нарыг «хажуугаараа хэвтэж» тойрон эргэдэг гараг аль нь вэ?",
            options: ["Далайн ван", "Тэнгэрийн ван", "Санчир", "Буд"],
            correct: 1
          },
          {
            q: "Буд гараг дээр нэг жил хэдэн хоног үргэлжилдэг вэ?",
            options: ["365 хоног", "88 хоног", "687 хоног", "12 хоног"],
            correct: 1
          },
          {
            q: "Нар гэж юу вэ?",
            options: ["Гараг", "Дагуул", "Од", "Сүүлт од"],
            correct: 2
          },
          {
            q: "Дэлхийн байгалийн дагуул аль нь вэ?",
            options: ["Фобос", "Титан", "Сар", "Европа"],
            correct: 2
          },
          {
            q: "Нарнаас хамгийн хол оршдог гараг аль нь вэ?",
            options: ["Тэнгэрийн ван", "Санчир", "Бархасбадь", "Далайн ван"],
            correct: 3
          },
          {
            q: "Дэлхий ван одоо ямар ангиллын биетэд багтдаг вэ?",
            options: ["Хийн аварга", "Одой гараг", "Од", "Солир"],
            correct: 1
          }
        ],
        bossQuestions: [
          {
            q: "БОСС: Бархасбадь гараг дээрх Их Улаан Толбо гэж юу вэ?",
            options: ["Аварга далай", "Асар том шуурга", "Галт уул", "Дагуулын сүүдэр"],
            correct: 1
          },
          {
            q: "БОСС: Тэнгэрийн ван болон Далайн ван яагаад цэнхэр туяатай байдаг вэ?",
            options: ["Шингэн уснаас болж", "Агаар мандал дахь метанаас болж", "Дэлхийн тусгалаас болж", "Азотын цаснаас болж"],
            correct: 1
          },
          {
            q: "БОСС: Санчирын цагирагууд голчлон юунаас бүрддэг вэ?",
            options: ["Хайлсан лаавнаас", "Мөс болон чулуунаас", "Хийн үүлнээс", "Цэвэр алтнаас"],
            correct: 1
          },
          {
            q: "БОСС: Сугар гараг яагаад Будаас илүү халуун байдаг вэ?",
            options: ["Наранд илүү ойрхон", "Өтгөн агаар мандал болон хүлэмжийн эффектийн улмаас", "Илүү олон галт уултай", "Илүү хурдан эргэдэг"],
            correct: 1
          },
          {
            q: "БОСС: Дэлхий дээрх далайн түрлэг, татлагыг аль биет үүсгэдэг вэ?",
            options: ["Ангараг", "Сар", "Сугар", "Бархасбадь"],
            correct: 1
          }
        ]
      },

      en: {
        pageTitle: "Space Atlas: The Great Papyrus",
        headerTitle: "🌌 Space Atlas of the Great Papyrus",
        backBtn: "← Go Back",
        searchPlaceholder: "Search space object...",
        searchAria: "Search space object",
        muteBtn: "🔇 Mute",
        unmuteBtn: "🔊 Unmute",
        infoDefaultTitle: "Choose an object",
        infoDefaultText: "Click any card below so Papyrus can tell you all the details!",
        questHeading: "🎯 Explorer Quest",
        questProgress: "Explored: {count} of {total}",
        achievementsHeading: "🏆 Achievements",
        achExplorerTitle: "Rookie Astronomer",
        achExplorerDesc: "Explore 5 objects",
        achMasterTitle: "Space Master",
        achMasterDesc: "Explore all {total} objects",
        achBossTitle: "Boss Vanquisher",
        achBossDesc: "Win the space quiz battle",
        quizBtn: "🧠 Space Quiz",
        bossBtn: "👾 Fight the Boss",
        quizTitle: "Papyrus's Space Quiz",
        quizProgress: "Question {current} of {total} • Score: {score}",
        quizCorrect: "NYEHEHE! BRILLIANT ANSWER! +1 POINT OF GREATNESS!",
        quizWrong: "OH NO! WRONG ANSWER! CORRECT: {answer}",
        quizFinishTitle: "QUIZ COMPLETE!",
        quizFinishSummary: "YOUR SCORE: {score} OUT OF {total}!",
        quizFinishPerfect: "YOU ARE AN ABSOLUTE SPACE GENIUS! PAPYRUS IS PROUD OF YOU!",
        quizFinishGood: "GREAT RESULT! JUST A LITTLE MORE AND YOU'LL BE A MASTER!",
        quizFinishTryAgain: "DON'T WORRY! REVIEW THE ATLAS AND TRY AGAIN!",
        quizRestartBtn: "🔄 Play Again",
        bossTitle: "Space Boss Battle",
        bossProgress: "Round {current} of {total}",
        bossCorrect: "DIRECT HIT! THE BOSS LOST 20 HP!",
        bossWrong: "MISS! THE BOSS ATTACKS! YOU LOST 34 HP! CORRECT: {answer}",
        bossWinTitle: "VICTORY! BOSS DEFEATED!",
        bossWinText: "YOU PROTECTED THE GALAXY! ACHIEVEMENT 'BOSS VANQUISHER' UNLOCKED!",
        bossLoseTitle: "DEFEAT! SHIP DAMAGED!",
        bossLoseText: "THE BOSS WAS STRONGER THIS TIME. TRY AGAIN!",
        bossRestartBtn: "⚔️ Fight Again",
        closeBtn: "Close",
        objects: {
          sun: {
            name: "Sun",
            badge: "Star",
            desc: "NYEHEHE! IT'S THE SUN — OUR MAIN STAR! IT IS SO HUGE THAT MORE THAN A MILLION EARTHS COULD FIT INSIDE IT! WITHOUT IT, MY SPAGHETTI WOULD NEVER GET WARM!"
          },
          earth: {
            name: "Earth",
            badge: "Planet",
            desc: "OUR HOME PLANET! THE ONLY KNOWN PLANET WITH LIFE, OCEANS, AND THE TASTIEST SPAGHETTI IN THE UNIVERSE! NYEHEHE!"
          },
          mars: {
            name: "Mars",
            badge: "Planet",
            desc: "THE RED PLANET! HOME TO OLYMPUS MONS — THE TALLEST VOLCANO IN THE SOLAR SYSTEM! THE PERFECT TRAINING SPOT FOR THE GREAT PAPYRUS!"
          },
          pluto: {
            name: "Pluto",
            badge: "Dwarf Planet",
            desc: "SMALL, YET VERY PROUD! EVEN THOUGH IT WAS CALLED A DWARF PLANET, IT HAS A GIANT ICY HEART! PAPYRUS STILL CONSIDERS IT A TRUE HERO!"
          },
          mercury: {
            name: "Mercury",
            badge: "Planet",
            desc: "THE CLOSEST AND FASTEST PLANET TO THE SUN! IT RACES AROUND ITS ORBIT SO FAST THAT A YEAR LASTS ONLY 88 DAYS!"
          },
          venus: {
            name: "Venus",
            badge: "Planet",
            desc: "THE HOTTEST PLANET IN THE SOLAR SYSTEM! ITS THICK CLOUDS TRAP HEAT SO STRONGLY THAT IT'S HOTTER THAN A SPAGHETTI OVEN!"
          },
          uranus: {
            name: "Uranus",
            badge: "Ice Giant",
            desc: "AN ICE GIANT THAT SPINS LYING ON ITS SIDE! IT'S BLUE BECAUSE OF METHANE IN ITS ATMOSPHERE AND LOOKS VERY STYLISH!"
          },
          moon: {
            name: "Moon",
            badge: "Satellite",
            desc: "EARTH'S LOYAL SATELLITE! IT CONTROLS OCEAN TIDES AND SHINES AT NIGHT BY REFLECTING SUNLIGHT!"
          },
          jupiter: {
            name: "Jupiter",
            badge: "Gas Giant",
            desc: "KING OF THE PLANETS! THE LARGEST GAS GIANT IN THE SOLAR SYSTEM! ITS GREAT RED SPOT IS A GIANT STORM RAGING FOR HUNDREDS OF YEARS!"
          },
          saturn: {
            name: "Saturn",
            badge: "Gas Giant",
            desc: "LORD OF THE RINGS! ITS MAGNIFICENT RINGS ARE MADE OF BILLIONS OF PIECES OF ICE AND ROCK! ALMOST AS MAGNIFICENT AS ME!"
          },
          neptune: {
            name: "Neptune",
            badge: "Ice Giant",
            desc: "THE FARTHEST PLANET IN THE SOLAR SYSTEM! THE STRONGEST SUPERSONIC WINDS IN THE ENTIRE SYSTEM BLOW THERE!"
          }
        },
        quizQuestions: [
          {
            q: "Which planet is the largest in the Solar System?",
            options: ["Saturn", "Jupiter", "Neptune", "Earth"],
            correct: 1
          },
          {
            q: "Which planet is the hottest in the Solar System?",
            options: ["Mercury", "Mars", "Venus", "Jupiter"],
            correct: 2
          },
          {
            q: "Which planet is famous for its bright icy rings?",
            options: ["Saturn", "Uranus", "Mars", "Mercury"],
            correct: 0
          },
          {
            q: "Which planet is home to Olympus Mons, the tallest volcano?",
            options: ["Earth", "Venus", "Mars", "Pluto"],
            correct: 2
          },
          {
            q: "Which planet orbits the Sun lying on its side?",
            options: ["Neptune", "Uranus", "Saturn", "Mercury"],
            correct: 1
          },
          {
            q: "How long is a year on Mercury?",
            options: ["365 days", "88 days", "687 days", "12 days"],
            correct: 1
          },
          {
            q: "What is the Sun?",
            options: ["A planet", "A moon", "A star", "A comet"],
            correct: 2
          },
          {
            q: "Which object is Earth's natural satellite?",
            options: ["Phobos", "Titan", "Moon", "Europa"],
            correct: 2
          },
          {
            q: "Which planet is farthest from the Sun?",
            options: ["Uranus", "Saturn", "Jupiter", "Neptune"],
            correct: 3
          },
          {
            q: "What class of object is Pluto currently classified as?",
            options: ["Gas giant", "Dwarf planet", "Star", "Asteroid"],
            correct: 1
          }
        ],
        bossQuestions: [
          {
            q: "BOSS: What is the Great Red Spot on Jupiter?",
            options: ["A giant ocean", "A massive storm", "A volcano", "A moon's shadow"],
            correct: 1
          },
          {
            q: "BOSS: Why do Uranus and Neptune have a blue tint?",
            options: ["Liquid water", "Methane in the atmosphere", "Earth's reflection", "Nitrogen snow"],
            correct: 1
          },
          {
            q: "BOSS: What are Saturn's rings mostly made of?",
            options: ["Molten lava", "Ice and rock", "Gas clouds", "Pure gold"],
            correct: 1
          },
          {
            q: "BOSS: Why is Venus hotter than Mercury?",
            options: ["It is closer to the Sun", "Thick atmosphere and greenhouse effect", "It has more volcanoes", "It spins faster"],
            correct: 1
          },
          {
            q: "BOSS: Which object causes ocean tides on Earth?",
            options: ["Mars", "Moon", "Venus", "Jupiter"],
            correct: 1
          }
        ]
      },

      kk: {
        pageTitle: "Ғарыш атласы: Ұлы Папайрус",
        headerTitle: "🌌 Ұлы Папайрустың ғарыш атласы",
        backBtn: "← Артқа қайту",
        searchPlaceholder: "Ғарыш нысанын іздеу...",
        searchAria: "Ғарыш нысанын іздеу",
        muteBtn: "🔇 Дыбысты өшіру",
        unmuteBtn: "🔊 Дыбысты қосу",
        infoDefaultTitle: "Нысанды таңдаңыз",
        infoDefaultText: "Папайрус егжей-тегжейлі айтып беруі үшін төмендегі кез келген картаны басыңыз!",
        questHeading: "🎯 Зерттеуші тапсырмасы",
        questProgress: "Зерттелді: {count} / {total}",
        achievementsHeading: "🏆 Жетістіктер",
        achExplorerTitle: "Жас астроном",
        achExplorerDesc: "5 нысанды зерттеңіз",
        achMasterTitle: "Ғарыш шебері",
        achMasterDesc: "Барлық {total} нысанды зерттеңіз",
        achBossTitle: "Босс жеңімпазы",
        achBossDesc: "Ғарыш викторинасын жеңіңіз",
        quizBtn: "🧠 Ғарыш викторинасы",
        bossBtn: "👾 Босспен шайқасу",
        quizTitle: "Папайрустың ғарыш викторинасы",
        quizProgress: "Сұрақ {current} / {total} • Ұпай: {score}",
        quizCorrect: "НЬЕХЕХЕ! ТАМАША ЖАУАП! +1 ҰЛЫЛЫҚ ҰПАЙЫ!",
        quizWrong: "ОЙ-ОЙ! ҚАТЕ ЖАУАП! ДҰРЫСЫ: {answer}",
        quizFinishTitle: "ВИКТОРИНА АЯҚТАЛДЫ!",
        quizFinishSummary: "СІЗДІҢ НӘТИЖЕҢІЗ: {total} ІШІНЕН {score}!",
        quizFinishPerfect: "СІЗ НАҒЫЗ ҒАРЫШ ДАНЫШПАНЫСЫЗ! ПАПАЙРУС СІЗБЕН МАҚТАНАДЫ!",
        quizFinishGood: "ЖАҚСЫ НӘТИЖЕ! ТАҒЫ БІРАЗ ТАЛПЫНСАҢЫЗ ШЕБЕР БОЛАСЫЗ!",
        quizFinishTryAgain: "УАЙЫМДАМАҢЫЗ! АТЛАСТЫ ҚАЙТАЛАП, ТАҒЫ БАЙҚАП КӨРІҢІЗ!",
        quizRestartBtn: "🔄 Қайта ойнау",
        bossTitle: "Ғарыш Боссымен шайқас",
        bossProgress: "Раунд {current} / {total}",
        bossCorrect: "ДӘЛ ТИДІ! БОСС 20 HP ЖОҒАЛТТЫ!",
        bossWrong: "МҮЛТ КЕТТІ! БОСС ШАБУЫЛДАЙДЫ! СІЗ 34 HP ЖОҒАЛТТЫҢЫЗ! ДҰРЫСЫ: {answer}",
        bossWinTitle: "ЖЕҢІС! БОСС ЖЕҢІЛДІ!",
        bossWinText: "СІЗ ГАЛАКТИКАНЫ ҚОРҒАДЫҢЫЗ! «БОСС ЖЕҢІМПАЗЫ» ЖЕТІСТІГІ АШЫЛДЫ!",
        bossLoseTitle: "ЖЕҢІЛІС! КЕМЕ ЗАҚЫМДАЛДЫ!",
        bossLoseText: "БҰЛ ЖОЛЫ БОСС КҮШТІРЕК БОЛДЫ. ҚАЙТА БАЙҚАП КӨРІҢІЗ!",
        bossRestartBtn: "⚔️ Қайта шайқасу",
        closeBtn: "Жабу",
        objects: {
          sun: { name: "Күн", badge: "Жұлдыз", desc: "НЬЕХЕХЕ! БҰЛ БІЗДІҢ БАСТЫ ЖҰЛДЫЗЫМЫЗ — КҮН! ОНЫҢ ІШІНЕ МИЛЛИОННАН АСТАМ ЖЕР СЫЙЫП КЕТЕДІ!" },
          earth: { name: "Жер", badge: "Ғаламшар", desc: "БІЗДІҢ ТУҒАН ҮЙІМІЗ! ТІРШІЛІГІ, МҰХИТТАРЫ ЖӘНЕ ЕҢ ДӘМДІ СПАГЕТТИІ БАР ЖАЛҒЫЗ ҒАЛАМШАР! НЬЕХЕХЕ!" },
          mars: { name: "Марс", badge: "Ғаламшар", desc: "ҚЫЗЫЛ ҒАЛАМШАР! МҰНДА КҮН ЖҮЙЕСІНДЕГІ ЕҢ БИІК ТАУ — ОЛИМП ЖАНАРТАУЫ ОРНАЛАСҚАН!" },
          pluto: { name: "Плутон", badge: "Ергежейлі", desc: "КІШКЕНТАЙ, БІРАҚ ӨТЕ МАҚТАНШАҚ! ЕРГЕЖЕЙЛІ ҒАЛАМШАР АТАЛСА ДА, ОНЫҢ АЛЫП МҰЗ ЖҮРЕГІ БАР!" },
          mercury: { name: "Меркурий", badge: "Ғаламшар", desc: "КҮНГЕ ЕҢ ЖАҚЫН ЖӘНЕ ЕҢ ЖЫЛДАМ ҒАЛАМШАР! ОНДА БІР ЖЫЛ БАР БОЛҒАНЫ 88 КҮНГЕ СОЗЫЛАДЫ!" },
          venus: { name: "Шолпан", badge: "Ғаламшар", desc: "КҮН ЖҮЙЕСІНДЕГІ ЕҢ ЫСТЫҚ ҒАЛАМШАР! ҚАЛЫҢ БҰЛТТАРЫ ЖЫЛУДЫ ҚАТТЫ ҰСТАП ТҰРАДЫ!" },
          uranus: { name: "Уран", badge: "Мұз алыбы", desc: "БҮЙІРІНЕН ЖАТЫП АЙНАЛАТЫН МҰЗ АЛЫБЫ! АТМОСФЕРАСЫНДАҒЫ МЕТАННАН КӨГІЛДІР ТҮСТІ!" },
          moon: { name: "Ай", badge: "Серік", desc: "ЖЕРДІҢ АДАЛ СЕРІГІ! ОЛ МҰХИТТАРДАҒЫ ТОЛЫСУ МЕН ҚАЙТУДЫ БАСҚАРАДЫ!" },
          jupiter: { name: "Юпитер", badge: "Газ алыбы", desc: "ҒАЛАМШАРЛАР ПАТШАСЫ! КҮН ЖҮЙЕСІНДЕГІ ЕҢ ҮЛКЕН ГАЗ АЛЫБЫ!" },
          saturn: { name: "Сатурн", badge: "Газ алыбы", desc: "САҚИНАЛАР ӘМІРШІСІ! ОНЫҢ САҚИНАЛАРЫ МИЛЛИАРДТАҒАН МҰЗ БЕН ТАС БӨЛШЕКТЕРІНЕН ТҰРАДЫ!" },
          neptune: { name: "Нептун", badge: "Мұз алыбы", desc: "КҮН ЖҮЙЕСІНДЕГІ ЕҢ АЛЫС ҒАЛАМШАР! ОНДА ЕҢ КҮШТІ ДЫБЫСТАН ЖЫЛДАМ ЖЕЛДЕР СОҒАДЫ!" }
        }
      },

      cs: {
        pageTitle: "Vesmírný atlas: Velký Papyrus",
        headerTitle: "🌌 Vesmírný atlas Velkého Papyru",
        backBtn: "← Zpět",
        searchPlaceholder: "Hledat vesmírný objekt...",
        searchAria: "Hledat vesmírný objekt",
        muteBtn: "🔇 Ztlumit",
        unmuteBtn: "🔊 Zapnout zvuk",
        infoDefaultTitle: "Vyber objekt",
        infoDefaultText: "Klikni na libovolnou kartu níže a Papyrus ti poví podrobnosti!",
        questHeading: "🎯 Úkol průzkumníka",
        questProgress: "Prozkoumáno: {count} z {total}",
        achievementsHeading: "🏆 Úspěchy",
        achExplorerTitle: "Začínající astronom",
        achExplorerDesc: "Prozkoumej 5 objektů",
        achMasterTitle: "Mistr vesmíru",
        achMasterDesc: "Prozkoumej všech {total} objektů",
        achBossTitle: "Přemožitel bosse",
        achBossDesc: "Vyhraj vesmírný kvíz",
        quizBtn: "🧠 Vesmírný kvíz",
        bossBtn: "👾 Bojovat s bossem",
        closeBtn: "Zavřít",
        objects: {
          sun: { name: "Slunce", badge: "Hvězda", desc: "NYEHEHE! TO JE SLUNCE — NAŠE HLAVNÍ HVĚZDA! VEŠLO BY SE DO NĚJ VÍCE NEŽ MILION ZEMÍ!" },
          earth: { name: "Země", badge: "Planeta", desc: "NÁŠ DOMOV! JEDINÁ ZNÁMÁ PLANETA SE ŽIVOTEM, OCEÁNY A NEJLEPŠÍMI ŠPAGETAMI VE VESMÍRU!" },
          mars: { name: "Mars", badge: "Planeta", desc: "RUDÁ PLANETA! NACHÁZÍ SE ZDE SOPKA OLYMPUS MONS — NEJVYŠŠÍ HORA SLUNEČNÍ SOUSTAVY!" },
          pluto: { name: "Pluto", badge: "Trpasličí", desc: "MALÝ, ALE HRDÝ! I KDYŽ JE TRPASLIČÍ PLANETOU, MÁ OBROVSKÉ LEDOVÉ SRDCE!" },
          mercury: { name: "Merkur", badge: "Planeta", desc: "NEJBLIŽŠÍ A NEJRYCHLEJŠÍ PLANETA U SLUNCE! ROK ZDE TRVÁ JEN 88 DNÍ!" },
          venus: { name: "Venuše", badge: "Planeta", desc: "NEJŽHAVĚJŠÍ PLANETA SLUNEČNÍ SOUSTAVY! HUSTÁ OBLAKA ZADRŽUJÍ OBROVSKÉ TEPLO!" },
          uranus: { name: "Uran", badge: "Ledový obr", desc: "LEDOVÝ OBR, KTERÝ SE OTÁČÍ VLEŽE NA BOKU! DÍKY METANU MÁ KRÁSNOU MODROU BARVU!" },
          moon: { name: "Měsíc", badge: "Satelit", desc: "VĚRNÝ PRŮVODCE ZEMĚ! ŘÍDÍ PŘÍLIV A ODLIV OCEÁNŮ!" },
          jupiter: { name: "Jupiter", badge: "Plynný obr", desc: "KRÁL PLANET! NEJVĚTŠÍ PLYNNÝ OBR SLUNEČNÍ SOUSTAVY S VELKOU RUDOU SKVRNOU!" },
          saturn: { name: "Saturn", badge: "Plynný obr", desc: "PÁN PRSTENCŮ! JEHO NÁDHERNÉ PRSTENCE TVOŘÍ MILIARDY KOUSKŮ LEDU A KAMENÍ!" },
          neptune: { name: "Neptun", badge: "Ledový obr", desc: "NEJVZDÁLENĚJŠÍ PLANETA SLUNEČNÍ SOUSTAVY SE SUPERSONICKÝMI VĚTRY!" }
        }
      },

      de: {
        pageTitle: "Weltraumatlas: Der Große Papyrus",
        headerTitle: "🌌 Weltraumatlas des Großen Papyrus",
        backBtn: "← Zurück",
        searchPlaceholder: "Weltraumobjekt suchen...",
        searchAria: "Weltraumobjekt suchen",
        muteBtn: "🔇 Ton aus",
        unmuteBtn: "🔊 Ton an",
        infoDefaultTitle: "Wähle ein Objekt",
        infoDefaultText: "Klicke auf eine beliebige Karte unten, damit Papyrus dir alles erzählt!",
        questHeading: "🎯 Entdecker-Aufgabe",
        questProgress: "Erkundet: {count} von {total}",
        achievementsHeading: "🏆 Erfolge",
        achExplorerTitle: "Nachwuchs-Astronom",
        achExplorerDesc: "Erkunde 5 Objekte",
        achMasterTitle: "Meister des Weltraums",
        achMasterDesc: "Erkunde alle {total} Objekte",
        achBossTitle: "Boss-Bezwinger",
        achBossDesc: "Gewinne das Weltraum-Quiz",
        quizBtn: "🧠 Weltraum-Quiz",
        bossBtn: "👾 Gegen den Boss kämpfen",
        closeBtn: "Schließen",
        objects: {
          sun: { name: "Sonne", badge: "Stern", desc: "NYEHEHE! DAS IST DIE SONNE — UNSER HAUPTSTERN! ÜBER EINE MILLION ERDEN PASSEN IN SIE HINEIN!" },
          earth: { name: "Erde", badge: "Planet", desc: "UNSER HEIMATPLANET! DER EINZIGE BEKANNTE PLANET MIT LEBEN, OZEANEN UND DEN BESTEN SPAGHETTI!" },
          mars: { name: "Mars", badge: "Planet", desc: "DER ROTE PLANET! HIER STEHT DER OLYMPUS MONS — DER HÖCHSTE BERG IM SONNENSYSTEM!" },
          pluto: { name: "Pluto", badge: "Zwergplanet", desc: "KLEIN, ABER STOLZ! TROTZ SEINES STATUS ALS ZWERGPLANET HAT ER EIN RIESIGES EISHERZ!" },
          mercury: { name: "Merkur", badge: "Planet", desc: "DER SONNENNÄCHSTE UND SCHNELLSTE PLANET! EIN JAHR DAUERT HIER NUR 88 TAGE!" },
          venus: { name: "Venus", badge: "Planet", desc: "DER HEISSESTE PLANET IM SONNENSYSTEM! DICHTE WOLKEN SPEICHERN DIE HITZE!" },
          uranus: { name: "Uranus", badge: "Eisriese", desc: "EIN EISRIESE, DER AUF DER SEITE LIEGEND ROTIERT! METHAN VERLEIHT IHM SEINE BLAUE FARBE!" },
          moon: { name: "Mond", badge: "Satellit", desc: "DER TREUE BEGLEITER DER ERDE! ER STEUERT EBBE UND FLUT DER OZEANE!" },
          jupiter: { name: "Jupiter", badge: "Gasriese", desc: "KÖNIG DER PLANETEN! DER GRÖSSTE GASRIESE IM SONNENSYSTEM MIT DEM GROSSEN ROTEN FLECK!" },
          saturn: { name: "Saturn", badge: "Gasriese", desc: "HERR DER RINGE! SEINE PRÄCHTIGEN RINGE BESTEHEN AUS MILLIARDEN EIS- UND GESTEINSBROCKEN!" },
          neptune: { name: "Neptun", badge: "Eisriese", desc: "DER ENTFERNTESTE PLANET IM SONNENSYSTEM MIT ÜBERSCHALLWINDEN!" }
        }
      },

      fr: {
        pageTitle: "Atlas Spatial : Le Grand Papyrus",
        headerTitle: "🌌 Atlas spatial du Grand Papyrus",
        backBtn: "← Retour",
        searchPlaceholder: "Rechercher un objet spatial...",
        searchAria: "Rechercher un objet spatial",
        muteBtn: "🔇 Couper le son",
        unmuteBtn: "🔊 Activer le son",
        infoDefaultTitle: "Choisis un objet",
        infoDefaultText: "Clique sur n'importe quelle carte ci-dessous pour que Papyrus te raconte les détails !",
        questHeading: "🎯 Quête de l'explorateur",
        questProgress: "Explorés : {count} sur {total}",
        achievementsHeading: "🏆 Succès",
        achExplorerTitle: "Astronome débutant",
        achExplorerDesc: "Explore 5 objets",
        achMasterTitle: "Maître de l'espace",
        achMasterDesc: "Explore les {total} objets",
        achBossTitle: "Vainqueur du boss",
        achBossDesc: "Gagne le quiz spatial",
        quizBtn: "🧠 Quiz spatial",
        bossBtn: "👾 Affronter le boss",
        closeBtn: "Fermer",
        objects: {
          sun: { name: "Soleil", badge: "Étoile", desc: "NYEHEHE ! C'EST LE SOLEIL — NOTRE ÉTOILE PRINCIPALE ! PLUS D'UN MILLION DE TERRES TIENDRAIENT À L'INTÉRIEUR !" },
          earth: { name: "Terre", badge: "Planète", desc: "NOTRE MAISON ! LA SEULE PLANÈTE CONNUE AVEC DE LA VIE, DES OCÉANS ET LES MEILLEURS SPAGHETTIS !" },
          mars: { name: "Mars", badge: "Planète", desc: "LA PLANÈTE ROUGE ! ELLE ABRITE OLYMPUS MONS — LA PLUS HAUTE MONTAGNE DU SYSTÈME SOLAIRE !" },
          pluto: { name: "Pluton", badge: "Planète naine", desc: "PETIT MAIS FIER ! MÊME CLASSÉ COMME PLANÈTE NAINE, IL POSSÈDE UN GRAND CŒUR DE GLACE !" },
          mercury: { name: "Mercure", badge: "Planète", desc: "LA PLANÈTE LA PLUS PROCHE ET LA PLUS RAPIDE AUTOUR DU SOLEIL ! UNE ANNÉE Y DURE 88 JOURS !" },
          venus: { name: "Vénus", badge: "Planète", desc: "LA PLANÈTE LA PLUS CHAUDE DU SYSTÈME SOLAIRE ! SES NUAGES ÉPAIS PIÈGENT LA CHALEUR !" },
          uranus: { name: "Uranus", badge: "Géante de glace", desc: "UNE GÉANTE DE GLACE QUI TOURNE COUCHÉE SUR LE CÔTÉ ! BLEUE GRÂCE AU MÉTHANE !" },
          moon: { name: "Lune", badge: "Satellite", desc: "LE FIDÈLE SATELLITE DE LA TERRE ! ELLE GOUVERNE LES MARÉES DES OCÉANS !" },
          jupiter: { name: "Jupiter", badge: "Géante gazeuse", desc: "LE ROI DES PLANÈTES ! LA PLUS GRANDE GÉANTE GAZEUSE DU SYSTÈME SOLAIRE !" },
          saturn: { name: "Saturne", badge: "Géante gazeuse", desc: "LE SEIGNEUR DES ANNEAUX ! SES ANNEAUX SONT COMPOSÉS DE MILLIARDS DE MORCEAUX DE GLACE ET DE ROCHE !" },
          neptune: { name: "Neptune", badge: "Géante de glace", desc: "LA PLANÈTE LA PLUS ÉLOIGNÉE DU SYSTÈME SOLAIRE AVEC DES VENTS SUPERSONIQUES !" }
        }
      },

      es: {
        pageTitle: "Atlas Espacial: El Gran Papyrus",
        headerTitle: "🌌 Atlas espacial del Gran Papyrus",
        backBtn: "← Volver",
        searchPlaceholder: "Buscar objeto espacial...",
        searchAria: "Buscar objeto espacial",
        muteBtn: "🔇 Silenciar",
        unmuteBtn: "🔊 Activar sonido",
        infoDefaultTitle: "Elige un objeto",
        infoDefaultText: "¡Haz clic en cualquier tarjeta de abajo para que Papyrus te cuente los detalles!",
        questHeading: "🎯 Misión del explorador",
        questProgress: "Explorados: {count} de {total}",
        achievementsHeading: "🏆 Logros",
        achExplorerTitle: "Astrónomo novato",
        achExplorerDesc: "Explora 5 objetos",
        achMasterTitle: "Maestro del espacio",
        achMasterDesc: "Explora los {total} objetos",
        achBossTitle: "Vencedor del jefe",
        achBossDesc: "Gana el cuestionario espacial",
        quizBtn: "🧠 Cuestionario espacial",
        bossBtn: "👾 Luchar contra el jefe",
        closeBtn: "Cerrar",
        objects: {
          sun: { name: "Sol", badge: "Estrella", desc: "¡NYEHEHE! ¡ES EL SOL — NUESTRA ESTRELLA PRINCIPAL! ¡CABRÍAN MÁS DE UN MILLÓN DE TIERRAS EN SU INTERIOR!" },
          earth: { name: "Tierra", badge: "Planeta", desc: "¡NUESTRO HOGAR! ¡EL ÚNICO PLANETA CONOCIDO CON VIDA, OCÉANOS Y LOS MEJORES ESPAGUETIS!" },
          mars: { name: "Marte", badge: "Planeta", desc: "¡EL PLANETA ROJO! ¡AQUÍ ESTÁ EL MONTE OLIMPO — LA MONTAÑA MÁS ALTA DEL SISTEMA SOLAR!" },
          pluto: { name: "Plutón", badge: "Planeta enano", desc: "¡PEQUEÑO PERO ORGULLOSO! ¡AUNQUE SEA UN PLANETA ENANO, TIENE UN GRAN CORAZÓN DE HIELO!" },
          mercury: { name: "Mercurio", badge: "Planeta", desc: "¡EL PLANETA MÁS CERCANO Y RÁPIDO ALREDEDOR DEL SOL! ¡UN AÑO DURA SOLO 88 DÍAS!" },
          venus: { name: "Venus", badge: "Planeta", desc: "¡EL PLANETA MÁS CALIENTE DEL SISTEMA SOLAR! ¡SUS DENSAS NUBES ATRAPAN EL CALOR!" },
          uranus: { name: "Urano", badge: "Gigante de hielo", desc: "¡UN GIGANTE DE HIELO QUE GIRA ACOSTADO DE LADO! ¡ES AZUL POR EL METANO EN SU ATMÓSFERA!" },
          moon: { name: "Luna", badge: "Satélite", desc: "¡EL FIEL SATÉLITE DE LA TIERRA! ¡CONTROLA LAS MAREAS DE LOS OCÉANOS!" },
          jupiter: { name: "Júpiter", badge: "Gigante gaseoso", desc: "¡EL REY DE LOS PLANETAS! ¡EL GIGANTE GASEOSO MÁS GRANDE DEL SISTEMA SOLAR!" },
          saturn: { name: "Saturno", badge: "Gigante gaseoso", desc: "¡EL SEÑOR DE LOS ANILLOS! ¡SUS ANILLOS ESTÁN FORMADOS POR MILES DE MILLONES DE TROZOS DE HIELO Y ROCA!" },
          neptune: { name: "Neptuno", badge: "Gigante de hielo", desc: "¡EL PLANETA MÁS LEJANO DEL SISTEMA SOLAR CON VIENTOS SUPERSÓNICOS!" }
        }
      },

      it: {
        pageTitle: "Atlante Spaziale: Il Grande Papyrus",
        headerTitle: "🌌 Atlante spaziale del Grande Papyrus",
        backBtn: "← Torna indietro",
        searchPlaceholder: "Cerca oggetto spaziale...",
        searchAria: "Cerca oggetto spaziale",
        muteBtn: "🔇 Disattiva audio",
        unmuteBtn: "🔊 Attiva audio",
        infoDefaultTitle: "Scegli un oggetto",
        infoDefaultText: "Clicca su qualsiasi scheda qui sotto affinché Papyrus ti racconti i dettagli!",
        questHeading: "🎯 Missione dell'esploratore",
        questProgress: "Esplorati: {count} di {total}",
        achievementsHeading: "🏆 Obiettivi",
        achExplorerTitle: "Astronomo principiante",
        achExplorerDesc: "Esplora 5 oggetti",
        achMasterTitle: "Maestro dello spazio",
        achMasterDesc: "Esplora tutti i {total} oggetti",
        achBossTitle: "Vincitore del boss",
        achBossDesc: "Vinci il quiz spaziale",
        quizBtn: "🧠 Quiz spaziale",
        bossBtn: "👾 Sfida il boss",
        closeBtn: "Chiudi",
        objects: {
          sun: { name: "Sole", badge: "Stella", desc: "NYEHEHE! È IL SOLE — LA NOSTRA STELLA PRINCIPALE! DENTRO CI STAREBBERO PIÙ DI UN MILIONE DI TERRE!" },
          earth: { name: "Terra", badge: "Pianeta", desc: "LA NOSTRA CASA! L'UNICO PIANETA CONOSCIUTO CON VITA, OCEANI E GLI SPAGHETTI PIÙ BUONI!" },
          mars: { name: "Marte", badge: "Pianeta", desc: "IL PIANETA ROSSO! QUI SI TROVA IL MONTE OLIMPO — LA MONTAGNA PIÙ ALTA DEL SISTEMA SOLARE!" },
          pluto: { name: "Plutone", badge: "Pianeta nano", desc: "PICCOLO MA FIERO! ANCHE SE È UN PIANETA NANO, HA UN GRANDE CUORE DI GHIACCIO!" },
          mercury: { name: "Mercurio", badge: "Pianeta", desc: "IL PIANETA PIÙ VICINO E VELOCE INTORNO AL SOLE! UN ANNO DURA SOLO 88 GIORNI!" },
          venus: { name: "Venere", badge: "Pianeta", desc: "IL PIANETA PIÙ CALDO DEL SISTEMA SOLARE! LE SUE NUVOLE DENSE TRATTENGONO IL CALORE!" },
          uranus: { name: "Urano", badge: "Gigante di ghiaccio", desc: "UN GIGANTE DI GHIACCIO CHE RUOTA SDRAIATO SU UN FIANCO! BLU GRAZIE AL METANO!" },
          moon: { name: "Luna", badge: "Satellite", desc: "IL FEDELE SATELLITE DELLA TERRA! CONTROLLA LE MAREE DEGLI OCEANI!" },
          jupiter: { name: "Giove", badge: "Gigante gassoso", desc: "IL RE DEI PIANETI! IL PIÙ GRANDE GIGANTE GASSOSO DEL SISTEMA SOLARE!" },
          saturn: { name: "Saturno", badge: "Gigante gassoso", desc: "IL SIGNORE DEGLI ANELLI! I SUOI ANELLI SONO FATTI DI MILIARDI DI FRAMMENTI DI GHIACCIO E ROCCIA!" },
          neptune: { name: "Nettuno", badge: "Gigante di ghiaccio", desc: "IL PIANETA PIÙ LONTANO DEL SISTEMA SOLARE CON VENTI SUPERSONICI!" }
        }
      },

      pl: {
        pageTitle: "Atlas Kosmiczny: Wielki Papyrus",
        headerTitle: "🌌 Kosmiczny atlas Wielkiego Papyrusa",
        backBtn: "← Wróć",
        searchPlaceholder: "Szukaj obiektu kosmicznego...",
        searchAria: "Szukaj obiektu kosmicznego",
        muteBtn: "🔇 Wycisz",
        unmuteBtn: "🔊 Włącz dźwięk",
        infoDefaultTitle: "Wybierz obiekt",
        infoDefaultText: "Kliknij dowolną kartę poniżej, aby Papyrus opowiedział Ci szczegóły!",
        questHeading: "🎯 Zadanie odkrywcy",
        questProgress: "Zbadano: {count} z {total}",
        achievementsHeading: "🏆 Osiągnięcia",
        achExplorerTitle: "Początkujący astronom",
        achExplorerDesc: "Zbadaj 5 obiektów",
        achMasterTitle: "Mistrz kosmosu",
        achMasterDesc: "Zbadaj wszystkie {total} obiektów",
        achBossTitle: "Pogromca bossa",
        achBossDesc: "Wygraj kosmiczny quiz",
        quizBtn: "🧠 Kosmiczny quiz",
        bossBtn: "👾 Walcz z bossem",
        closeBtn: "Zamknij",
        objects: {
          sun: { name: "Słońce", badge: "Gwiazda", desc: "NYEHEHE! TO SŁOŃCE — NASZA GŁÓWNA GWIAZDA! ZMIEŚCIŁOBY SIĘ W NIM PONAD MILION ZIEMI!" },
          earth: { name: "Ziemia", badge: "Planeta", desc: "NASZ DOM! JEDYNA ZNANA PLANETA Z ŻYCIEM, OCEANAMI I NAJLEPSZYM SPAGHETTI WE WSZECHŚWIECIE!" },
          mars: { name: "Mars", badge: "Planeta", desc: "CZERWONA PLANETA! ZNAJDUJE SIĘ TU WULKAN OLYMPUS MONS — NAJWYŻSZA GÓRA W UKŁADZIE SŁONECZNYM!" },
          pluto: { name: "Pluton", badge: "Planeta karłowata", desc: "MAŁY, ALE DUMNY! MIMO ŻE JEST PLANETĄ KARŁOWATĄ, MA OGROMNE LODOWE SERCE!" },
          mercury: { name: "Merkury", badge: "Planeta", desc: "NAJBLIŻSZA SŁOŃCU I NAJSZYBSZA PLANETA! ROK TRWA TAM TYLKO 88 DNI!" },
          venus: { name: "Wenus", badge: "Planeta", desc: "NAJGORĘTSZA PLANETA UKŁADU SŁONECZNEGO! GĘSTE CHMURY ZATRZYMUJĄ CIEPŁO!" },
          uranus: { name: "Uran", badge: "Lodowy olbrzym", desc: "LODOWY OLBRZYM OBRACAJĄCY SIĘ NA BOKU! NIEBIESKI DZIĘKI METANOWI W ATMOSFERZE!" },
          moon: { name: "Księżyc", badge: "Satelita", desc: "WIERNY SATELITA ZIEMI! KIERUJE PRZYPŁYWAMI I ODPŁYWAMI OCEANÓW!" },
          jupiter: { name: "Jowisz", badge: "Gazowy olbrzym", desc: "KRÓL PLANET! NAJWIĘKSZY GAZOWY OLBRZYM W UKŁADZIE SŁONECZNYM!" },
          saturn: { name: "Saturn", badge: "Gazowy olbrzym", desc: "WŁADCA PIERŚCIENI! JEGO PIERŚCIENIE SKŁADAJĄ SIĘ Z MILIARDÓW KAWAŁKÓW LODU I SKAŁ!" },
          neptune: { name: "Neptun", badge: "Lodowy olbrzym", desc: "NAJDALSZA PLANETA UKŁADU SŁONECZNEGO Z NADDŹWIĘKOWYMI WIATRAMI!" }
        }
      },

      nl: {
        pageTitle: "Ruimte-atlas: De Grote Papyrus",
        headerTitle: "🌌 Ruimte-atlas van de Grote Papyrus",
        backBtn: "← Ga terug",
        searchPlaceholder: "Zoek ruimteobject...",
        searchAria: "Zoek ruimteobject",
        muteBtn: "🔇 Geluid uit",
        unmuteBtn: "🔊 Geluid aan",
        infoDefaultTitle: "Kies een object",
        infoDefaultText: "Klik op een kaart hieronder zodat Papyrus je alle details kan vertellen!",
        questHeading: "🎯 Ontdekkersmissie",
        questProgress: "Verkend: {count} van {total}",
        achievementsHeading: "🏆 Prestaties",
        achExplorerTitle: "Beginnend astronoom",
        achExplorerDesc: "Verken 5 objecten",
        achMasterTitle: "Meester van de ruimte",
        achMasterDesc: "Verken alle {total} objecten",
        achBossTitle: "Baasverslager",
        achBossDesc: "Win de ruimtequiz",
        quizBtn: "🧠 Ruimtequiz",
        bossBtn: "👾 Vecht tegen de baas",
        closeBtn: "Sluiten",
        objects: {
          sun: { name: "Zon", badge: "Ster", desc: "NYEHEHE! DAT IS DE ZON — ONZE HOOFDSTER! ER PASSEN MEER DAN EEN MILJOEN AARDES IN!" },
          earth: { name: "Aarde", badge: "Planeet", desc: "ONZE THUISPLANEET! DE ENIGE BEKENDE PLANEET MET LEVEN, OCEANEN EN DE LEKKERSTE SPAGHETTI!" },
          mars: { name: "Mars", badge: "Planeet", desc: "DE RODE PLANEET! HIER LIGT OLYMPUS MONS — DE HOOGSTE BERG IN HET ZONNESTELSEL!" },
          pluto: { name: "Pluto", badge: "Dwergplaneet", desc: "KLEIN MAAR TROTS! OOK AL IS HET EEN DWERGPLANEET, HIJ HEEFT EEN GROOT IJSHART!" },
          mercury: { name: "Mercurius", badge: "Planeet", desc: "DE DICHTSTBIJZIJNDE EN SNELSTE PLANEET ROND DE ZON! EEN JAAR DUURT ER MAAR 88 DAGEN!" },
          venus: { name: "Venus", badge: "Planeet", desc: "DE HEETSTE PLANEET IN HET ZONNESTELSEL! DIKKE WOLKEN HOUDEN DE HITTE VAST!" },
          uranus: { name: "Uranus", badge: "IJsreus", desc: "EEN IJSREUS DIE OP ZIJN ZIJ LIGGEND DRAAIT! BLAUW DOOR METHAAN IN DE ATMOSFEER!" },
          moon: { name: "Maan", badge: "Satelliet", desc: "DE TROUWE SATELLIET VAN DE AARDE! ZIJ REGELT EB EN VLOED IN DE OCEANEN!" },
          jupiter: { name: "Jupiter", badge: "Gasreus", desc: "KONING DER PLANETEN! DE GROOTSTE GASREUS IN HET ZONNESTELSEL!" },
          saturn: { name: "Saturnus", badge: "Gasreus", desc: "HEER DER RINGEN! ZIJN RINGEN BESTAAN UIT MILJARDEN STUKJES IJS EN STEEN!" },
          neptune: { name: "Neptunus", badge: "IJsreus", desc: "DE VERSTE PLANEET IN HET ZONNESTELSEL MET SUPERSONISCHE WINDEN!" }
        }
      }
    }
  };

  // Заполняем недостающие ключи викторины/босса из английского fallback для языков без полных массивов вопросов
  SUPPORTED_LANGS.forEach((lang) => {
    if (!SITE_TEXTS.atlas[lang]) SITE_TEXTS.atlas[lang] = {};
    const base = SITE_TEXTS.atlas.en;
    const target = SITE_TEXTS.atlas[lang];
    Object.keys(base).forEach((k) => {
      if (target[k] === undefined) {
        target[k] = base[k];
      }
    });
  });

  function formatTemplate(str, vars) {
    if (typeof str !== "string" || !vars) return str;
    return str.replace(/\{(\w+)\}/g, (_, name) =>
      vars[name] !== undefined ? String(vars[name]) : `{${name}}`
    );
  }

  function getCurrentLang() {
    const saved =
      (typeof localStorage !== "undefined" && localStorage.getItem("siteLanguage")) ||
      global.currentLanguage ||
      document.documentElement.lang ||
      "ru";
    return SUPPORTED_LANGS.includes(saved) ? saved : "ru";
  }

  function getSiteText(page, lang, key, vars) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : getCurrentLang();
    const pageDict = SITE_TEXTS[page] || {};
    const langDict = pageDict[activeLang] || pageDict.ru || {};
    const fallbackDict = pageDict.ru || {};
    const value = langDict[key] !== undefined ? langDict[key] : fallbackDict[key];
    return typeof value === "string" ? formatTemplate(value, vars) : value;
  }

  function applySiteTexts(lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : getCurrentLang();
    global.currentLanguage = activeLang;
    document.documentElement.lang = activeLang;

    const page = document.body?.dataset?.sitePage;
    if (page && SITE_TEXTS[page]) {
      const pageTitle = getSiteText(page, activeLang, "pageTitle");
      if (pageTitle) document.title = pageTitle;

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const text = getSiteText(page, activeLang, key);
        if (typeof text === "string") el.textContent = text;
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        const text = getSiteText(page, activeLang, key);
        if (typeof text === "string") el.setAttribute("placeholder", text);
      });

      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        const text = getSiteText(page, activeLang, key);
        if (typeof text === "string") el.setAttribute("aria-label", text);
      });
    }

    global.dispatchEvent(
      new CustomEvent("site:langchange", { detail: { lang: activeLang } })
    );
  }

  global.SITE_TEXTS = SITE_TEXTS;
  global.getSiteText = getSiteText;
  global.applySiteTexts = applySiteTexts;
})(window);
(function (global) {
  "use strict";

  const STORAGE_KEY = "siteLanguage";
  const LEGACY_STORAGE_KEY = "site_lang";
  const SUPPORTED_LANGS = [
    "ru", "kk", "cs", "en", "de", "fr", "es", "it", "pl", "nl", "uk", "bg", "mn"
  ];

  function isSupportedLang(lang) {
    return typeof lang === "string" && SUPPORTED_LANGS.includes(lang);
  }

  function resolveLang(lang) {
    if (isSupportedLang(lang)) return lang;
    try {
      const fromUrl = new URLSearchParams(global.location.search).get("lang");
      if (isSupportedLang(fromUrl)) return fromUrl;
    } catch (_) {}
    try {
      const saved =
        global.localStorage.getItem(STORAGE_KEY) ||
        global.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (isSupportedLang(saved)) return saved;
    } catch (_) {}
    if (isSupportedLang(global.currentLanguage)) return global.currentLanguage;
    if (isSupportedLang(global.document?.documentElement?.lang)) {
      return global.document.documentElement.lang;
    }
    return "ru";
  }

  function formatTemplate(str, vars) {
    if (typeof str !== "string" || !vars) return str;
    return str.replace(/\{(\w+)\}/g, (_, name) =>
      vars[name] !== undefined ? String(vars[name]) : `{${name}}`
    );
  }

  function getByPath(obj, path) {
    if (!obj || typeof path !== "string") return undefined;
    return path.split(".").reduce(
      (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
      obj
    );
  }

  const PAGE_TEXTS = {
    index: {
      ru: {
        pageTitle: "Космическое приключение имени Папайруса",
        welcomeTitle: "ДОБРО ПОЖАЛОВАТЬ В КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ ИМЕНИ ПАПАЙРУСА!",
        welcomeSub: "ВЕЛИКИЙ ПАПАЙРУС ПРИВЕТСТВУЕТ ТЕБЯ! ГОТОВ К ПРИКЛЮЧЕНИЯМ?",
        startBtn: "НАЧАТЬ ПУТЕШЕСТВИЕ",
        mainTitle: "КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ ИМЕНИ ПАПАЙРУСА",
        subtitle: "ИССЛЕДУЙТЕ КОСМОС ВМЕСТЕ С ПАПАЙРУСОМ!",
        langLabel: "Язык:",
        themeLabel: "Тема оформления:",
        themeNormal: "Обычная",
        themeHalloween: "Хэллоуин",
        themeWinter: "Зимняя",
        themeDec16: "16 декабря",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Планеты Солнечной системы",
        moonsTitle: "Спутники планет",
        moonsHeading: "🌙 Спутники планет",
        moonsSubtitle: "Исследуй спутники Солнечной системы и узнай больше о космических мирах.",
        closeModal: "Закрыть",
        sansBtnTitle: "ОБНОВЛЕНИЯ ОТ САНСА",
        sansBtnSub: "НОВЫЕ РАЗДЕЛЫ",
        sansBadge: "НОВЫЕ РАЗДЕЛЫ",
        sansModalTitle: "ОБНОВЛЕНИЯ ОТ САНСА",
        sansModalText: "САНС ДОБАВИЛ НОВЫЕ РАЗДЕЛЫ И СЕКРЕТЫ! ПРОВЕРЬ САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЮ БЕЗУМНОГО ДЭЙВА И МЕЧТЫ ЧАРЛИ МОРНИНГСТАР!",
        authorBtnTitle: "ОБЪЯВЛЕНИЕ ОТ АВТОРА ПРОЕКТА",
        authorBtnSub: "ВАЖНОЕ СООБЩЕНИЕ",
        authorBadge: "ВАЖНО",
        authorModalTitle: "ОБЪЯВЛЕНИЕ ОТ АВТОРА ПРОЕКТА",
        authorModalText: "ПРИВЕТ, ИССЛЕДОВАТЕЛЬ! ПРОЕКТ «КОСМИЧЕСКОЕ ПРИКЛЮЧЕНИЕ ИМЕНИ ПАПАЙРУСА» ПОСТОЯННО РАЗВИВАЕТСЯ — НОВЫЕ МИРЫ, КАРТОЧКИ И РАЗДЕЛЫ УЖЕ ЖДУТ ТЕБЯ В НАВИГАЦИИ!",
        winterGreeting: "С ЗИМОЙ И НОВЫМ ГОДОМ ОТ ВЕЛИКОГО ПАПАЙРУСА!",
        dec16Greeting: "С 16 ДЕКАБРЯ! КОСМИЧЕСКИЙ ПРИВЕТ ОТ ПАПАЙРУСА!",
        planets: {
          mercury: { name: "Меркурий", desc: "Самая близкая к Солнцу и самая быстрая планета Солнечной системы." },
          venus: { name: "Венера", desc: "Самая горячая планета с плотной атмосферой и мощным парниковым эффектом." },
          earth: { name: "Земля", desc: "Наш родной дом и единственная известная планета с жизнью и океанами." },
          mars: { name: "Марс", desc: "Красная планета, где находится вулкан Олимп — самая высокая гора системы." },
          jupiter: { name: "Юпитер", desc: "Крупнейший газовый гигант Солнечной системы со знаменитым Большим Красным Пятном." },
          saturn: { name: "Сатурн", desc: "Газовый гигант, прославившийся яркими ледяными и каменными кольцами." },
          uranus: { name: "Уран", desc: "Ледяной гигант голубого цвета, вращающийся вокруг Солнца «лёжа на боку»." },
          neptune: { name: "Нептун", desc: "Самая дальняя планета Солнечной системы с самыми сильными ветрами." },
          pluto: { name: "Плутон", desc: "Карликовая планета пояса Койпера." }
        },
        moons: {
          moon: { icon: "🌕", name: "Луна", desc: "Естественный спутник Земли, вызывающий морские приливы и отливы." },
          phobos: { icon: "🔴", name: "Фобос", desc: "Крупнейший и ближайший спутник Марса на низкой орбите." },
          deimos: { icon: "🔴", name: "Деймос", desc: "Второй, меньший и более удалённый спутник Марса." },
          io: { icon: "🟠", name: "Ио", desc: "Самый вулканически активный спутник Юпитера и всей Солнечной системы." },
          europa: { icon: "🧊", name: "Европа", desc: "Ледяной спутник Юпитера, под корой которого скрывается подповерхностный океан." },
          ganymede: { icon: "🌑", name: "Ганимед", desc: "Крупнейший спутник в Солнечной системе — больше планеты Меркурий." },
          callisto: { icon: "🌑", name: "Каллисто", desc: "Древний ледяно-каменный спутник Юпитера, покрытый кратерами." },
          titan: { icon: "🪐", name: "Титан", desc: "Крупнейший спутник Сатурна с плотной атмосферой и озёрами жидких углеводородов." },
          enceladus: { icon: "❄️", name: "Энцелад", desc: "Ледяной спутник Сатурна с гейзерами водяного пара на южном полюсе." },
          miranda: { icon: "🌌", name: "Миранда", desc: "Необычный спутник Урана с гигантскими каньонами и разнообразным рельефом." },
          triton: { icon: "🔵", name: "Тритон", desc: "Крупнейший спутник Нептуна с ретроградной орбитой и азотными гейзерами." }
        }
      },
      uk: {
        pageTitle: "Космічна пригода імені Папайруса",
        welcomeTitle: "ЛАСКАВО ПРОСИМО ДО КОСМІЧНОЇ ПРИГОДИ ІМЕНІ ПАПАЙРУСА!",
        welcomeSub: "ВЕЛИКИЙ ПАПАЙРУС ВІТАЄ ТЕБЕ! ГОТОВИЙ ДО ПРИГОД?",
        startBtn: "ПОЧАТИ ПОДОРОЖ",
        mainTitle: "КОСМІЧНА ПРИГОДА ІМЕНІ ПАПАЙРУСА",
        subtitle: "ДОСЛІДЖУЙТЕ КОСМОС РАЗОМ З ПАПАЙРУСОМ!",
        langLabel: "Мова:",
        themeLabel: "Тема оформлення:",
        themeNormal: "Звичайна",
        themeHalloween: "Гелловін",
        themeWinter: "Зимова",
        themeDec16: "16 грудня",
        navGarden: "Сад Корольора",
        navPomni: "Атлас Помні",
        navDave: "Лабораторія божевільного Дейва",
        navCharlie: "Мрії Чарлі Морнінгстар",
        navDwarfs: "Карликові планети",
        navObjects: "Космічні об'єкти",
        navCaine: "Енциклопедія Кейна",
        navJax: "джекс твій",
        navNewYear: "З Новим роком",
        planetsTitle: "Планети Сонячної системи",
        moonsTitle: "Супутники планет",
        moonsHeading: "🌙 Супутники планет",
        moonsSubtitle: "Досліджуй супутники Сонячної системи та дізнавайся більше про космічні світи.",
        closeModal: "Закрити",
        sansBtnTitle: "ОНОВЛЕННЯ ВІД САНСА",
        sansBtnSub: "НОВІ РОЗДІЛИ",
        sansBadge: "НОВІ РОЗДІЛИ",
        sansModalTitle: "ОНОВЛЕННЯ ВІД САНСА",
        sansModalText: "САНС ДОДАВ НОВІ РОЗДІЛИ ТА СЕКРЕТИ! ПЕРЕВІР САД КОРОЛЬОРА, АТЛАС ПОМНІ, ЛАБОРАТОРІЮ БОЖЕВІЛЬНОГО ДЕЙВА ТА МРІЇ ЧАРЛІ МОРНІНГСТАР!",
        authorBtnTitle: "ОГОЛОШЕННЯ ВІД АВТОРА ПРОЄКТУ",
        authorBtnSub: "ВАЖЛИВЕ ПОВІДОМЛЕННЯ",
        authorBadge: "ВАЖЛИВО",
        authorModalTitle: "ОГОЛОШЕННЯ ВІД АВТОРА ПРОЄКТУ",
        authorModalText: "ПРИВІТ, ДОСЛІДНИКУ! ПРОЄКТ «КОСМІЧНА ПРИГОДА ІМЕНІ ПАПАЙРУСА» ПОСТІЙНО РОЗВИВАЄТЬСЯ — НОВІ СВІТИ, КАРТКИ ТА РОЗДІЛИ ВЖЕ ЧЕКАЮТЬ НА ТЕБЕ В НАВІГАЦІЇ!",
        winterGreeting: "З ЗИМОЮ ТА НОВИМ РОКОМ ВІД ВЕЛИКОГО ПАПАЙРУСА!",
        dec16Greeting: "З 16 ГРУДНЯ! КОСМІЧНИЙ ПРИВІТ ВІД ПАПАЙРУСА!",
        planets: {
          mercury: { name: "Меркурій", desc: "Найближча до Сонця і найшвидша планета Сонячної системи." },
          venus: { name: "Венера", desc: "Найгарячіша планета з щільною атмосферою та сильним парниковим ефектом." },
          earth: { name: "Земля", desc: "Наш рідний дім і єдина відома планета з життям та океанами." },
          mars: { name: "Марс", desc: "Червона планета, де розташований вулкан Олімп — найвища гора системи." },
          jupiter: { name: "Юпітер", desc: "Найбільший газовий гігант Сонячної системи зі знаменитою Великою Червоною Плямою." },
          saturn: { name: "Сатурн", desc: "Газовий гігант, відомий яскравими крижаними та кам'яними кільцями." },
          uranus: { name: "Уран", desc: "Крижаний гігант блакитного кольору, що обертається навколо Сонця «лежачи на боці»." },
          neptune: { name: "Нептун", desc: "Найдальша планета Сонячної системи з найсильнішими вітрами." },
          pluto: { name: "Плутон", desc: "Карликова планета поясу Койпера." }
        },
        moons: {
          moon: { icon: "🌕", name: "Місяць", desc: "Природний супутник Землі, який викликає морські припливи та відпливи." },
          phobos: { icon: "🔴", name: "Фобос", desc: "Найбільший і найближчий супутник Марса на низькій орбіті." },
          deimos: { icon: "🔴", name: "Деймос", desc: "Другий, менший і більш віддалений супутник Марса." },
          io: { icon: "🟠", name: "Іо", desc: "Найбільш вулканічно активний супутник Юпітера та всієї Сонячної системи." },
          europa: { icon: "🧊", name: "Європа", desc: "Крижаний супутник Юпітера, під корою якого прихований підповерхневий океан." },
          ganymede: { icon: "🌑", name: "Ганімед", desc: "Найбільший супутник у Сонячній системі — більший за планету Меркурій." },
          callisto: { icon: "🌑", name: "Каллісто", desc: "Давній крижано-кам'яний супутник Юпітера, вкритий кратерами." },
          titan: { icon: "🪐", name: "Титан", desc: "Найбільший супутник Сатурна з щільною атмосферою та озерами рідких вуглеводнів." },
          enceladus: { icon: "❄️", name: "Енцелад", desc: "Крижаний супутник Сатурна з гейзерами водяної пари на південному полюсі." },
          miranda: { icon: "🌌", name: "Міранда", desc: "Незвичний супутник Урана з гігантськими каньйонами та різноманітним рельєфом." },
          triton: { icon: "🔵", name: "Тритон", desc: "Найбільший супутник Нептуна з ретроградною орбітою та азотними гейзерами." }
        }
      },
      bg: {
        pageTitle: "Космическо приключение на името на Папайрус",
        welcomeTitle: "ДОБРЕ ДОШЛИ В КОСМИЧЕСКОТО ПРИКЛЮЧЕНИЕ НА ИМЕТО НА ПАПАЙРУС!",
        welcomeSub: "ВЕЛИКИЯТ ПАПАЙРУС ТЕ ПРИВЕТСТВА! ГОТОВ ЛИ СИ ЗА ПРИКЛЮЧЕНИЯ?",
        startBtn: "ЗАПОЧНИ ПЪТЕШЕСТВИЕТО",
        mainTitle: "КОСМИЧЕСКО ПРИКЛЮЧЕНИЕ НА ИМЕТО НА ПАПАЙРУС",
        subtitle: "ИЗСЛЕДВАЙТЕ КОСМОСА ЗАЕДНО С ПАПАЙРУС!",
        langLabel: "Език:",
        themeLabel: "Тема на оформление:",
        themeNormal: "Обикновена",
        themeHalloween: "Хелоуин",
        themeWinter: "Зимна",
        themeDec16: "16 декември",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Планети от Слънчевата система",
        moonsTitle: "Спътници на планетите",
        moonsHeading: "🌙 Спътници на планетите",
        moonsSubtitle: "Изследвай спътниците в Слънчевата система и научи повече за космическите светове.",
        closeModal: "Затвори",
        sansBtnTitle: "ОБНОВЛЕНИЯ ОТ САНС",
        sansBtnSub: "НОВИ РАЗДЕЛИ",
        sansBadge: "НОВИ РАЗДЕЛИ",
        sansModalTitle: "ОБНОВЛЕНИЯ ОТ САНС",
        sansModalText: "САНС ДОБАВИ НОВИ РАЗДЕЛИ И ТАЙНИ! ПРОВЕРИ САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА И МЕЧТЫ ЧАРЛИ МОРНИНГСТАР!",
        authorBtnTitle: "ОБЯВЛЕНИЕ ОТ АВТОРА НА ПРОЕКТА",
        authorBtnSub: "ВАЖНО СЪОБЩЕНИЕ",
        authorBadge: "ВАЖНО",
        authorModalTitle: "ОБЯВЛЕНИЕ ОТ АВТОРА НА ПРОЕКТА",
        authorModalText: "ЗДРАВЕЙ, ИЗСЛЕДОВАТЕЛЮ! ПРОЕКТЪТ «КОСМИЧЕСКО ПРИКЛЮЧЕНИЕ НА ИМЕТО НА ПАПАЙРУС» ПОСТОЯННО СЕ РАЗВИВА — НОВИ СВЕТОВЕ, КАРТИ И РАЗДЕЛИ ВЕЧЕ ТЕ ОЧАКВАТ В НАВИГАЦИЯТА!",
        winterGreeting: "ЧЕСТИТА ЗИМА И НОВА ГОДИНА ОТ ВЕЛИКИЯ ПАПАЙРУС!",
        dec16Greeting: "ЧЕСТИТ 16 ДЕКЕМВРИ! КОСМИЧЕСКИ ПОЗДРАВ ОТ ПАПАЙРУС!",
        planets: {
          mercury: { name: "Меркурий", desc: "Най-близката до Слънцето и най-бърза планета в Слънчевата система." },
          venus: { name: "Венера", desc: "Най-горещата планета с плътна атмосфера и силен парников ефект." },
          earth: { name: "Земя", desc: "Нашият роден дом и единствената известна планета с живот и океани." },
          mars: { name: "Марс", desc: "Червената планета, където се намира вулканът Олимп — най-високата планина в системата." },
          jupiter: { name: "Юпитер", desc: "Най-големият газов гигант в Слънчевата система със знаменитото Голямо червено петно." },
          saturn: { name: "Сатурн", desc: "Газов гигант, известен с ярките си ледени и каменни пръстени." },
          uranus: { name: "Уран", desc: "Леден гигант със син цвят, който се върти около Слънцето «легнал настрани»." },
          neptune: { name: "Нептун", desc: "Най-далечната планета в Слънчевата система с най-силните ветрове." },
          pluto: { name: "Плутон", desc: "Планета джудже от пояса на Кайпер." }
        },
        moons: {
          moon: { icon: "🌕", name: "Луна", desc: "Естествен спътник на Земята, който предизвиква морските приливи и отливи." },
          phobos: { icon: "🔴", name: "Фобос", desc: "Най-големият и най-близък спътник на Марс на ниска орбита." },
          deimos: { icon: "🔴", name: "Деймос", desc: "Вторият, по-малък и по-отдалечен спътник на Марс." },
          io: { icon: "🟠", name: "Йо", desc: "Най-вулканично активният спътник на Юпитер и в цялата Слънчева система." },
          europa: { icon: "🧊", name: "Европа", desc: "Леден спътник на Юпитер, под чиято кора се крие подповърхностен океан." },
          ganymede: { icon: "🌑", name: "Ганимед", desc: "Най-големият спътник в Слънчевата система — по-голям от планетата Меркурий." },
          callisto: { icon: "🌑", name: "Калисто", desc: "Древен ледено-каменен спътник на Юпитер, покрит с кратери." },
          titan: { icon: "🪐", name: "Титан", desc: "Най-големият спътник на Сатурн с плътна атмосфера и езера от течни въглеводороди." },
          enceladus: { icon: "❄️", name: "Енцелад", desc: "Леден спътник на Сатурн с гейзери от водна пара на южния полюс." },
          miranda: { icon: "🌌", name: "Миранда", desc: "Необичаен спътник на Уран с гигантски каньони и разнообразен релеф." },
          triton: { icon: "🔵", name: "Тритон", desc: "Най-големият спътник на Нептун с ретроградна орбита и азотни гейзери." }
        }
      },
      mn: {
        pageTitle: "Папайрусын нэрэмжит сансрын адал явдал",
        welcomeTitle: "ПАПАЙРУСЫН НЭРЭМЖИТ САНСРЫН АДАЛ ЯВДАЛД ТАВТАЙ МОРИЛ!",
        welcomeSub: "АГУУ ПАПАЙРУС ТАНД МЭНДЧИЛЖ БАЙНА! АДАЛ ЯВДАЛД БЭЛЭН ҮҮ?",
        startBtn: "АЯЛЛАА ЭХЛҮҮЛЭХ",
        mainTitle: "ПАПАЙРУСЫН НЭРЭМЖИТ САНСРЫН АДАЛ ЯВДАЛ",
        subtitle: "ПАПАЙРУСТАЙ ХАМТ САНСРЫГ СУДЛААРАЙ!",
        langLabel: "Хэл:",
        themeLabel: "Загварын сэдэв:",
        themeNormal: "Энгийн",
        themeHalloween: "Хэллоуин",
        themeWinter: "Өвлийн",
        themeDec16: "12-р сарын 16",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Нарны аймгийн гарагууд",
        moonsTitle: "Гарагуудын дагуулууд",
        moonsHeading: "🌙 Гаригийн дагуулууд",
        moonsSubtitle: "Нарны аймгийн дагуулуудыг судалж, сансрын ертөнцүүдийн талаар илүү ихийг мэдэж аваарай.",
        closeModal: "Хаах",
        sansBtnTitle: "САНСЫН ШИНЭЧЛЭЛҮҮД",
        sansBtnSub: "ШИНЭ ХЭСГҮҮД",
        sansBadge: "ШИНЭ ХЭСГҮҮД",
        sansModalTitle: "САНСЫН ШИНЭЧЛЭЛҮҮД",
        sansModalText: "САНС ШИНЭ ХЭСЭГ БОЛОН НУУЦУУД НЭМЛЭЭ! САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА БОЛОН МЕЧТЫ ЧАРЛИ МОРНИНГСТАР ХЭСГҮҮДИЙГ ҮЗЭЭРЭЙ!",
        authorBtnTitle: "ТӨСЛИЙН ЗОХИОГЧИЙН ЗАРЛАЛ",
        authorBtnSub: "ЧУХАЛ МЭДЭГДЭЛ",
        authorBadge: "ЧУХАЛ",
        authorModalTitle: "ТӨСЛИЙН ЗОХИОГЧИЙН ЗАРЛАЛ",
        authorModalText: "СЭЙН БЭЭ, СУДЛААЧАА! «ПАПАЙРУСЫН НЭРЭМЖИТ САНСРЫН АДАЛ ЯВДАЛ» ТӨСӨЛ ТАСРАЛТГҮЙ ХӨГЖИЖ БАЙНА — ШИНЭ ЕРТӨНЦ, КАРТ БОЛОН ХЭСГҮҮД ЦЭСИЙН НАВИГАЦИД ТАНЫГ ХҮЛЭЭЖ БАЙНА!",
        winterGreeting: "АГУУ ПАПАЙРУСААС ӨВЛИЙН БОЛОН ШИНЭ ЖИЛИЙН МЭНД ХҮРГЭЕ!",
        dec16Greeting: "12-Р САРЫН 16-НЫ МЭНД! ПАПАЙРУСЫН САНСРЫН МЭНДЧИЛГЭЭ!",
        planets: {
          mercury: { name: "Буд", desc: "Нарны аймгийн Наранд хамгийн ойр бөгөөд хамгийн хурдан гараг." },
          venus: { name: "Сугар", desc: "Өтгөн агаар мандал, хүчтэй хүлэмжийн эффект бүхий хамгийн халуун гараг." },
          earth: { name: "Дэлхий", desc: "Манай төрөлх гэр бөгөөд амьдрал, далай тэнгистэй цорын ганц мэдэгдэж буй гараг." },
          mars: { name: "Ангараг", desc: "Нарны аймгийн хамгийн өндөр уул болох Олимп галт уул оршдог Улаан гараг." },
          jupiter: { name: "Бархасбадь", desc: "Алдарт Их Улаан Толбо бүхий Нарны аймгийн хамгийн том хийн аварга." },
          saturn: { name: "Санчир", desc: "Тод мөсөн болон чулуун цагиргуудаараа алдартай хийн аварга." },
          uranus: { name: "Тэнгэрийн ван", desc: "Нарыг «хажуугаараа хэвтэж» тойрон эргэдэг цэнхэр өнгийн мөсөн аварга." },
          neptune: { name: "Далайн ван", desc: "Хамгийн хүчтэй салхитай Нарны аймгийн хамгийн алслагдсан гараг." },
          pluto: { name: "Дэлхий ван", desc: "Койперын бүсийн одой гараг." }
        },
        moons: {
          moon: { icon: "🌕", name: "Сар", desc: "Далайн түрлэг, татлагыг үүсгэдэг Дэлхийн байгалийн дагуул." },
          phobos: { icon: "🔴", name: "Фобос", desc: "Нам тойрог замд орших Ангараг гарагийн хамгийн том бөгөөд хамгийн ойр дагуул." },
          deimos: { icon: "🔴", name: "Деймос", desc: "Ангараг гарагийн хоёр дахь, жижиг бөгөөд илүү алслагдсан дагуул." },
          io: { icon: "🟠", name: "Ио", desc: "Бархасбадь болон бүх Нарны аймгийн галт уулын хамгийн идэвхтэй дагуул." },
          europa: { icon: "🧊", name: "Европа", desc: "Царцдасынх нь доор гадаргын доорх далай нуугдаж буй Бархасбадийн мөсөн дагуул." },
          ganymede: { icon: "🌑", name: "Ганимед", desc: "Нарны аймгийн хамгийн том дагуул — Буд гарагаас ч том." },
          callisto: { icon: "🌑", name: "Каллисто", desc: "Кратеруудаар бүрхэгдсэн Бархасбадийн эртний мөс-чулуун дагуул." },
          titan: { icon: "🪐", name: "Титан", desc: "Өтгөн агаар мандал, шингэн нүүрсустөрөгчийн нууртай Санчирын хамгийн том дагуул." },
          enceladus: { icon: "❄️", name: "Энцелад", desc: "Өмнөд туйлдаа усны уурын гейзертэй Санчирын мөсөн дагуул." },
          miranda: { icon: "🌌", name: "Миранда", desc: "Аварга хавцал, олон янзын гадаргуутай Тэнгэрийн ваны содон дагуул." },
          triton: { icon: "🔵", name: "Тритон", desc: "Ухрах тойрог зам, азотын гейзертэй Далайн ваны хамгийн том дагуул." }
        }
      },
      en: {
        pageTitle: "Space Adventure of Papyrus",
        welcomeTitle: "WELCOME TO THE SPACE ADVENTURE OF PAPYRUS!",
        welcomeSub: "THE GREAT PAPYRUS GREETS YOU! READY FOR ADVENTURE?",
        startBtn: "START JOURNEY",
        mainTitle: "SPACE ADVENTURE OF PAPYRUS",
        subtitle: "EXPLORE SPACE TOGETHER WITH PAPYRUS!",
        langLabel: "Language:",
        themeLabel: "Theme:",
        themeNormal: "Normal",
        themeHalloween: "Halloween",
        themeWinter: "Winter",
        themeDec16: "December 16",
        navGarden: "Сад Королёра",
        navPomni: "Атлас Помни",
        navDave: "Лаборатория безумного Дэйва",
        navCharlie: "Мечты Чарли Морнингстар",
        navDwarfs: "Карликовые планеты",
        navObjects: "Космические объекты",
        navCaine: "Энциклопедия Кейна",
        navJax: "джекс твой",
        navNewYear: "С Новым годом",
        planetsTitle: "Planets of the Solar System",
        moonsTitle: "Planetary Moons",
        moonsHeading: "🌙 Planetary Moons",
        moonsSubtitle: "Explore the moons of the Solar System and learn more about cosmic worlds.",
        closeModal: "Close",
        sansBtnTitle: "UPDATES FROM SANS",
        sansBtnSub: "NEW SECTIONS",
        sansBadge: "NEW SECTIONS",
        sansModalTitle: "UPDATES FROM SANS",
        sansModalText: "SANS ADDED NEW SECTIONS AND SECRETS! CHECK OUT САД КОРОЛЁРА, АТЛАС ПОМНИ, ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА, AND МЕЧТЫ ЧАРЛИ МОРНИНГСТАР!",
        authorBtnTitle: "ANNOUNCEMENT FROM THE PROJECT AUTHOR",
        authorBtnSub: "IMPORTANT MESSAGE",
        authorBadge: "IMPORTANT",
        authorModalTitle: "ANNOUNCEMENT FROM THE PROJECT AUTHOR",
        authorModalText: "HELLO, EXPLORER! SPACE ADVENTURE OF PAPYRUS IS CONSTANTLY GROWING — NEW WORLDS, CARDS, AND SECTIONS ARE WAITING FOR YOU IN THE NAVIGATION!",
        winterGreeting: "HAPPY WINTER AND NEW YEAR FROM THE GREAT PAPYRUS!",
        dec16Greeting: "HAPPY DECEMBER 16! SPACE GREETINGS FROM PAPYRUS!",
        planets: {
          mercury: { name: "Mercury", desc: "The closest and fastest planet to the Sun in the Solar System." },
          venus: { name: "Venus", desc: "The hottest planet with a dense atmosphere and strong greenhouse effect." },
          earth: { name: "Earth", desc: "Our home world and the only known planet with life and oceans." },
          mars: { name: "Mars", desc: "The Red Planet, home to Olympus Mons — the tallest volcano in the system." },
          jupiter: { name: "Jupiter", desc: "The largest gas giant in the Solar System with the famous Great Red Spot." },
          saturn: { name: "Saturn", desc: "A gas giant famous for its bright icy and rocky rings." },
          uranus: { name: "Uranus", desc: "A blue ice giant that orbits the Sun lying on its side." },
          neptune: { name: "Neptune", desc: "The farthest planet in the Solar System with the strongest winds." },
          pluto: { name: "Pluto", desc: "A dwarf planet in the Kuiper belt." }
        },
        moons: {
          moon: { icon: "🌕", name: "Moon", desc: "Earth's natural satellite that drives ocean tides." },
          phobos: { icon: "🔴", name: "Phobos", desc: "The largest and innermost moon of Mars in a low orbit." },
          deimos: { icon: "🔴", name: "Deimos", desc: "The second, smaller, and more distant moon of Mars." },
          io: { icon: "🟠", name: "Io", desc: "The most volcanically active moon of Jupiter and the Solar System." },
          europa: { icon: "🧊", name: "Europa", desc: "An icy moon of Jupiter hiding a subsurface ocean beneath its crust." },
          ganymede: { icon: "🌑", name: "Ganymede", desc: "The largest moon in the Solar System — larger than Mercury." },
          callisto: { icon: "🌑", name: "Callisto", desc: "An ancient icy-rocky moon of Jupiter covered in craters." },
          titan: { icon: "🪐", name: "Titan", desc: "Saturn's largest moon with a dense atmosphere and liquid hydrocarbon lakes." },
          enceladus: { icon: "❄️", name: "Enceladus", desc: "An icy moon of Saturn with water-vapor geysers at its south pole." },
          miranda: { icon: "🌌", name: "Miranda", desc: "An unusual moon of Uranus with giant canyons and varied terrain." },
          triton: { icon: "🔵", name: "Triton", desc: "Neptune's largest moon with a retrograde orbit and nitrogen geysers." }
        }
      }
    },

    atlas: {
      ru: {
        pageTitle: "Космический атлас: Великий Папайрус",
        headerTitle: "🌌 Космический атлас Великого Папайруса",
        backBtn: "← Вернуться назад",
        searchPlaceholder: "Поиск космического объекта...",
        searchAria: "Поиск космического объекта",
        muteBtn: "🔇 Выкл. звук",
        unmuteBtn: "🔊 Вкл. звук",
        infoDefaultTitle: "Выбери объект",
        infoDefaultText: "Нажми на любую карточку ниже, чтобы Папайрус рассказал тебе подробности!",
        questHeading: "🎯 Задание исследователя",
        questProgress: "Изучено: {count} из {total}",
        achievementsHeading: "🏆 Достижения",
        achExplorerTitle: "Начинающий астроном",
        achExplorerDesc: "Изучи 5 объектов",
        achMasterTitle: "Мастер космоса",
        achMasterDesc: "Изучи все {total} объектов",
        achBossTitle: "Победитель босса",
        achBossDesc: "Выиграй космическую викторину",
        quizBtn: "🧠 Космическая викторина",
        bossBtn: "👾 Сразиться с боссом",
        quizTitle: "Космическая викторина Папайруса",
        quizProgress: "Вопрос {current} из {total} • Очки: {score}",
        quizCorrect: "НЬЕХЕХЕ! БЛЕСТЯЩИЙ ОТВЕТ! +1 ОЧКО ВЕЛИКОЛЕПИЯ!",
        quizWrong: "ОЙ-ОЙ! НЕ ТОТ ОТВЕТ! ПРАВИЛЬНО: {answer}",
        quizFinishTitle: "ВИКТОРИНА ЗАВЕРШЕНА!",
        quizFinishSummary: "ТВОЙ РЕЗУЛЬТАТ: {score} ИЗ {total}!",
        quizFinishPerfect: "ТЫ АБСОЛЮТНЫЙ ГЕНИЙ КОСМОСА! ПАПАЙРУС ГОРДИТСЯ ТОБОЙ!",
        quizFinishGood: "ОТЛИЧНЫЙ РЕЗУЛЬТАТ! ЕЩЁ ЧУТЬ-ЧУТЬ И ТЫ СТАНЕШЬ МАСТЕРОМ!",
        quizFinishTryAgain: "НЕ ПЕРЕЖИВАЙ! ПОВТОРИ АТЛАС И ПОПРОБУЙ СНОВА!",
        quizRestartBtn: "🔄 Сыграть ещё раз",
        bossTitle: "Битва с Космическим Боссом",
        bossProgress: "Раунд {current} из {total}",
        bossCorrect: "ПРЯМОЕ ПОПАДАНИЕ! БОСС ПОТЕРЯЛ 20 HP!",
        bossWrong: "ПРОМАХ! БОСС АТАКУЕТ! ТЫ ПОТЕРЯЛ 34 HP! ПРАВИЛЬНО: {answer}",
        bossWinTitle: "ПОБЕДА! БОСС ПОВЕРЖЕН!",
        bossWinText: "ТЫ ЗАЩИТИЛ ГАЛАКТИКУ! ДОСТИЖЕНИЕ «ПОБЕДИТЕЛЬ БОССА» РАЗБЛОКИРОВАНО!",
        bossLoseTitle: "ПОРАЖЕНИЕ! КОРАБЛЬ ПОВРЕЖДЁН!",
        bossLoseText: "БОСС ОКАЗАЛСЯ СИЛЬНЕЕ В ЭТОТ РАЗ. ПОПРОБУЙ СНОВА!",
        bossRestartBtn: "⚔️ Сразиться снова",
        closeBtn: "Закрыть"
      },
      uk: {
        pageTitle: "Космічний атлас: Великий Папайрус",
        headerTitle: "🌌 Космічний атлас Великого Папайруса",
        backBtn: "← Повернутися назад",
        searchPlaceholder: "Пошук космічного об'єкта...",
        searchAria: "Пошук космічного об'єкта",
        muteBtn: "🔇 Вимк. звук",
        unmuteBtn: "🔊 Увімк. звук",
        infoDefaultTitle: "Обери об'єкт",
        infoDefaultText: "Натисни на будь-яку картку нижче, щоб Папайрус розповів тобі подробиці!",
        questHeading: "🎯 Завдання дослідника",
        questProgress: "Вивчено: {count} із {total}",
        achievementsHeading: "🏆 Досягнення",
        achExplorerTitle: "Астроном-початківець",
        achExplorerDesc: "Вивчи 5 об'єктів",
        achMasterTitle: "Майстер космосу",
        achMasterDesc: "Вивчи всі {total} об'єктів",
        achBossTitle: "Переможець боса",
        achBossDesc: "Виграй космічну вікторину",
        quizBtn: "🧠 Космічна вікторина",
        bossBtn: "👾 Битися з босом",
        quizTitle: "Космічна вікторина Папайруса",
        quizProgress: "Питання {current} із {total} • Очки: {score}",
        quizCorrect: "НЬЄХЕХЕ! БЛИСКУЧА ВІДПОВІДЬ! +1 ОЧКО ВЕЛИЧІ!",
        quizWrong: "ОЙ-ОЙ! НЕ ТА ВІДПОВІДЬ! ПРАВИЛЬНО: {answer}",
        quizFinishTitle: "ВІКТОРИНУ ЗАВЕРШЕНО!",
        quizFinishSummary: "ТВІЙ РЕЗУЛЬТАТ: {score} ІЗ {total}!",
        quizFinishPerfect: "ТИ АБСОЛЮТНИЙ ГЕНІЙ КОСМОСУ! ПАПАЙРУС ПИШАЄТЬСЯ ТОБОЮ!",
        quizFinishGood: "ЧУДОВИЙ РЕЗУЛЬТАТ! ЩЕ ТРОХИ І ТИ СТАНЕШ МАЙСТРОМ!",
        quizFinishTryAgain: "НЕ ХВИЛЮЙСЯ! ПОВТОРИ АТЛАС І СПРОБУЙ ЗНОВУ!",
        quizRestartBtn: "🔄 Зіграти ще раз",
        bossTitle: "Битва з Космічним Босом",
        bossProgress: "Раунд {current} із {total}",
        bossCorrect: "ПРЯМЕ ВЛУЧАННЯ! БОС ВТРАТИВ 20 HP!",
        bossWrong: "ПРОМАХ! БОС АТАКУЄ! ТИ ВТРАТИВ 34 HP! ПРАВИЛЬНО: {answer}",
        bossWinTitle: "ПЕРЕМОГА! БОСА ПЕРЕМОЖЕНО!",
        bossWinText: "ТИ ЗАХИСТИВ ГАЛАКТИКУ! ДОСЯГНЕННЯ «ПЕРЕМОЖЕЦЬ БОСА» РОЗБЛОКОВАНО!",
        bossLoseTitle: "ПОРАЗКА! КОРАБЕЛЬ ПОШКОДЖЕНО!",
        bossLoseText: "БОС ВИЯВИВСЯ СИЛЬНІШИМ ЦЬОГО РАЗУ. СПРОБУЙ ЗНОВУ!",
        bossRestartBtn: "⚔️ Битися знову",
        closeBtn: "Закрити"
      },
      bg: {
        pageTitle: "Космически атлас: Великият Папайрус",
        headerTitle: "🌌 Космически атлас на Великия Папайрус",
        backBtn: "← Назад",
        searchPlaceholder: "Търсене на космически обект...",
        searchAria: "Търсене на космически обект",
        muteBtn: "🔇 Изкл. звук",
        unmuteBtn: "🔊 Вкл. звук",
        infoDefaultTitle: "Избери обект",
        infoDefaultText: "Натисни върху която и да е карта по-долу, за да ти разкаже Папайрус подробности!",
        questHeading: "🎯 Задача на изследователя",
        questProgress: "Изучени: {count} от {total}",
        achievementsHeading: "🏆 Постижения",
        achExplorerTitle: "Начинаещ астроном",
        achExplorerDesc: "Изучи 5 обекта",
        achMasterTitle: "Майстор на космоса",
        achMasterDesc: "Изучи всички {total} обекта",
        achBossTitle: "Победител на боса",
        achBossDesc: "Спечели космическата викторину",
        quizBtn: "🧠 Космическа викторина",
        bossBtn: "👾 Бий се с боса",
        quizTitle: "Космическа викторина на Папайрус",
        quizProgress: "Въпрос {current} от {total} • Точки: {score}",
        quizCorrect: "НЬЕХЕХЕ! БЛЕСТЯЩ ОТГОВОР! +1 ТОЧКА ВЕЛИКОЛЕПИЕ!",
        quizWrong: "ОЙ-ОЙ! ГРЕШЕН ОТГОВОР! ПРАВИЛНО: {answer}",
        quizFinishTitle: "ВИКТОРИНАТА ПРИКЛЮЧИ!",
        quizFinishSummary: "ТВОЯТ РЕЗУЛТАТ: {score} ОТ {total}!",
        quizFinishPerfect: "ТИ СИ АБСОЛЮТЕН ГЕНИЙ НА КОСМОСА! ПАПАЙРУС СЕ ГОРДЕЕ С ТЕБ!",
        quizFinishGood: "ОТЛИЧЕН РЕЗУЛТАТ! ОЩЕ МАЛКО И ЩЕ СТАНЕШ МАЙСТОР!",
        quizFinishTryAgain: "НЕ СЕ ПРИТЕСНЯВАЙ! ПРЕГОВОРИ АТЛАСА И ОПИТАЙ ОТНОВО!",
        quizRestartBtn: "🔄 Играй отново",
        bossTitle: "Битка с Космическия Бос",
        bossProgress: "Рунд {current} от {total}",
        bossCorrect: "ТОЧНО ПОПАДЕНИЕ! БОСЪТ ЗАГУБИ 20 HP!",
        bossWrong: "ПРОПУСК! БОСЪТ АТАКУВА! ЗАГУБИ 34 HP! ПРАВИЛНО: {answer}",
        bossWinTitle: "ПОБЕДА! БОСЪТ Е ПОБЕДЕН!",
        bossWinText: "ТИ ЗАЩИТИ ГАЛАКТИКАТА! ПОСТИЖЕНИЕТО «ПОБЕДИТЕЛ НА БОСА» Е ОТКЛЮЧЕНО!",
        bossLoseTitle: "ПОРАЖЕНИЕ! КОРАБЪТ Е ПОВРЕДЕН!",
        bossLoseText: "БОСЪТ СЕ ОКАЗА ПО-СИЛЕН ТОЗИ ПЪТ. ОПИТАЙ ОТНОВО!",
        bossRestartBtn: "⚔️ Бий се отново",
        closeBtn: "Затвори"
      },
      mn: {
        pageTitle: "Сансрын атлас: Агуу Папайрус",
        headerTitle: "🌌 Агуу Папайрусын сансрын атлас",
        backBtn: "← Буцах",
        searchPlaceholder: "Сансрын биет хайх...",
        searchAria: "Сансрын биет хайх",
        muteBtn: "🔇 Дуу хаах",
        unmuteBtn: "🔊 Дуу нээх",
        infoDefaultTitle: "Биет сонгоно уу",
        infoDefaultText: "Папайрус танд дэлгэрэнгүй ярьж өгөхийн тулд доорх дурын карт дээр дарна уу!",
        questHeading: "🎯 Судлаачийн даалгавар",
        questProgress: "Судалсан: {count} / {total}",
        achievementsHeading: "🏆 Амжилтууд",
        achExplorerTitle: "Анхан шатны одон оронч",
        achExplorerDesc: "5 биет судлах",
        achMasterTitle: "Сансрын мастер",
        achMasterDesc: "Бүх {total} биетийг судлах",
        achBossTitle: "Боссыг ялагч",
        achBossDesc: "Сансрын асуулт хариултад ялах",
        quizBtn: "🧠 Сансрын асуулт хариулт",
        bossBtn: "👾 Босстой тулалдах",
        quizTitle: "Папайрусын сансрын асуулт хариулт",
        quizProgress: "Асуулт {current} / {total} • Оноо: {score}",
        quizCorrect: "НЬЕХЕХЕ! ГАЙХАЛТАЙ ХАРИУЛТ! +1 СҮР ЖАВХЛАНГИЙН ОНОО!",
        quizWrong: "ӨӨ! БУРУУ ХАРИУЛТ! ЗӨВ НЬ: {answer}",
        quizFinishTitle: "АСУУЛТ ХАРИУЛТ ДУУСЛАА!",
        quizFinishSummary: "ТАНЫ ҮР ДҮН: {total}-ААС {score}!",
        quizFinishPerfect: "ТА БОЛ САНСРЫН ЖИНХЭНЭ СУУТ УХААНТАН! ПАПАЙРУС ТАНААР БАХАРХАЖ БАЙНА!",
        quizFinishGood: "САЙН ҮР ДҮН! ДАХИАД ЖААХАН ХИЧЭЭВЭЛ МАСТЕР БОЛНО!",
        quizFinishTryAgain: "САНАА ЗОВОЛТГҮЙ! АТЛАСАА ДАВТААД ДАХИН ОРОЛДООРОЙ!",
        quizRestartBtn: "🔄 Дахин тоглох",
        bossTitle: "Сансрын Босстой хийх тулаан",
        bossProgress: "Үе {current} / {total}",
        bossCorrect: "ШУУД ОНОВ! БОСС 20 HP АЛДЛАА!",
        bossWrong: "АЛДЛАА! БОСС ДОВТОЛЖ БАЙНА! ТА 34 HP АЛДЛАА! ЗӨВ НЬ: {answer}",
        bossWinTitle: "ЯЛАЛТ! БОСС ЯЛАГДЛАА!",
        bossWinText: "ТА ГАЛАКТИКИЙГ ХАМГААЛЛАА! «БОССЫГ ЯЛАГЧ» АМЖИЛТ НЭЭГДЛЭЭ!",
        bossLoseTitle: "ЯЛАГДАЛ! ХӨЛӨГ ГЭМТЛЭЭ!",
        bossLoseText: "ЭНЭ УДАА БОСС ИЛҮҮ ХҮЧТЭЙ БАЙЛАА. ДАХИН ОРОЛДООРОЙ!",
        bossRestartBtn: "⚔️ Дахин тулалдах",
        closeBtn: "Хаах"
      },
      en: {
        pageTitle: "Space Atlas: The Great Papyrus",
        headerTitle: "🌌 Space Atlas of the Great Papyrus",
        backBtn: "← Go Back",
        searchPlaceholder: "Search space object...",
        searchAria: "Search space object",
        muteBtn: "🔇 Mute",
        unmuteBtn: "🔊 Unmute",
        infoDefaultTitle: "Choose an object",
        infoDefaultText: "Click any card below so Papyrus can tell you all the details!",
        questHeading: "🎯 Explorer Quest",
        questProgress: "Explored: {count} of {total}",
        achievementsHeading: "🏆 Achievements",
        achExplorerTitle: "Rookie Astronomer",
        achExplorerDesc: "Explore 5 objects",
        achMasterTitle: "Space Master",
        achMasterDesc: "Explore all {total} objects",
        achBossTitle: "Boss Vanquisher",
        achBossDesc: "Win the space quiz battle",
        quizBtn: "🧠 Space Quiz",
        bossBtn: "👾 Fight the Boss",
        quizTitle: "Papyrus's Space Quiz",
        quizProgress: "Question {current} of {total} • Score: {score}",
        quizCorrect: "NYEHEHE! BRILLIANT ANSWER! +1 POINT OF GREATNESS!",
        quizWrong: "OH NO! WRONG ANSWER! CORRECT: {answer}",
        quizFinishTitle: "QUIZ COMPLETE!",
        quizFinishSummary: "YOUR SCORE: {score} OUT OF {total}!",
        quizFinishPerfect: "YOU ARE AN ABSOLUTE SPACE GENIUS! PAPYRUS IS PROUD OF YOU!",
        quizFinishGood: "GREAT RESULT! JUST A LITTLE MORE AND YOU'LL BE A MASTER!",
        quizFinishTryAgain: "DON'T WORRY! REVIEW THE ATLAS AND TRY AGAIN!",
        quizRestartBtn: "🔄 Play Again",
        bossTitle: "Space Boss Battle",
        bossProgress: "Round {current} of {total}",
        bossCorrect: "DIRECT HIT! THE BOSS LOST 20 HP!",
        bossWrong: "MISS! THE BOSS ATTACKS! YOU LOST 34 HP! CORRECT: {answer}",
        bossWinTitle: "VICTORY! BOSS DEFEATED!",
        bossWinText: "YOU PROTECTED THE GALAXY! ACHIEVEMENT 'BOSS VANQUISHER' UNLOCKED!",
        bossLoseTitle: "DEFEAT! SHIP DAMAGED!",
        bossLoseText: "THE BOSS WAS STRONGER THIS TIME. TRY AGAIN!",
        bossRestartBtn: "⚔️ Fight Again",
        closeBtn: "Close"
      }
    }
  };

  const NEW_YEAR_TEXTS = {
    ru: { title: "🌌 Новогоднее поздравление — 2027 год", wishPlaceholder: "Загадай желание под бой курантов...", backHome: "← На главную" },
    kk: { title: "🌌 Жаңа жылдық құттықтау — 2027 жыл", wishPlaceholder: "2027 жылға тілек тілеңіз...", backHome: "← Басты бетке" },
    cs: { title: "🌌 Novoroční přání — 2027", wishPlaceholder: "Přijďte si něco přát...", backHome: "← Na hlavní stránku" },
    en: { title: "🌌 New Year's Greeting — 2027", wishPlaceholder: "Make a wish as the clock chimes...", backHome: "← Back to Home" },
    de: { title: "🌌 Neujahrsgruß — 2027", wishPlaceholder: "Wünsch dir etwas für 2027...", backHome: "← Zur Startseite" },
    fr: { title: "🌌 Vœux du Nouvel An — 2027", wishPlaceholder: "Faites un vœu pour 2027...", backHome: "← Accueil" },
    es: { title: "🌌 Felicitación de Año Nuevo — 2027", wishPlaceholder: "Pide un deseo para 2027...", backHome: "← Inicio" },
    it: { title: "🌌 Auguri di Buon Anno — 2027", wishPlaceholder: "Esprimi un desiderio per il 2027...", backHome: "← Home" },
    pl: { title: "🌌 Noworoczne życzenia — 2027", wishPlaceholder: "Złóż życzenie na 2027...", backHome: "← Strona główna" },
    nl: { title: "🌌 Nieuwjaarswens — 2027", wishPlaceholder: "Doe een wens voor 2027...", backHome: "← Naar home" },
    uk: { title: "🌌 Новорічне привітання — 2027 рік", wishPlaceholder: "Загадай бажання на 2027 рік...", backHome: "← На головну" },
    bg: { title: "🌌 Новогодишен поздрав — 2027", wishPlaceholder: "Пожелай си нещо за 2027...", backHome: "← Към началото" },
    mn: { title: "🌌 Шинэ жилийн мэндчилгээ — 2027", wishPlaceholder: "2027 оны хүслээ шивнээрэй...", backHome: "← Нүүр хуудас" }
  };

  SUPPORTED_LANGS.forEach((lang) => {
    ["index", "atlas"].forEach((page) => {
      if (!PAGE_TEXTS[page][lang]) {
        PAGE_TEXTS[page][lang] = {};
      }
      const fallback = PAGE_TEXTS[page].en || PAGE_TEXTS[page].ru;
      Object.keys(fallback).forEach((key) => {
        if (PAGE_TEXTS[page][lang][key] === undefined) {
          PAGE_TEXTS[page][lang][key] = fallback[key];
        }
      });
    });
  });

  // Совместимый словарь по языкам для обращений вида SITE_TEXTS[lang].index / .newYear / .common
  const SITE_TEXTS = {};
  SUPPORTED_LANGS.forEach((lang) => {
    const ny = NEW_YEAR_TEXTS[lang] || NEW_YEAR_TEXTS.ru;
    SITE_TEXTS[lang] = {
      common: { backHome: ny.backHome },
      newYear: { title: ny.title, wishPlaceholder: ny.wishPlaceholder },
      index: PAGE_TEXTS.index[lang],
      atlas: PAGE_TEXTS.atlas[lang]
    };
  });
  SITE_TEXTS.index = PAGE_TEXTS.index;
  SITE_TEXTS.atlas = PAGE_TEXTS.atlas;

  // Поддерживает оба вызова:
  // 1) getSiteText("index", "uk", "mainTitle", vars)
  // 2) getSiteText("index.mainTitle", "uk", vars)
  function getSiteText(pageOrPath, langOrVars, keyOrUndefined, varsOrUndefined) {
    if (
      typeof pageOrPath === "string" &&
      pageOrPath.includes(".") &&
      !PAGE_TEXTS[pageOrPath]
    ) {
      const lang = isSupportedLang(langOrVars) ? langOrVars : resolveLang();
      const vars = !isSupportedLang(langOrVars) && typeof langOrVars === "object" ? langOrVars : keyOrUndefined;
      const dict = SITE_TEXTS[lang] || SITE_TEXTS.ru;
      const fallbackDict = SITE_TEXTS.ru;
      const val = getByPath(dict, pageOrPath) ?? getByPath(fallbackDict, pageOrPath) ?? "";
      return typeof val === "string" ? formatTemplate(val, vars) : val;
    }

    const page = pageOrPath;
    const activeLang = isSupportedLang(langOrVars) ? langOrVars : resolveLang();
    const key = keyOrUndefined;
    const vars = varsOrUndefined;
    const pageDict = PAGE_TEXTS[page] || {};
    const langDict = pageDict[activeLang] || pageDict.ru || {};
    const fallbackDict = pageDict.ru || {};
    const value = langDict[key] !== undefined ? langDict[key] : fallbackDict[key];
    return typeof value === "string" ? formatTemplate(value, vars) : value;
  }

  function applySiteTexts(lang) {
    const activeLang = resolveLang(lang);
    global.currentLanguage = activeLang;
    if (global.document?.documentElement) {
      global.document.documentElement.lang = activeLang;
    }

    const page = global.document?.body?.dataset?.sitePage;
    if (page && PAGE_TEXTS[page]) {
      const pageTitle = getSiteText(page, activeLang, "pageTitle");
      if (typeof pageTitle === "string" && pageTitle) {
        global.document.title = pageTitle;
      }

      global.document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const text = key.includes(".")
          ? getSiteText(key, activeLang)
          : getSiteText(page, activeLang, key);
        if (typeof text === "string") el.textContent = text;
      });

      global.document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        const text = key.includes(".")
          ? getSiteText(key, activeLang)
          : getSiteText(page, activeLang, key);
        if (typeof text === "string") el.setAttribute("placeholder", text);
      });

      global.document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria");
        const text = key.includes(".")
          ? getSiteText(key, activeLang)
          : getSiteText(page, activeLang, key);
        if (typeof text === "string") el.setAttribute("aria-label", text);
      });
    }

    global.dispatchEvent(
      new CustomEvent("site:langchange", { detail: { lang: activeLang } })
    );
  }

  function setSiteLanguage(lang) {
    const target = isSupportedLang(lang) ? lang : "ru";
    try {
      global.localStorage.setItem(STORAGE_KEY, target);
      global.localStorage.setItem(LEGACY_STORAGE_KEY, target);
    } catch (_) {}
    applySiteTexts(target);
  }

  global.currentLanguage = resolveLang();
  global.SITE_TEXTS = SITE_TEXTS;
  global.getSiteText = getSiteText;
  global.applySiteTexts = applySiteTexts;
  global.applyDomTranslations = applySiteTexts;
  global.setSiteLanguage = setSiteLanguage;
})(window);