document.documentElement.dataset.localizationManaged = "true";
let kainLanguage=localStorage.getItem("siteLanguage")||"ru";const kainTranslations={ru:{title:"📚 Энциклопедия Кейна",subtitle:"История рождения и развития планет Солнечной системы.",back:"← Космическое приключение",cards:["Рождение Солнечной системы","Формирование каменных планет","Рождение гигантов","Как появилась Земля","Рождение Луны","Миры за Нептуном"],texts:["Около 4,6 млрд лет назад огромное облако газа и пыли начало сжиматься под действием гравитации. В центре сформировалось молодое Солнце, а вокруг него возник вращающийся протопланетный диск.","Во внутренней части диска температура была выше. Здесь сталкивались и объединялись твёрдые частицы, постепенно образуя Меркурий, Венеру, Землю и Марс.","Дальше от Солнца было холоднее, поэтому крупные зародыши могли накопить много льда и газа. Так сформировались Юпитер, Сатурн, Уран и Нептун.","Земля росла из столкновений планетезималей. После формирования она постепенно остыла, сформировались кора, океаны и атмосфера, а позднее возникла жизнь.","Согласно наиболее принятой модели, молодая Земля столкнулась с крупным небесным телом. Из выброшенного материала вокруг Земли сформировалась Луна.","За орбитой Нептуна сохранилось множество ледяных тел. Среди них находятся Плутон и другие карликовые планеты пояса Койпера и рассеянного диска."]},es:{title:"📚 Enciclopedia de Kain",subtitle:"Historia del nacimiento y evolución de los planetas del Sistema Solar.",back:"← Aventura espacial",cards:["Nacimiento del Sistema Solar","Formación de los planetas rocosos","Nacimiento de los gigantes","Cómo apareció la Tierra","Nacimiento de la Luna","Mundos más allá de Neptuno"],texts:["Hace unos 4.600 millones de años, una enorme nube de gas y polvo comenzó a colapsar por la gravedad. En el centro nació el Sol y alrededor se formó un disco protoplanetario.","En la región interior del disco hacía más calor. Las partículas sólidas chocaron y se unieron hasta formar Mercurio, Venus, la Tierra y Marte.","Más lejos del Sol hacía más frío, lo que permitió a grandes núcleos acumular hielo y gas. Así surgieron Júpiter, Saturno, Urano y Neptuno.","La Tierra creció mediante colisiones de planetesimales. Después se enfrió y desarrolló corteza, océanos y atmósfera; mucho más tarde apareció la vida.","Según el modelo más aceptado, la Tierra joven chocó con un cuerpo grande. El material expulsado terminó formando la Luna.","Más allá de Neptuno quedaron muchos cuerpos helados, entre ellos Plutón y otros planetas enanos del cinturón de Kuiper y del disco disperso."]},it:{title:"📚 Enciclopedia di Kain",subtitle:"La storia della nascita e dell'evoluzione dei pianeti del Sistema Solare.",back:"← Avventura spaziale",cards:["Nascita del Sistema Solare","Formazione dei pianeti rocciosi","Nascita dei giganti","Come è nata la Terra","Nascita della Luna","Mondi oltre Nettuno"],texts:["Circa 4,6 miliardi di anni fa, un'enorme nube di gas e polvere iniziò a collassare sotto la gravità. Al centro nacque il giovane Sole e intorno si formò un disco protoplanetario.","Nella parte interna del disco la temperatura era più alta. Le particelle solide si scontrarono e si unirono, formando Mercurio, Venere, la Terra e Marte.","Più lontano dal Sole faceva più freddo, permettendo ai grandi nuclei di accumulare ghiaccio e gas. Nacquero così Giove, Saturno, Urano e Nettuno.","La Terra crebbe attraverso collisioni tra planetesimi. In seguito si raffreddò e sviluppò crosta, oceani e atmosfera; molto più tardi comparve la vita.","Secondo il modello più accettato, la Terra giovane entrò in collisione con un grande corpo celeste. Il materiale espulso formò la Luna.","Oltre Nettuno sono rimasti molti corpi ghiacciati, tra cui Plutone e altri pianeti nani della fascia di Kuiper e del disco diffuso."]}};
/* Дополняем локализацию энциклопедии Кейна до всех десяти языков. */
kainTranslations.kk = {
  title:"📚 Кейн энциклопедиясы", subtitle:"Күн жүйесі ғаламшарларының пайда болуы мен дамуының тарихы.", back:"← Ғарыштық шытырман оқиғаға оралу",
  cards:["Күн жүйесінің пайда болуы","Тасты ғаламшарлардың қалыптасуы","Алып ғаламшарлардың пайда болуы","Жер қалай пайда болды","Айдың пайда болуы","Нептуннан арғы әлемдер"],
  texts:["Шамамен 4,6 миллиард жыл бұрын газ бен шаңнан тұратын алып бұлт тартылыс күшінің әсерінен сығыла бастады. Ортасында жас Күн пайда болып, айналасында протопланеталық диск түзілді.","Дискінің ішкі бөлігінде температура жоғары болды. Қатты бөлшектер соқтығысып, біріге келе Меркурийді, Шолпанды, Жерді және Марсты қалыптастырды.","Күннен алыстау жерде суық болғандықтан, ірі ұрық денелер мұз бен газды жинай алды. Осылайша Юпитер, Сатурн, Уран және Нептун пайда болды.","Жер планетезимальдардың соқтығысуы арқылы өсті. Кейін біртіндеп суып, қыртысы, мұхиттары мен атмосферасы қалыптасты, ал өмір одан әлдеқайда кейін пайда болды.","Ең көп қолдау тапқан үлгі бойынша, жас Жер үлкен аспан денесімен соқтығысқан. Шашыраған материалдан Жерді айнала Ай қалыптасты.","Нептун орбитасынан тыс көптеген мұзды денелер сақталған. Олардың арасында Плутон және Койпер белдеуі мен шашыраңқы дискідегі басқа ергежейлі ғаламшарлар бар."],
  footer:"🌌 Кейн энциклопедиясы © 2026"
};
kainTranslations.cs = {
  title:"📚 Caineova encyklopedie", subtitle:"Historie vzniku a vývoje planet Sluneční soustavy.", back:"← Zpět na vesmírné dobrodružství",
  cards:["Zrození Sluneční soustavy","Vznik kamenných planet","Zrození obrů","Jak vznikla Země","Vznik Měsíce","Světy za Neptunem"],
  texts:["Přibližně před 4,6 miliardy let se obrovský oblak plynu a prachu začal vlivem gravitace smršťovat. Uprostřed vzniklo mladé Slunce a kolem něj protoplanetární disk.","Ve vnitřní části disku bylo tepleji. Pevné částice do sebe narážely a spojovaly se, až postupně vytvořily Merkur, Venuši, Zemi a Mars.","Dál od Slunce bylo chladněji, takže velká zárodečná tělesa mohla nahromadit led a plyn. Tak vznikly Jupiter, Saturn, Uran a Neptun.","Země rostla díky srážkám planetesimál. Později postupně vychladla a vznikla kůra, oceány i atmosféra; život se objevil mnohem později.","Podle nejpřijímanějšího modelu se mladá Země srazila s velkým kosmickým tělesem. Z vyvrženého materiálu se kolem Země vytvořil Měsíc.","Za oběžnou dráhou Neptunu zůstalo mnoho ledových těles, včetně Pluta a dalších trpasličích planet Kuiperova pásu a rozptýleného disku."],
  footer:"🌌 Caineova encyklopedie © 2026"
};
kainTranslations.en = {
  title:"📚 Caine’s Encyclopedia", subtitle:"The story of how the planets of the Solar System formed and evolved.", back:"← Back to the space adventure",
  cards:["Birth of the Solar System","Formation of the rocky planets","Birth of the giants","How Earth formed","Birth of the Moon","Worlds beyond Neptune"],
  texts:["About 4.6 billion years ago, a huge cloud of gas and dust began to collapse under gravity. The young Sun formed at its center, surrounded by a rotating protoplanetary disc.","The inner part of the disc was hotter. Solid particles collided and merged, gradually forming Mercury, Venus, Earth, and Mars.","Farther from the Sun it was colder, allowing large planetary cores to gather ice and gas. Jupiter, Saturn, Uranus, and Neptune formed this way.","Earth grew through collisions between planetesimals. It gradually cooled, forming a crust, oceans, and an atmosphere; life appeared much later.","According to the leading model, the young Earth collided with a large celestial body. Ejected material gathered around Earth and formed the Moon.","Many icy bodies remain beyond Neptune, including Pluto and other dwarf planets in the Kuiper Belt and scattered disc."],
  footer:"🌌 Caine’s Encyclopedia © 2026"
};
kainTranslations.de = {
  title:"📚 Caines Enzyklopädie", subtitle:"Die Entstehung und Entwicklung der Planeten des Sonnensystems.", back:"← Zurück zum Weltraumabenteuer",
  cards:["Die Entstehung des Sonnensystems","Entstehung der Gesteinsplaneten","Die Geburt der Riesenplaneten","Wie die Erde entstand","Die Entstehung des Mondes","Welten jenseits des Neptun"],
  texts:["Vor etwa 4,6 Milliarden Jahren begann eine riesige Gas- und Staubwolke unter dem Einfluss der Schwerkraft zu kollabieren. Im Zentrum entstand die junge Sonne, umgeben von einer protoplanetaren Scheibe.","Im inneren Teil der Scheibe war es heißer. Feste Teilchen stießen zusammen und verbanden sich allmählich zu Merkur, Venus, Erde und Mars.","Weiter von der Sonne entfernt war es kälter, sodass große Planetenvorläufer viel Eis und Gas sammeln konnten. So entstanden Jupiter, Saturn, Uranus und Neptun.","Die Erde wuchs durch Zusammenstöße von Planetesimalen. Später kühlte sie ab, und Kruste, Ozeane und Atmosphäre entstanden; Leben entwickelte sich viel später.","Nach dem heute meist anerkannten Modell stieß die junge Erde mit einem großen Himmelskörper zusammen. Aus dem herausgeschleuderten Material bildete sich der Mond.","Jenseits der Neptunbahn blieben viele Eiskörper erhalten, darunter Pluto und weitere Zwergplaneten im Kuipergürtel und in der Streuscheibe."],
  footer:"🌌 Caines Enzyklopädie © 2026"
};
kainTranslations.fr = {
  title:"📚 Encyclopédie de Caine", subtitle:"L’histoire de la formation et de l’évolution des planètes du Système solaire.", back:"← Retour à l’aventure spatiale",
  cards:["Naissance du Système solaire","Formation des planètes rocheuses","Naissance des géantes","Comment la Terre s’est formée","Naissance de la Lune","Mondes au-delà de Neptune"],
  texts:["Il y a environ 4,6 milliards d’années, un immense nuage de gaz et de poussière a commencé à s’effondrer sous l’effet de la gravité. Le jeune Soleil s’est formé au centre, entouré d’un disque protoplanétaire.","La partie intérieure du disque était plus chaude. Les particules solides sont entrées en collision et se sont assemblées pour former progressivement Mercure, Vénus, la Terre et Mars.","Plus loin du Soleil, le froid permettait aux grands noyaux planétaires d’accumuler de la glace et du gaz. Jupiter, Saturne, Uranus et Neptune se sont ainsi formées.","La Terre s’est développée grâce aux collisions entre planétésimaux. Elle s’est ensuite refroidie, formant une croûte, des océans et une atmosphère ; la vie est apparue bien plus tard.","Selon le modèle le plus accepté, la jeune Terre est entrée en collision avec un grand corps céleste. Les débris éjectés se sont rassemblés pour former la Lune.","Au-delà de Neptune subsistent de nombreux corps glacés, dont Pluton et d’autres planètes naines de la ceinture de Kuiper et du disque diffus."],
  footer:"🌌 Encyclopédie de Caine © 2026"
};
kainTranslations.pl = {
  title:"📚 Encyklopedia Caine’a", subtitle:"Historia powstania i rozwoju planet Układu Słonecznego.", back:"← Wróć do kosmicznej przygody",
  cards:["Narodziny Układu Słonecznego","Powstawanie planet skalistych","Narodziny olbrzymów","Jak powstała Ziemia","Narodziny Księżyca","Światy za Neptunem"],
  texts:["Około 4,6 miliarda lat temu ogromny obłok gazu i pyłu zaczął kurczyć się pod wpływem grawitacji. W jego centrum powstało młode Słońce, a wokół niego wirujący dysk protoplanetarny.","W wewnętrznej części dysku było goręcej. Stałe cząstki zderzały się i łączyły, stopniowo tworząc Merkurego, Wenus, Ziemię i Marsa.","Dalej od Słońca było chłodniej, więc duże zalążki planet mogły gromadzić lód i gaz. W ten sposób powstały Jowisz, Saturn, Uran i Neptun.","Ziemia rosła dzięki zderzeniom planetozymali. Z czasem ostygła, tworząc skorupę, oceany i atmosferę; życie pojawiło się znacznie później.","Według najpowszechniej przyjmowanego modelu młoda Ziemia zderzyła się z dużym ciałem niebieskim. Z wyrzuconego materiału uformował się Księżyc.","Za orbitą Neptuna pozostało wiele lodowych ciał, w tym Pluton i inne planety karłowate z Pasa Kuipera oraz dysku rozproszonego."],
  footer:"🌌 Encyklopedia Caine’a © 2026"
};
kainTranslations.nl = {
  title:"📚 Caines encyclopedie", subtitle:"Het verhaal van het ontstaan en de ontwikkeling van de planeten in het zonnestelsel.", back:"← Terug naar het ruimteavontuur",
  cards:["Het ontstaan van het zonnestelsel","De vorming van rotsplaneten","De geboorte van de reuzen","Hoe de aarde ontstond","De geboorte van de maan","Werelden voorbij Neptunus"],
  texts:["Ongeveer 4,6 miljard jaar geleden begon een enorme wolk van gas en stof door de zwaartekracht samen te trekken. In het midden ontstond de jonge zon, met een draaiende protoplanetaire schijf eromheen.","In het binnenste deel van de schijf was het warmer. Vaste deeltjes botsten en klonterden samen en vormden geleidelijk Mercurius, Venus, de aarde en Mars.","Verder van de zon was het kouder, waardoor grote planeetkernen veel ijs en gas konden verzamelen. Zo ontstonden Jupiter, Saturnus, Uranus en Neptunus.","De aarde groeide door botsingen tussen planetesimalen. Later koelde ze geleidelijk af en ontstonden de korst, oceanen en atmosfeer; leven ontstond veel later.","Volgens het meest geaccepteerde model botste de jonge aarde met een groot hemellichaam. Uit het weggeslingerde materiaal vormde zich de maan.","Voorbij de baan van Neptunus zijn veel ijzige objecten overgebleven, waaronder Pluto en andere dwergplaneten in de Kuipergordel en de verstrooide schijf."],
  footer:"🌌 Caines encyclopedie © 2026"
};
kainTranslations.uk = {
    title: "📚 Енциклопедія Кейна",
    subtitle: "Історія народження та розвитку планет Сонячної системи.",
    back: "← Космічна пригода",
    cards: [
        "Народження Сонячної системи",
        "Формування кам'янистих планет",
        "Народження гігантів",
        "Як з'явилася Земля",
        "Народження Місяця",
        "Світи за Нептуном"
    ],
    texts: [
        "Близько 4,6 мільярда років тому величезна хмара газу й пилу почала стискатися під дією гравітації. У центрі сформувалося молоде Сонце, а навколо нього виник протопланетний диск.",
        "У внутрішній частині диска температура була вищою. Тут стикалися й об'єднувалися тверді частинки, поступово утворивши Меркурій, Венеру, Землю та Марс.",
        "Далі від Сонця було холодніше, тому великі зародки планет змогли накопичити багато льоду й газу. Так сформувалися Юпітер, Сатурн, Уран і Нептун.",
        "Земля зростала внаслідок зіткнень планетезималей. Після формування вона поступово охолола, утворилися кора, океани та атмосфера, а згодом виникло життя.",
        "Згідно з найпоширенішою моделлю, молода Земля зіткнулася з великим небесним тілом. З викинутого матеріалу навколо Землі сформувався Місяць.",
        "За орбітою Нептуна збереглося багато крижаних тіл. Серед них — Плутон та інші карликові планети поясу Койпера й розсіяного диска."
    ],
    footer: "🌌 Енциклопедія Кейна © 2026"
};

kainTranslations.bg = {
    title: "📚 Енциклопедия на Кейн",
    subtitle: "История на раждането и развитието на планетите в Слънчевата система.",
    back: "← Космическо приключение",
    cards: [
        "Раждане на Слънчевата система",
        "Формиране на скалистите планети",
        "Раждане на гигантите",
        "Как се е появила Земята",
        "Раждане на Луната",
        "Светове отвъд Нептун"
    ],
    texts: [
        "Преди около 4,6 милиарда години огромен облак от газ и прах започнал да се свива под действието на гравитацията. В центъра се формирало младото Слънце, а около него — протопланетен диск.",
        "Във вътрешната част на диска температурата била по-висока. Там твърдите частици се сблъсквали и сливали, образувайки Меркурий, Венера, Земята и Марс.",
        "По-далеч от Слънцето било по-студено, затова големите зародиши натрупали много лед и газ. Така се образували Юпитер, Сатурн, Уран и Нептун.",
        "Земята нараснала чрез сблъсъци на планетезимали. След формирането си постепенно изстинала, появили се кора, океани и атмосфера, а по-късно — и живот.",
        "Според най-приетия модел младата Земя се е сблъскала с голямо небесно тяло. От изхвърления материал около Земята се е образувала Луната.",
        "Отвъд орбитата на Нептун са се запазили много ледени тела. Сред тях са Плутон и други планети джуджета от пояса на Кайпер и разсеяния диск."
    ],
    footer: "🌌 Енциклопедия на Кейн © 2026"
};

kainTranslations.mn = {
    title: "📚 Кейний нэвтэрхий толь",
    subtitle: "Нарны аймгийн гарагуудын үүсэл ба хөгжлийн түүх.",
    back: "← Сансрын адал явдал",
    cards: [
        "Нарны аймгийн үүсэл",
        "Чулуурхаг гарагуудын бүрэлдэлт",
        "Аварга гарагуудын үүсэл",
        "Дэлхий хэрхэн үүссэн бэ",
        "Сарны үүсэл",
        "Далайн вангийн цаадах ертөнцүүд"
    ],
    texts: [
        "Ойролцоогоор 4.6 тэрбум жилийн өмнө хий болон тоосны аварга үүл таталцлын хүчээр агшиж эхэлжээ. Төвд нь залуу Нар үүсэж, эргэн тойронд нь гараг үүсэх диск тогтсон байна.",
        "Дискийн дотоод хэсэгт температур илүү өндөр байв. Тэнд хатуу хэсгүүд мөргөлдөн нэгдсээр Буд, Сугар, Дэлхий болон Ангараг гарагийг үүсгэжээ.",
        "Нарнаас цааш илүү хүйтэн байсан тул том цөмүүд их хэмжээний мөс, хий хуримтлуулж чаджээ. Ийнхүү Бархасбадь, Санчир, Тэнгэрийн ван, Далайн ван үүссэн юм.",
        "Дэлхий планетезималуудын мөргөлдөөнөөр томорчээ. Үүссэнийхээ дараа аажмаар хөрч, царцдас, далай болон агаар мандал бий болж, хожим амьдрал үүссэн.",
        "Хамгийн түгээмэл загвараар залуу Дэлхий том сансрын биеттэй мөргөлдсөн байна. Цацагдсан материалаас Дэлхийг тойрон Сар бүрэлджээ.",
        "Далайн вангийн тойргоос цааш олон мөсөн биет хадгалагдан үлдсэн. Тэдгээрийн дунд Плутон болон Койперын бүс, сарнисан дискэд орших бусад одой гараг бий."
    ],
    footer: "🌌 Кейний нэвтэрхий толь © 2026"
};
kainTranslations.es.title = "📚 Enciclopedia de Caine";
kainTranslations.es.cards = ["Nacimiento del Sistema Solar","Formación de los planetas rocosos","Nacimiento de los gigantes","Cómo se formó la Tierra","Nacimiento de la Luna","Mundos más allá de Neptuno"];
kainTranslations.it.title = "📚 Enciclopedia di Caine";
kainTranslations.it.cards = ["Nascita del Sistema Solare","Formazione dei pianeti rocciosi","Nascita dei giganti","Come si è formata la Terra","Nascita della Luna","Mondi oltre Nettuno"];
kainTranslations.ru.footer = "🌌 Энциклопедия Кейна © 2026";
kainTranslations.es.footer = "🌌 Enciclopedia de Caine © 2026";
kainTranslations.it.footer = "🌌 Enciclopedia di Caine © 2026";
function setKainLanguage(lang){kainLanguage=lang;localStorage.setItem("siteLanguage",lang);updateKainPage()}function updateKainPage(){const t=kainTranslations[kainLanguage]||kainTranslations.ru;document.documentElement.lang=kainLanguage;document.title=t.title.replace(/^📚\s*/,"");const pageTitle=document.getElementById("pageTitle");if(pageTitle)pageTitle.textContent=t.title.replace(/^📚\s*/,"");document.getElementById("kainTitle").textContent=t.title;document.getElementById("kainSubtitle").textContent=t.subtitle;document.getElementById("backLink").textContent=t.back;const hs=document.querySelectorAll(".history-card h2"),ps=document.querySelectorAll(".history-card p");hs.forEach((e,i)=>e.textContent=t.cards[i]);ps.forEach((e,i)=>e.textContent=t.texts[i]);const footer=document.getElementById("kainFooter");if(footer)footer.textContent=t.footer||t.title+" © 2026"}document.addEventListener("DOMContentLoaded",updateKainPage);