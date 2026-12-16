
// 🌻 КОСМИЧЕСКАЯ ЛАБОРАТОРИЯ БЕЗУМНОГО ДЭЙВА

const experiments = {
    proxima: {
        title: "⭐ Проксима Центавра",
        description:
            "Проксима Центавра — красный карлик, ближайшая к Солнцу звезда. " +
            "Она находится примерно в 4,24 светового года от нас. " +
            "Вокруг неё обращается как минимум одна известная планета — Проксима b.",
        fact:
            "🔬 Факт: Проксима Центавра значительно холоднее и тусклее Солнца.",
        dave:
            "БРРРРР! Красная звезда! Может, это гигантский помидор?! " +
            "Нужно отправить туда подсолнух и выяснить!"
    },

    exoplanets: {
        title: "🪐 Экзопланеты",
        description:
            "Экзопланеты — это планеты за пределами нашей Солнечной системы. " +
            "Одни раскалены, другие могут быть холодными, а некоторые " +
            "обращаются вокруг нескольких звёзд.",
        fact:
            "🔬 Факт: Учёные часто находят экзопланеты, наблюдая, " +
            "как их прохождение перед звездой немного уменьшает её яркость.",
        dave:
            "МОЗГИ ИЗ ДРУГОЙ ПЛАНЕТЫ?! " +
            "Сначала проверим, можно ли там выращивать горохострел!"
    },

    orion: {
        title: "🌌 Туманность Ориона",
        description:
            "Туманность Ориона — область газа и пыли, в которой формируются " +
            "новые звёзды. Она находится примерно в 1 300–1 400 световых годах " +
            "от Земли.",
        fact:
            "🔬 Факт: Изображения туманности показывают газ, светящийся " +
            "под действием излучения горячих молодых звёзд.",
        dave:
            "ОГРОМНАЯ КОСМИЧЕСКАЯ ТЕПЛИЦА! " +
            "Где моя лейка? И почему тут нет таблички «Не топтать»?!"
    },

    blackhole: {
        title: "🕳️ Чёрные дыры",
        description:
            "Чёрная дыра — область пространства-времени с настолько сильной " +
            "гравитацией, что за её горизонтом событий не может выбраться " +
            "даже свет.",
        fact:
            "🔬 Факт: Чёрные дыры обнаруживают, в частности, по влиянию " +
            "на окружающее вещество и по гравитационным волнам от их слияний.",
        dave:
            "Э-Э-Э! МОЯ КАСТРЮЛЯ ЧУТЬ НЕ УЛЕТЕЛА ТУДА! " +
            "Эксперимент отменяется. Отходим на безопасное расстояние!"
    },

    andromeda: {
        title: "🌠 Галактика Андромеды",
        description:
            "Галактика Андромеды — большая спиральная галактика, соседняя " +
            "с Млечным Путём. Она находится примерно в 2,5 миллиона световых лет " +
            "от Земли.",
        fact:
            "🔬 Факт: Андромеда и Млечный Путь сближаются. Их будущее " +
            "взаимодействие ожидается через миллиарды лет, но точный сценарий " +
            "остаётся неопределённым.",
        dave:
            "ЦЕЛАЯ ГАЛАКТИКА?! Сколько там грядок?! " +
            "Нужна ракета побольше и запас тако!"
    }
};


function showExperiment(objectId) {
    const experiment = experiments[objectId];

    if (!experiment) {
        return;
    }

    const panel = document.getElementById("experiment-panel");
    const title = document.getElementById("experiment-title");
    const description = document.getElementById("experiment-description");
    const note = document.getElementById("dave-note");

    if (!panel || !title || !description || !note) {
        console.error("Не найдены элементы панели эксперимента.");
        return;
    }

    const lang = window.daveLabLanguage || "ru";

    const translate = text => {
        if (typeof window.translateDaveLabText === "function") {
            return window.translateDaveLabText(text, lang);
        }

        return text;
    };

    title.textContent = translate(experiment.title);

    description.textContent =
        translate(experiment.description) +
        "\n\n" +
        translate(experiment.fact);

    description.style.whiteSpace = "pre-line";

    const quoteMarks = {
        ru: ["«", "»"],
        kk: ["«", "»"],
        cs: ["„", "“"],
        en: ["“", "”"],
        de: ["„", "“"],
        fr: ["« ", " »"],
        es: ["«", "»"],
        it: ["«", "»"],
        pl: ["„", "”"],
        nl: ["„", "”"],
        uk: ["«", "»"],
        bg: ["„", "“"],
        mn: ["«", "»"]
    }[lang] || ["«", "»"];

    note.textContent =
        "🧔 " +
        translate("Безумный Дэйв:") +
        ` ${quoteMarks[0]}` +
        translate(experiment.dave) +
        quoteMarks[1];

    panel.hidden = false;

    panel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


function closeExperiment() {
    const panel = document.getElementById("experiment-panel");

    if (panel) {
        panel.hidden = true;
    }
}
/* ========================================
   🌻 ЗАЩИТА ЛАБОРАТОРИИ БЕЗУМНОГО ДЭЙВА
======================================== */

const gardenPlants = {
    peashooter: {
        name: "Горохострел",
        emoji: "🟢",
        cost: 100,
        hp: 3,
        damage: 1,
        reload: 10
    },
    sunflower: {
        name: "Подсолнух",
        emoji: "🌻",
        cost: 50,
        hp: 3
    },
    wallnut: {
        name: "Орехостена",
        emoji: "🥔",
        cost: 75,
        hp: 12
    }
};

let gardenSun = 150;
let selectedGardenPlant = null;
let gardenWave = 1;
let gardenStarted = false;
let gardenTimer = null;
let gardenTick = 0;
let gardenZombies = [];
let gardenProjectiles = [];
let gardenZombieId = 0;


const GARDEN_ROWS = 5;
const GARDEN_COLS = 9;

// ☀️ Переменные собираемых солнц
let fallingGardenSuns = [];
let gardenSunTimer = null;

function createGarden() {
    const board = document.getElementById("garden-board");
    if (!board) return;

    // Остальной код функции оставь без изменений

    clearInterval(gardenTimer);
    gardenTimer = null;
    board.innerHTML = "";

    gardenZombies = [];
    gardenProjectiles = [];
    gardenTick = 0;
    gardenStarted = false;

    for (let row = 0; row < GARDEN_ROWS; row++) {
        for (let col = 0; col < GARDEN_COLS; col++) {
            const cell = document.createElement("button");

            cell.className = "garden-cell";
            cell.type = "button";
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.setAttribute(
                "aria-label",
                `Ряд ${row + 1}, клетка ${col + 1}`
            );

            cell.addEventListener("click", () => plantInCell(cell));
            board.appendChild(cell);
        }
    }

    updateGardenStatus();
}

function updateGardenStatus() {
    const sun = document.getElementById("sun-count");
    const wave = document.getElementById("wave-count");

    if (sun) sun.textContent = gardenSun;
    if (wave) wave.textContent = gardenWave;
}

function gardenMessage(message) {
    const element = document.getElementById("game-message");
    if (element) element.textContent = message;
}

function selectPlant(plantId) {
    if (gardenStarted) {
        gardenMessage("Дождись окончания волны!");
        return;
    }

    if (!gardenPlants[plantId]) return;

    selectedGardenPlant = plantId;

    document.querySelectorAll(".plant-choice").forEach(button => {
        button.classList.remove("selected");
    });

    const buttons = [...document.querySelectorAll(".plant-choice")];
    const ids = ["peashooter", "sunflower", "wallnut"];
    const index = ids.indexOf(plantId);

    if (buttons[index]) buttons[index].classList.add("selected");

    gardenMessage(
        `${gardenPlants[plantId].name}: ${gardenPlants[plantId].cost} ☀️. Выбери клетку.`
    );
}

function plantInCell(cell) {
    if (gardenStarted) {
        gardenMessage("Во время волны новые растения пока сажать нельзя!");
        return;
    }

    if (!selectedGardenPlant) {
        gardenMessage("Сначала выбери растение!");
        return;
    }

    if (cell.dataset.plant) {
        gardenMessage("Эта клетка уже занята!");
        return;
    }

    const plant = gardenPlants[selectedGardenPlant];

    if (gardenSun < plant.cost) {
        gardenMessage("Не хватает солнца!");
        return;
    }

    gardenSun -= plant.cost;
    cell.dataset.plant = selectedGardenPlant;
    cell.dataset.hp = plant.hp;
    cell.dataset.cooldown = "0";
    cell.textContent = plant.emoji;
    cell.title = gardenPlantHealthTitle(selectedGardenPlant, plant.hp, plant.hp);

    updateGardenStatus();
    gardenMessage(`${plant.name} посажен! 🌱`);
}

function startWave() {
    if (gardenStarted) return;

    const board = document.getElementById("garden-board");
    if (!board) return;

    gardenStarted = true;
    startGardenSunProduction();
    gardenTick = 0;
    gardenZombies = [];
    gardenProjectiles = [];

    board.querySelectorAll(".garden-zombie, .garden-pea").forEach(item => {
        item.remove();
    });

    const startButton = document.getElementById("start-wave");
    if (startButton) startButton.disabled = true;

    document.querySelectorAll(".plant-choice").forEach(button => {
        button.disabled = true;
    });

    const zombieCount = Math.min(3 + gardenWave, 10);

    for (let i = 0; i < zombieCount; i++) {
        const row = i % GARDEN_ROWS;
        const zombie = document.createElement("div");


        zombie.className = "garden-zombie";
        zombie.dataset.row = row;

        // Сам зомби
        const zombieFace = document.createElement("span");
        zombieFace.className = "garden-zombie-face";
        zombieFace.textContent = "🧟";
        zombie.appendChild(zombieFace);

        // Полоска здоровья
        const healthBar = document.createElement("div");
        healthBar.className = "garden-health-bar";

        const healthFill = document.createElement("div");
        healthFill.className = "garden-health-fill";

        healthBar.appendChild(healthFill);
        zombie.appendChild(healthBar);


        const isBucketZombie = gardenWave >= 3 && i % 3 === 2;
        const isFastZombie = gardenWave >= 2 && i % 3 === 1 && !isBucketZombie;

        const health = isBucketZombie
            ? 9 + gardenWave
            : isFastZombie
                ? 2 + Math.floor((gardenWave - 1) / 2)
                : 3 + Math.floor((gardenWave - 1) / 2);

        if (isBucketZombie) {
            zombie.classList.add("bucket-zombie");
            zombieFace.textContent = "🪣";
            zombie.title = `Зомби с ведром — здоровье: ${health}`;
        } else if (isFastZombie) {
            zombie.classList.add("fast-zombie");
            zombieFace.textContent = "🏃";
            zombie.title = `Быстрый зомби — здоровье: ${health}`;
        } else {
            zombie.title = `Обычный зомби — здоровье: ${health}`;
        }

        const data = {
            id: ++gardenZombieId,
            element: zombie,
            row,
            x: 94 + Math.floor(i / GARDEN_ROWS) * 5,
            hp: health,
            maxHp: health,
            attackCooldown: 0
        };

        zombie.title = gardenHealthTitle(health);
        zombie.dataset.hp = health;
        zombie.dataset.maxHp = health;
        zombie.style.top = `${row * 20}%`;
        zombie.style.left = `${data.x}%`;

        board.appendChild(zombie);
        gardenZombies.push(data);
    }

    gardenMessage(`Волна ${gardenWave}! Зомби идут справа налево! 🧟`);
    gardenTimer = setInterval(updateGardenBattle, 100);
}

function createPea(row, x) {
    const board = document.getElementById("garden-board");
    if (!board) return;

    const pea = document.createElement("div");
    pea.className = "garden-pea";
    pea.textContent = "🟢";
    pea.style.left = `${x}%`;
    pea.style.top = `${row * 20}%`;

    board.appendChild(pea);

    gardenProjectiles.push({
        element: pea,
        row,
        x,
        damage: 1
    });
}


function damagePlant(cell, amount) {
    let hp = Number(cell.dataset.hp || 0);
    const maxHp = gardenPlants[cell.dataset.plant]?.hp || hp;

    hp -= amount;

    if (hp <= 0) {
        const plantName =
            gardenPlants[cell.dataset.plant]?.name || "Растение";

        cell.textContent = "";
        delete cell.dataset.plant;
        delete cell.dataset.hp;
        delete cell.dataset.cooldown;
        delete cell.dataset.damage;

        cell.classList.remove(
            "wallnut-damaged",
            "wallnut-cracked",
            "plant-bitten"
        );

        cell.title = "";
        gardenMessage(`${plantName} съеден! Защищай газон!`);
        return;
    }

    cell.dataset.hp = hp;

    if (cell.dataset.plant === "wallnut") {
        const damagePercent = 1 - hp / maxHp;

        cell.classList.toggle(
            "wallnut-damaged",
            damagePercent >= 0.25
        );

        cell.classList.toggle(
            "wallnut-cracked",
            damagePercent >= 0.6
        );

        cell.dataset.damage = damagePercent >= 0.6
            ? "heavy"
            : damagePercent >= 0.25
                ? "light"
                : "none";

        cell.title = gardenPlantHealthTitle("wallnut", hp, maxHp);
  
    } else {
        cell.classList.add("plant-bitten");
        cell.title = gardenPlantHealthTitle(cell.dataset.plant, hp, maxHp);
    }
} // ← ДОБАВЬ ЭТУ СКОБКУ

function updateGardenBattle() {
        const board = document.getElementById("garden-board");
        if (!board || !gardenStarted) return;

        gardenTick++;

        const cells = [...board.querySelectorAll(".garden-cell")];

        // 🌻 Подсолнухи производят солнце.
        if (gardenTick % 50 === 0) {
            let produced = 0;

            cells.forEach(cell => {
                if (cell.dataset.plant === "sunflower") produced += 25;
            });

            if (produced > 0) {
                gardenSun += produced;
                updateGardenStatus();
                gardenMessage(`Подсолнухи произвели ${produced} ☀️!`);
            }
        }

        // 🟢 Горохострелы стреляют по зомби в своём ряду.
        cells.forEach(cell => {
            if (cell.dataset.plant !== "peashooter") return;

            let cooldown = Number(cell.dataset.cooldown || 0);

            if (cooldown > 0) {
                cell.dataset.cooldown = cooldown - 1;
                return;
            }

            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.col);
            const plantX = ((col + 0.5) / GARDEN_COLS) * 100;

            const targetExists = gardenZombies.some(zombie =>
                zombie.row === row && zombie.x > plantX
            );

            if (targetExists) {
                createPea(row, plantX);
                cell.dataset.cooldown = gardenPlants.peashooter.reload;
            }
        });

        // 🟢 Горошины летят вправо и наносят настоящий урон.
        for (const pea of [...gardenProjectiles]) {
            pea.x += 3.5;
            pea.element.style.left = `${pea.x}%`;

            const target = gardenZombies.find(zombie =>
                zombie.row === pea.row &&
                zombie.x >= pea.x - 2 &&
                zombie.x <= pea.x + 5
            );

            if (target) {

                target.hp -= pea.damage;

                target.element.title =
                    gardenHealthTitle(Math.max(0, target.hp), target.maxHp);

                const healthFill =
                    target.element.querySelector(".garden-health-fill");

                if (healthFill) {
                    const healthPercent = Math.max(
                        0,
                        (target.hp / target.maxHp) * 100
                    );

                    healthFill.style.width = `${healthPercent}%`;
                }

                pea.element.remove();
                gardenProjectiles = gardenProjectiles.filter(item => item !== pea);

                if (target.hp <= 0) {
                    target.element.remove();
                    gardenZombies = gardenZombies.filter(item => item !== target);
                    gardenSun += 10;
                    updateGardenStatus();
                    gardenMessage("Зомби побеждён! +10 ☀️");
                } else {
                    gardenMessage(`Горошина попала! Осталось здоровья зомби: ${target.hp}`);
                }

                continue;
            }

            if (pea.x > 103) {
                pea.element.remove();
                gardenProjectiles = gardenProjectiles.filter(item => item !== pea);
            }
        }

        // 🧟 Зомби идут влево и грызут растения на своём пути.
        for (const zombie of [...gardenZombies]) {
            if (!gardenZombies.includes(zombie)) continue;

            const rowCells = cells.filter(cell =>
                Number(cell.dataset.row) === zombie.row &&
                cell.dataset.plant
            );

            const blockingPlant = rowCells.find(cell => {
                const col = Number(cell.dataset.col);
                const plantX = ((col + 0.5) / GARDEN_COLS) * 100;
                return plantX >= zombie.x - 2 && plantX <= zombie.x + 2;
            });

            if (blockingPlant) {
                zombie.element.classList.add("garden-zombie-biting");
                zombie.attackCooldown++;

                if (zombie.attackCooldown >= 10) {
                    zombie.attackCooldown = 0;
                    damagePlant(blockingPlant, 1);
                }

                continue;
            }
            zombie.element.classList.remove("garden-zombie-biting");
            zombie.x -= zombie.element.classList.contains("fast-zombie")
                ? 0.75
                : 0.35;
            zombie.element.style.left = `${zombie.x}%`;

            if (zombie.x <= 1) {
                endGardenBattle(false);
                return;
            }
        }

        if (gardenZombies.length === 0) {
            endGardenBattle(true);
        }
    }

   

function endGardenBattle(victory) {
    clearInterval(gardenTimer);
    gardenTimer = null;
    gardenStarted = false;
    stopGardenSunProduction();

    const board = document.getElementById("garden-board");

    if (board) {
        board.querySelectorAll(
            ".garden-zombie, .garden-pea"
        ).forEach(item => item.remove());
    }

    gardenZombies = [];
    gardenProjectiles = [];

    const startButton = document.getElementById("start-wave");

    if (!victory) {
        if (startButton) startButton.disabled = false;

        document.querySelectorAll(".plant-choice").forEach(button => {
            button.disabled = false;
        });

        gardenMessage(
            "Зомби прорвались! 🧟 Нажми «Новая игра», чтобы начать заново."
        );

        updateGardenStatus();
        return;
    }

    if (gardenWave === 20) {
        const victoryScreen = document.getElementById("campaign-victory");

        if (victoryScreen) {
            victoryScreen.hidden = false;
        }

        gardenMessage(
            "🏆 ПОБЕДА! Все 20 волн пройдены! Лаборатория Дэйва спасена! 🌻"
        );

        if (startButton) startButton.disabled = true;

        document.querySelectorAll(".plant-choice").forEach(button => {
            button.disabled = true;
        });

        const message = document.getElementById("game-message");

        if (message) {
            message.classList.add("campaign-victory");
        }

        updateGardenStatus();
        return;
    }

    if (startButton) startButton.disabled = false;

    document.querySelectorAll(".plant-choice").forEach(button => {
        button.disabled = false;
    });

    gardenSun += 50;
    gardenWave++;

    gardenMessage(
        `Победа! 🌻 +50 солнц. Подготовься к волне ${gardenWave}!`
    );

    updateGardenStatus();
}

function resetGame() {
    clearInterval(gardenTimer);
    gardenTimer = null;

    gardenSun = 150;
    gardenWave = 1;
    selectedGardenPlant = null;
    gardenStarted = false;

    stopGardenSunProduction();

    gardenZombies = [];
    gardenProjectiles = [];
    gardenTick = 0;

    const victoryScreen = document.getElementById("campaign-victory");

    if (victoryScreen) {
        victoryScreen.hidden = true;
    }

    const message = document.getElementById("game-message");

    if (message) {
        message.classList.remove("campaign-victory");
    }

    document.querySelectorAll(".plant-choice").forEach(button => {
        button.disabled = false;
        button.classList.remove("selected");
    });

    const startButton = document.getElementById("start-wave");

    if (startButton) {
        startButton.disabled = false;
    }

    gardenMessage(
        "Новая игра! Выбери растения и подготовь газон. 🌱"
    );

    updateGardenStatus();
    createGarden();
}


   /* ☀️ СОБИРАЕМЫЕ СОЛНЦА */



    function spawnGardenSun() {
        if (!gardenStarted) return;

        const board = document.getElementById("garden-board");
        if (!board) return;

        const sun = document.createElement("button");
        sun.type = "button";
        sun.className = "garden-sun";
        sun.textContent = "☀️";
        sun.title = daveT("collect25Sun") || "Собрать 25 солнц";
        sun.setAttribute("aria-label", sun.title);

        const col = Math.floor(Math.random() * 9);
        const row = Math.floor(Math.random() * 5);

        sun.style.left = `${col * (100 / 9) + 2}%`;
        sun.style.top = `${row * 20 + 3}%`;

        sun.addEventListener("click", () => {
            gardenSun += 25;
            updateGardenStatus();
            sun.remove();
            fallingGardenSuns = fallingGardenSuns.filter(item => item !== sun);
            gardenMessage("Солнце собрано! +25 ☀️");
        });

        board.appendChild(sun);
        fallingGardenSuns.push(sun);
    }

    function startGardenSunProduction() {
        clearInterval(gardenSunTimer);
        gardenSunTimer = setInterval(spawnGardenSun, 5000);
    }

    function stopGardenSunProduction() {
        clearInterval(gardenSunTimer);
        gardenSunTimer = null;

        fallingGardenSuns.forEach(sun => sun.remove());
        fallingGardenSuns = [];
    }
    // 🌱 Создаём газон после объявления всех переменных
createGarden();
const daveLabRuntimeTranslations = {
    kk: {
        rowPrefix: "Қатар",
        cellPrefix: "ұяшық",
        waitWave: "Толқынның аяқталуын күт!",
        plantDuringWave: "Толқын кезінде жаңа өсімдіктерді отырғызуға болмайды!",
        choosePlantFirst: "Алдымен өсімдікті таңда!",
        cellOccupied: "Бұл ұяшық бос емес!",
        notEnoughSun: "Күн жеткіліксіз!",
        wavePrefix: "Толқын",
        waveDirection: "Зомбилер оңнан солға қарай келе жатыр! 🧟",
        waveStarted: n => `${n}-толқын! Зомбилер оңнан солға қарай келе жатыр! 🧟`,
        plantName: key => ({ peashooter: "Асбұршақ атқыш", sunflower: "Күнбағыс", wallnut: "Жаңғақ-қабырға" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Асбұршақ атқыш", sunflower: "Күнбағыс", wallnut: "Жаңғақ-қабырға" })[key]}: ${cost} ☀️. Ұяшықты таңда.`,
        plantPlaced: key => `${({ peashooter: "Асбұршақ атқыш", sunflower: "Күнбағыс", wallnut: "Жаңғақ-қабырға" })[key]} отырғызылды! 🌱`,
        plantEaten: key => `${({ peashooter: "Асбұршақ атқыш", sunflower: "Күнбағыс", wallnut: "Жаңғақ-қабырға" })[key]} желінді! Көгалды қорға!`,
        healthValue: (hp, maxHp) => `Денсаулық: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Асбұршақ атқыш", sunflower: "Күнбағыс", wallnut: "Жаңғақ-қабырға" })[key]} — денсаулығы: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Күнбағыстар ${n} ☀️ өндірді!`,
        zombieDefeated: "Зомби жеңілді! +10 ☀️",
        peaHit: hp => `Асбұршақ тиді! Зомбидің қалған денсаулығы: ${hp}`,
        sunCollected: "Күн жиналды! +25 ☀️",
        collect25Sun: "25 күн жинау",
        nextWaveMsg: w => `Жеңіс! 🌻 +50 күн. ${w}-толқынға дайындал!`
    },
    cs: {
        rowPrefix: "Řada",
        cellPrefix: "políčko",
        waitWave: "Počkej, až vlna skončí!",
        plantDuringWave: "Během vlny zatím nelze sázet nové rostliny!",
        choosePlantFirst: "Nejprve vyber rostlinu!",
        cellOccupied: "Toto políčko je už obsazené!",
        notEnoughSun: "Nemáš dost slunce!",
        wavePrefix: "Vlna",
        waveDirection: "Zombíci jdou zprava doleva! 🧟",
        waveStarted: n => `Vlna ${n}! Zombíci jdou zprava doleva! 🧟`,
        plantName: key => ({ peashooter: "Hráškomet", sunflower: "Slunečnice", wallnut: "Ořechová zeď" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Hráškomet", sunflower: "Slunečnice", wallnut: "Ořechová zeď" })[key]}: ${cost} ☀️. Vyber políčko.`,
        plantPlaced: key => ({ peashooter: "Hráškomet zasazen! 🌱", sunflower: "Slunečnice zasazena! 🌱", wallnut: "Ořechová zeď postavena! 🌱" })[key],
        plantEaten: key => ({ peashooter: "Hráškomet sežrán! Braň trávník!", sunflower: "Slunečnice sežrána! Braň trávník!", wallnut: "Ořechová zeď rozžvýkána! Braň trávník!" })[key],
        healthValue: (hp, maxHp) => `Zdraví: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Hráškomet", sunflower: "Slunečnice", wallnut: "Ořechová zeď" })[key]} — zdraví: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Slunečnice vyprodukovaly ${n} ☀️!`,
        zombieDefeated: "Zombie poražen! +10 ☀️",
        peaHit: hp => `Hrášek zasáhl! Zbývající zdraví zombie: ${hp}`,
        sunCollected: "Slunce sesbíráno! +25 ☀️",
        collect25Sun: "Sesbírat 25 sluncí",
        nextWaveMsg: w => `Vítězství! 🌻 +50 sluncí. Připrav se na vlnu ${w}!`
    },
    en: {
        rowPrefix: "Row",
        cellPrefix: "tile",
        waitWave: "Wait until the wave ends!",
        plantDuringWave: "You cannot plant new plants during a wave!",
        choosePlantFirst: "Choose a plant first!",
        cellOccupied: "This tile is already occupied!",
        notEnoughSun: "Not enough sun!",
        wavePrefix: "Wave",
        waveDirection: "Zombies are coming from right to left! 🧟",
        waveStarted: n => `Wave ${n}! Zombies are coming from right to left! 🧟`,
        plantName: key => ({ peashooter: "Peashooter", sunflower: "Sunflower", wallnut: "Wall-nut" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Peashooter", sunflower: "Sunflower", wallnut: "Wall-nut" })[key]}: ${cost} ☀️. Choose a tile.`,
        plantPlaced: key => `${({ peashooter: "Peashooter", sunflower: "Sunflower", wallnut: "Wall-nut" })[key]} planted! 🌱`,
        plantEaten: key => `${({ peashooter: "Peashooter", sunflower: "Sunflower", wallnut: "Wall-nut" })[key]} was eaten! Defend the lawn!`,
        healthValue: (hp, maxHp) => `Health: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Peashooter", sunflower: "Sunflower", wallnut: "Wall-nut" })[key]} — health: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Sunflowers produced ${n} ☀️!`,
        zombieDefeated: "Zombie defeated! +10 ☀️",
        peaHit: hp => `Pea hit! Zombie health remaining: ${hp}`,
        sunCollected: "Sun collected! +25 ☀️",
        collect25Sun: "Collect 25 sun",
        nextWaveMsg: w => `Victory! 🌻 +50 sun. Prepare for wave ${w}!`
    },
    de: {
        rowPrefix: "Reihe",
        cellPrefix: "Feld",
        waitWave: "Warte, bis die Welle vorbei ist!",
        plantDuringWave: "Während einer Welle kannst du keine neuen Pflanzen setzen!",
        choosePlantFirst: "Wähle zuerst eine Pflanze!",
        cellOccupied: "Dieses Feld ist bereits belegt!",
        notEnoughSun: "Nicht genug Sonne!",
        wavePrefix: "Welle",
        waveDirection: "Die Zombies kommen von rechts nach links! 🧟",
        waveStarted: n => `Welle ${n}! Die Zombies kommen von rechts nach links! 🧟`,
        plantName: key => ({ peashooter: "Erbsenkanone", sunflower: "Sonnenblume", wallnut: "Wallnuss" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Erbsenkanone", sunflower: "Sonnenblume", wallnut: "Wallnuss" })[key]}: ${cost} ☀️. Wähle ein Feld.`,
        plantPlaced: key => `${({ peashooter: "Erbsenkanone", sunflower: "Sonnenblume", wallnut: "Wallnuss" })[key]} gepflanzt! 🌱`,
        plantEaten: key => `${({ peashooter: "Erbsenkanone", sunflower: "Sonnenblume", wallnut: "Wallnuss" })[key]} wurde gefressen! Verteidige den Rasen!`,
        healthValue: (hp, maxHp) => `Gesundheit: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Erbsenkanone", sunflower: "Sonnenblume", wallnut: "Wallnuss" })[key]} — Gesundheit: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Sonnenblumen haben ${n} ☀️ produziert!`,
        zombieDefeated: "Zombie besiegt! +10 ☀️",
        peaHit: hp => `Erbse getroffen! Verbleibende Zombie-Gesundheit: ${hp}`,
        sunCollected: "Sonne gesammelt! +25 ☀️",
        collect25Sun: "25 Sonnen sammeln",
        nextWaveMsg: w => `Sieg! 🌻 +50 Sonne. Bereite dich auf Welle ${w} vor!`
    },
    fr: {
        rowPrefix: "Rangée",
        cellPrefix: "case",
        waitWave: "Attends la fin de la vague !",
        plantDuringWave: "Tu ne peux pas planter de nouvelles plantes pendant une vague !",
        choosePlantFirst: "Choisis d’abord une plante !",
        cellOccupied: "Cette case est déjà occupée !",
        notEnoughSun: "Pas assez de soleil !",
        wavePrefix: "Vague",
        waveDirection: "Les zombies arrivent de droite à gauche ! 🧟",
        waveStarted: n => `Vague ${n} ! Les zombies arrivent de droite à gauche ! 🧟`,
        plantName: key => ({ peashooter: "Lance-pois", sunflower: "Tournesol", wallnut: "Noix" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Lance-pois", sunflower: "Tournesol", wallnut: "Noix" })[key]} : ${cost} ☀️. Choisis une case.`,
        plantPlaced: key => ({ peashooter: "Lance-pois planté ! 🌱", sunflower: "Tournesol planté ! 🌱", wallnut: "Noix plantée ! 🌱" })[key],
        plantEaten: key => ({ peashooter: "Le lance-pois a été mangé ! Défends la pelouse !", sunflower: "Le tournesol a été mangé ! Défends la pelouse !", wallnut: "La noix a été mangée ! Défends la pelouse !" })[key],
        healthValue: (hp, maxHp) => `Santé : ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Lance-pois", sunflower: "Tournesol", wallnut: "Noix" })[key]} — santé : ${hp}/${maxHp}`,
        sunflowersProduced: n => `Les tournesols ont produit ${n} ☀️ !`,
        zombieDefeated: "Zombie vaincu ! +10 ☀️",
        peaHit: hp => `Le petit pois a touché sa cible ! Santé restante du zombie : ${hp}`,
        sunCollected: "Soleil récolté ! +25 ☀️",
        collect25Sun: "Récolter 25 soleils",
        nextWaveMsg: w => `Victoire ! 🌻 +50 soleils. Prépare-toi pour la vague ${w} !`
    },
    es: {
        rowPrefix: "Fila",
        cellPrefix: "casilla",
        waitWave: "¡Espera a que termine la oleada!",
        plantDuringWave: "¡No puedes plantar nuevas plantas durante una oleada!",
        choosePlantFirst: "¡Elige primero una planta!",
        cellOccupied: "¡Esta casilla ya está ocupada!",
        notEnoughSun: "¡No hay suficiente sol!",
        wavePrefix: "Oleada",
        waveDirection: "¡Los zombis vienen de derecha a izquierda! 🧟",
        waveStarted: n => `¡Oleada ${n}! ¡Los zombis vienen de derecha a izquierda! 🧟`,
        plantName: key => ({ peashooter: "Lanzaguisantes", sunflower: "Girasol", wallnut: "Nuez" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Lanzaguisantes", sunflower: "Girasol", wallnut: "Nuez" })[key]}: ${cost} ☀️. Elige una casilla.`,
        plantPlaced: key => ({ peashooter: "¡Lanzaguisantes plantado! 🌱", sunflower: "¡Girasol plantado! 🌱", wallnut: "¡Nuez plantada! 🌱" })[key],
        plantEaten: key => ({ peashooter: "¡Se han comido el lanzaguisantes! ¡Defiende el césped!", sunflower: "¡Se han comido el girasol! ¡Defiende el césped!", wallnut: "¡Se han comido la nuez! ¡Defiende el césped!" })[key],
        healthValue: (hp, maxHp) => `Salud: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Lanzaguisantes", sunflower: "Girasol", wallnut: "Nuez" })[key]} — salud: ${hp}/${maxHp}`,
        sunflowersProduced: n => `¡Los girasoles han producido ${n} ☀️!`,
        zombieDefeated: "¡Zombi derrotado! +10 ☀️",
        peaHit: hp => `¡El guisante ha acertado! Salud restante del zombi: ${hp}`,
        sunCollected: "¡Sol recogido! +25 ☀️",
        collect25Sun: "Recoger 25 soles",
        nextWaveMsg: w => `¡Victoria! 🌻 +50 soles. ¡Prepárate para la oleada ${w}!`
    },
    it: {
        rowPrefix: "Riga",
        cellPrefix: "casella",
        waitWave: "Aspetta che finisca l’ondata!",
        plantDuringWave: "Durante un’ondata non puoi piantare nuove piante!",
        choosePlantFirst: "Scegli prima una pianta!",
        cellOccupied: "Questa casella è già occupata!",
        notEnoughSun: "Sole insufficiente!",
        wavePrefix: "Ondata",
        waveDirection: "Gli zombi arrivano da destra a sinistra! 🧟",
        waveStarted: n => `Ondata ${n}! Gli zombi arrivano da destra a sinistra! 🧟`,
        plantName: key => ({ peashooter: "Sparasemi", sunflower: "Girasole", wallnut: "Noce" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Sparasemi", sunflower: "Girasole", wallnut: "Noce" })[key]}: ${cost} ☀️. Scegli una casella.`,
        plantPlaced: key => ({ peashooter: "Sparasemi piantato! 🌱", sunflower: "Girasole piantato! 🌱", wallnut: "Noce piantata! 🌱" })[key],
        plantEaten: key => ({ peashooter: "Lo sparasemi è stato mangiato! Difendi il prato!", sunflower: "Il girasole è stato mangiato! Difendi il prato!", wallnut: "La noce è stata mangiata! Difendi il prato!" })[key],
        healthValue: (hp, maxHp) => `Salute: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Sparasemi", sunflower: "Girasole", wallnut: "Noce" })[key]} — salute: ${hp}/${maxHp}`,
        sunflowersProduced: n => `I girasoli hanno prodotto ${n} ☀️!`,
        zombieDefeated: "Zombie sconfitto! +10 ☀️",
        peaHit: hp => `Il pisello ha colpito! Salute rimanente dello zombie: ${hp}`,
        sunCollected: "Sole raccolto! +25 ☀️",
        collect25Sun: "Raccogli 25 soli",
        nextWaveMsg: w => `Vittoria! 🌻 +50 soli. Preparati per l’ondata ${w}!`
    },
    pl: {
        rowPrefix: "Rząd",
        cellPrefix: "pole",
        waitWave: "Poczekaj, aż fala się skończy!",
        plantDuringWave: "Podczas fali nie można sadzić nowych roślin!",
        choosePlantFirst: "Najpierw wybierz roślinę!",
        cellOccupied: "To pole jest już zajęte!",
        notEnoughSun: "Za mało słońca!",
        wavePrefix: "Fala",
        waveDirection: "Zombie idą z prawej na lewo! 🧟",
        waveStarted: n => `Fala ${n}! Zombie idą z prawej na lewo! 🧟`,
        plantName: key => ({ peashooter: "Plujka", sunflower: "Słonecznik", wallnut: "Orzech" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Plujka", sunflower: "Słonecznik", wallnut: "Orzech" })[key]}: ${cost} ☀️. Wybierz pole.`,
        plantPlaced: key => ({ peashooter: "Plujka została posadzona! 🌱", sunflower: "Słonecznik został posadzony! 🌱", wallnut: "Orzech został posadzony! 🌱" })[key],
        plantEaten: key => ({ peashooter: "Plujka została zjedzona! Broń trawnika!", sunflower: "Słonecznik został zjedzony! Broń trawnika!", wallnut: "Orzech został zjedzony! Broń trawnika!" })[key],
        healthValue: (hp, maxHp) => `Zdrowie: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Plujka", sunflower: "Słonecznik", wallnut: "Orzech" })[key]} — zdrowie: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Słoneczniki wyprodukowały ${n} ☀️!`,
        zombieDefeated: "Zombie pokonany! +10 ☀️",
        peaHit: hp => `Groch trafił! Pozostałe zdrowie zombie: ${hp}`,
        sunCollected: "Słońce zebrane! +25 ☀️",
        collect25Sun: "Zbierz 25 słońc",
        nextWaveMsg: w => `Zwycięstwo! 🌻 +50 słońc. Przygotuj się na falę ${w}!`
    },
    nl: {
        rowPrefix: "Rij",
        cellPrefix: "vakje",
        waitWave: "Wacht tot de golf voorbij is!",
        plantDuringWave: "Tijdens een golf kun je geen nieuwe planten plaatsen!",
        choosePlantFirst: "Kies eerst een plant!",
        cellOccupied: "Dit vakje is al bezet!",
        notEnoughSun: "Niet genoeg zon!",
        wavePrefix: "Golf",
        waveDirection: "De zombies komen van rechts naar links! 🧟",
        waveStarted: n => `Golf ${n}! De zombies komen van rechts naar links! 🧟`,
        plantName: key => ({ peashooter: "Erwtenknaller", sunflower: "Zonnebloem", wallnut: "Walnoot" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Erwtenknaller", sunflower: "Zonnebloem", wallnut: "Walnoot" })[key]}: ${cost} ☀️. Kies een vakje.`,
        plantPlaced: key => `${({ peashooter: "Erwtenknaller", sunflower: "Zonnebloem", wallnut: "Walnoot" })[key]} geplant! 🌱`,
        plantEaten: key => `${({ peashooter: "Erwtenknaller", sunflower: "Zonnebloem", wallnut: "Walnoot" })[key]} is opgegeten! Verdedig het gazon!`,
        healthValue: (hp, maxHp) => `Gezondheid: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Erwtenknaller", sunflower: "Zonnebloem", wallnut: "Walnoot" })[key]} — gezondheid: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Zonnebloemen hebben ${n} ☀️ geproduceerd!`,
        zombieDefeated: "Zombie verslagen! +10 ☀️",
        peaHit: hp => `Erwt geraakt! Resterende gezondheid van de zombie: ${hp}`,
        sunCollected: "Zon verzameld! +25 ☀️",
        collect25Sun: "Verzamel 25 zon",
        nextWaveMsg: w => `Gewonnen! 🌻 +50 zon. Bereid je voor op golf ${w}!`
    },
    uk: {
        rowPrefix: "Ряд",
        cellPrefix: "клітинка",
        waitWave: "Дочекайся завершення хвилі!",
        plantDuringWave: "Під час хвилі нові рослини поки садити не можна!",
        choosePlantFirst: "Спочатку обери рослину!",
        cellOccupied: "Ця клітинка вже зайнята!",
        notEnoughSun: "Не вистачає сонця!",
        wavePrefix: "Хвиля",
        waveDirection: "Зомбі йдуть справа наліво! 🧟",
        waveStarted: n => `Хвиля ${n}! Зомбі йдуть справа наліво! 🧟`,
        plantName: key => ({ peashooter: "Горохостріл", sunflower: "Соняшник", wallnut: "Горіхостіна" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Горохостріл", sunflower: "Соняшник", wallnut: "Горіхостіна" })[key]}: ${cost} ☀️. Обери клітинку.`,
        plantPlaced: key => `${({ peashooter: "Горохостріл", sunflower: "Соняшник", wallnut: "Горіхостіна" })[key]} посаджений! 🌱`,
        plantEaten: key => `${({ peashooter: "Горохостріл", sunflower: "Соняшник", wallnut: "Горіхостіна" })[key]} з’їдено! Захищай газон!`,
        healthValue: (hp, maxHp) => `Здоров’я: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Горохостріл", sunflower: "Соняшник", wallnut: "Горіхостіна" })[key]} — здоров’я: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Соняшники виробили ${n} ☀️!`,
        zombieDefeated: "Зомбі переможений! +10 ☀️",
        peaHit: hp => `Горошина влучила! Залишилося здоров’я зомбі: ${hp}`,
        sunCollected: "Сонце зібрано! +25 ☀️",
        collect25Sun: "Зібрати 25 сонць",
        nextWaveMsg: w => `Перемога! 🌻 +50 сонць. Підготуйся до хвилі ${w}!`
    },
    bg: {
        rowPrefix: "Ред",
        cellPrefix: "клетка",
        waitWave: "Изчакай края на вълната!",
        plantDuringWave: "По време на вълна засега не може да се садят нови растения!",
        choosePlantFirst: "Първо избери растение!",
        cellOccupied: "Тази клетка вече е заета!",
        notEnoughSun: "Не достига слънце!",
        wavePrefix: "Вълна",
        waveDirection: "Зомбитата идват отдясно наляво! 🧟",
        waveStarted: n => `Вълна ${n}! Зомбитата идват отдясно наляво! 🧟`,
        plantName: key => ({ peashooter: "Грахомет", sunflower: "Слънчоглед", wallnut: "Орехова стена" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Грахомет", sunflower: "Слънчоглед", wallnut: "Орехова стена" })[key]}: ${cost} ☀️. Избери клетка.`,
        plantPlaced: key => `${({ peashooter: "Грахомет", sunflower: "Слънчоглед", wallnut: "Орехова стена" })[key]} е засаден! 🌱`,
        plantEaten: key => `${({ peashooter: "Грахомет", sunflower: "Слънчоглед", wallnut: "Орехова стена" })[key]} е изяден! Пази моравата!`,
        healthValue: (hp, maxHp) => `Здраве: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Грахомет", sunflower: "Слънчоглед", wallnut: "Орехова стена" })[key]} — здраве: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Слънчогледите произведоха ${n} ☀️!`,
        zombieDefeated: "Зомбито е победено! +10 ☀️",
        peaHit: hp => `Грахчето улучи! Оставащо здраве на зомбито: ${hp}`,
        sunCollected: "Слънцето е събрано! +25 ☀️",
        collect25Sun: "Събери 25 слънца",
        nextWaveMsg: w => `Победа! 🌻 +50 слънца. Подготви се за вълна ${w}!`
    },
    mn: {
        rowPrefix: "Эгнээ",
        cellPrefix: "нүд",
        waitWave: "Давалгаа дуусахыг хүлээ!",
        plantDuringWave: "Давалгааны үед шинэ ургамал тарих боломжгүй!",
        choosePlantFirst: "Эхлээд ургамал сонго!",
        cellOccupied: "Энэ нүд аль хэдийн эзлэгдсэн байна!",
        notEnoughSun: "Нарны эрчим хүч хүрэлцэхгүй байна!",
        wavePrefix: "Давалгаа",
        waveDirection: "Зомбинууд баруун талаас зүүн тийш явж байна! 🧟",
        waveStarted: n => `${n}-р давалгаа! Зомбинууд баруун талаас зүүн тийш явж байна! 🧟`,
        plantName: key => ({ peashooter: "Вандуй буулагч", sunflower: "Наранцэцэг", wallnut: "Самар хана" })[key],
        plantSelected: (key, cost) => `${({ peashooter: "Вандуй буулагч", sunflower: "Наранцэцэг", wallnut: "Самар хана" })[key]}: ${cost} ☀️. Нүд сонго.`,
        plantPlaced: key => `${({ peashooter: "Вандуй буулагч", sunflower: "Наранцэцэг", wallnut: "Самар хана" })[key]} таригдлаа! 🌱`,
        plantEaten: key => `${({ peashooter: "Вандуй буулагч", sunflower: "Наранцэцэг", wallnut: "Самар хана" })[key]} идэгдлээ! Зүлгээ хамгаалаарай!`,
        healthValue: (hp, maxHp) => `Эрүүл мэнд: ${hp}/${maxHp}`,
        plantHealth: (key, hp, maxHp) => `${({ peashooter: "Вандуй буулагч", sunflower: "Наранцэцэг", wallnut: "Самар хана" })[key]} — эрүүл мэнд: ${hp}/${maxHp}`,
        sunflowersProduced: n => `Наранцэцгүүд ${n} ☀️ гаргалаа!`,
        zombieDefeated: "Зомби ялагдлаа! +10 ☀️",
        peaHit: hp => `Вандуй онолоо! Зомбигийн үлдсэн эрүүл мэнд: ${hp}`,
        sunCollected: "Нар цуглуулсан! +25 ☀️",
        collect25Sun: "25 нар цуглуулах",
        nextWaveMsg: w => `Ялалт! 🌻 +50 нар. ${w}-р давалгаанд бэлдээрэй!`
    }
};

function getDaveRuntimeLang() {
    const lang = (
        localStorage.getItem("siteLanguage") ||
        window.daveLabLanguage ||
        window.currentLanguage ||
        "ru"
    ).toLowerCase().split("-")[0];
    return daveLabRuntimeTranslations[lang] ? lang : "ru";
}

function daveT(key, ...args) {
    const lang = getDaveRuntimeLang();
    const dict = daveLabRuntimeTranslations[lang];
    if (!dict || !(key in dict)) return null;
    return typeof dict[key] === "function" ? dict[key](...args) : dict[key];
}

function gardenHealthTitle(hp, maxHp) {
    const lang = getDaveRuntimeLang();
    if (lang === "ru") {
        return maxHp === undefined
            ? `Здоровье: ${hp}`
            : `Здоровье: ${hp}/${maxHp}`;
    }

    const translate = window.translateDaveLabText;
    if (maxHp === undefined) {
        return `${typeof translate === "function" ? translate("Здоровье", lang) : "Health"}: ${hp}`;
    }

    return daveT("healthValue", hp, maxHp)
        || `${typeof translate === "function" ? translate("Здоровье", lang) : "Health"}: ${hp}/${maxHp}`;
}

function gardenPlantHealthTitle(plantId, hp, maxHp) {
    const lang = getDaveRuntimeLang();
    const plant = gardenPlants[plantId];
    if (lang === "ru") {
        return `${plant.name} — здоровье: ${hp}/${maxHp}`;
    }

    const translate = window.translateDaveLabText;
    const translatedName = typeof translate === "function"
        ? translate(plant.name, lang)
        : plant.name;
    const translatedHealth = typeof translate === "function"
        ? translate("Здоровье", lang).toLowerCase()
        : "health";
    return daveT("plantHealth", plantId, hp, maxHp)
        || `${translatedName} — ${translatedHealth}: ${hp}/${maxHp}`;
}

// Переводим динамические сообщения gardenMessage при их вызове
const _origGardenMessage = gardenMessage;
gardenMessage = function (message) {
    let out = String(message ?? "");
    const lang = getDaveRuntimeLang();
    if (lang !== "ru") {
        if (out === "Дождись окончания волны!") out = daveT("waitWave") || out;
        else if (out === "Во время волны новые растения пока сажать нельзя!") out = daveT("plantDuringWave") || out;
        else if (out === "Сначала выбери растение!") out = daveT("choosePlantFirst") || out;
        else if (out === "Эта клетка уже занята!") out = daveT("cellOccupied") || out;
        else if (out === "Не хватает солнца!") out = daveT("notEnoughSun") || out;
        else if (out === "Зомби побеждён! +10 ☀️") out = daveT("zombieDefeated") || out;
        else if (out === "Солнце собрано! +25 ☀️") out = daveT("sunCollected") || out;
        else {
            const plantIds = {
                Горохострел: "peashooter",
                Подсолнух: "sunflower",
                Орехостена: "wallnut"
            };
            const mSelected = out.match(/^(Горохострел|Подсолнух|Орехостена): (\d+) ☀️\. Выбери клетку\.$/);
            if (mSelected) out = daveT("plantSelected", plantIds[mSelected[1]], mSelected[2]) || out;
            const mPlanted = out.match(/^(Горохострел|Подсолнух|Орехостена) посажен! 🌱$/);
            if (mPlanted) out = daveT("plantPlaced", plantIds[mPlanted[1]]) || out;
            const mEaten = out.match(/^(Горохострел|Подсолнух|Орехостена) съеден! Защищай газон!$/);
            if (mEaten) out = daveT("plantEaten", plantIds[mEaten[1]]) || out;
            const mWave = out.match(/^Волна (\d+)! Зомби идут справа налево! 🧟$/);
            if (mWave) {
                out = daveT("waveStarted", mWave[1])
                    || `${daveT("wavePrefix")} ${mWave[1]}! ${daveT("waveDirection")}`;
            }
            const mSun = out.match(/^Подсолнухи произвели (\d+) ☀️!$/);
            if (mSun) out = daveT("sunflowersProduced", mSun[1]);
            const mHit = out.match(/^Горошина попала! Осталось здоровья зомби: (\d+)$/);
            if (mHit) out = daveT("peaHit", mHit[1]);
            const mWin = out.match(/^Победа! 🌻 \+50 солнц\. Подготовься к волне (\d+)!$/);
            if (mWin) out = daveT("nextWaveMsg", mWin[1]);
        }
    }
    _origGardenMessage(out);
};
const daveLabExtraNewLangs = {
    "Космическая лаборатория Безумного Дэйва": {
        uk: "Космічна лабораторія Шаленого Дейва",
        bg: "Космическата лаборатория на Лудия Дейв",
        mn: "Галзуу Дэйвийн сансрын лаборатори"
    },
    "НЕСАНКЦИОНИРОВАННЫЙ ЭКСПЕРИМЕНТ № 42": {
        uk: "НЕСАНКЦІОНОВАНИЙ ЕКСПЕРИМЕНТ № 42",
        bg: "НЕРАЗРЕШЕН ЕКСПЕРИМЕНТ № 42",
        mn: "ЗӨВШӨӨРӨЛГҮЙ ТУРШИЛТ № 42"
    },
    "Наука! Космос! Растения! И, возможно, немного мозгов!": {
        uk: "Наука! Космос! Рослини! І, можливо, трохи мізків!",
        bg: "Наука! Космос! Растения! И може би малко мозъци!",
        mn: "Шинжлэх ухаан! Сансар! Ургамал! Бас магадгүй бага зэрэг тархи!"
    },
    "БРРРРРРРР! Добро пожаловать в мою лабораторию! Я собираюсь исследовать ВСЮ ВСЕЛЕННУЮ! Где моя кастрюля?!": {
        uk: "БРРРРРРРР! Ласкаво просимо до моєї лабораторії! Я збираюся дослідити ВЕСЬ ВСЕСВІТ! Де моя каструля?!",
        bg: "БРРРРРРРР! Добре дошъл в лабораторията ми! Ще изследвам ЦЯЛАТА ВСЕЛЕНА! Къде ми е тенджерата?!",
        mn: "БРРРРРРРР! Миний лабораторид тавтай морил! Би БҮХ ОРЧЛОНГ судлах гэж байна! Миний тогоо хаана байна?!"
    },
    "🌱 Защити лабораторию Дэйва!": {
        uk: "🌱 Захисти лабораторію Дейва!",
        bg: "🌱 Защити лабораторията на Дейв!",
        mn: "🌱 Дэйвийн лабораторийг хамгаал!"
    },
    "Выбирай растения и готовься к нашествию зомби!": {
        uk: "Обирай рослини та готуйся до навали зомбі!",
        bg: "Избирай растения и се готви за нашествието на зомбита!",
        mn: "Ургамлаа сонгоод зомбигийн довтолгоонд бэлдээрэй!"
    },
    "☀️ Солнце:": {
        uk: "☀️ Сонце:",
        bg: "☀️ Слънце:",
        mn: "☀️ Нар:"
    },
    "🧟 Волна:": {
        uk: "🧟 Хвиля:",
        bg: "🧟 Вълна:",
        mn: "🧟 Давалгаа:"
    },
    "🟢 Горохострел": {
        uk: "🟢 Горохостріл",
        bg: "🟢 Грахомет",
        mn: "🟢 Вандуй буулагч"
    },
    "🌻 Подсолнух": {
        uk: "🌻 Соняшник",
        bg: "🌻 Слънчоглед",
        mn: "🌻 Наранцэцэг"
    },
    "🥔 Орехостена": {
        uk: "🥔 Горіхостіна",
        bg: "🥔 Орехова стена",
        mn: "🥔 Самар хана"
    },
    "Выбери растение, затем нажми на клетку газона!": {
        uk: "Обери рослину, а потім натисни на клітинку газону!",
        bg: "Избери растение и след това натисни клетка от моравата!",
        mn: "Ургамал сонгоод дараа нь зүлэгний нүдэн дээр дар!"
    },
    "Игровой газон": {
        uk: "Ігровий газон",
        bg: "Игрална морава",
        mn: "Тоглоомын зүлэг"
    },
    "🧟 Начать волну": {
        uk: "🧟 Почати хвилю",
        bg: "🧟 Започни вълна",
        mn: "🧟 Давалгаа эхлүүлэх"
    },
    "🔄 Новая игра": {
        uk: "🔄 Нова гра",
        bg: "🔄 Нова игра",
        mn: "🔄 Шинэ тоглоом"
    },
    "🔬 Космический каталог": {
        uk: "🔬 Космічний каталог",
        bg: "🔬 Космически каталог",
        mn: "🔬 Сансрын каталог"
    },
    "Пять загадок Вселенной. Пять великих исследований. И ни одного гарантийного талона на оборудование!": {
        uk: "П'ять загадок Всесвіту. П'ять великих досліджень. І жодного гарантійного талона на обладнання!",
        bg: "Пет загадки на Вселената. Пет големи изследвания. И нито една гаранционна карта за оборудването!",
        mn: "Орчлон ертөнцийн таван нууц. Таван том судалгаа. Мөн тоног төхөөрөмжийн нэг ч баталгаат хуудас байхгүй!"
    },
    "Изучить объект": {
        uk: "Дослідити об'єкт",
        bg: "Изследвай обекта",
        mn: "Биетийг судлах"
    },
    "Проксима Центавра": {
        uk: "Проксима Центавра",
        bg: "Проксима Кентавър",
        mn: "Проксима Центавр"
    },
    "Красный карлик": {
        uk: "Червоний карлик",
        bg: "Червено джудже",
        mn: "Улаан одой од"
    },
    "Ближайшая к Солнцу звезда. Дэйв хочет выяснить, можно ли вырастить подсолнух на планете возле неё.": {
        uk: "Найближча до Сонця зоря. Дейв хоче з'ясувати, чи можна виростити соняшник на планеті біля неї.",
        bg: "Най-близката до Слънцето звезда. Дейв иска да разбере дали може да се отгледа слънчоглед на планета край нея.",
        mn: "Нартай хамгийн ойр од. Дэйв түүний ойролцоох гараг дээр наранцэцэг ургуулж болох эсэхийг мэдэхийг хүсэж байна."
    },
    "Экзопланеты": {
        uk: "Екзопланети",
        bg: "Екзопланети",
        mn: "Экзогарагууд"
    },
    "Миры других звёзд": {
        uk: "Світи інших зірок",
        bg: "Светове на други звезди",
        mn: "Бусад оддын ертөнц"
    },
    "Туманность Ориона": {
        uk: "Туманність Оріона",
        bg: "Мъглявина Орион",
        mn: "Орионы мананцар"
    },
    "Звёздные ясли": {
        uk: "Зоряні ясла",
        bg: "Звездни ясли",
        mn: "Оддын өлгий"
    },
    "Чёрные дыры": {
        uk: "Чорні діри",
        bg: "Черни дупки",
        mn: "Хар нүхнүүд"
    },
    "Чёрная дыра": {
        uk: "Чорна діра",
        bg: "Черна дупка",
        mn: "Хар нүх"
    },
    "Гравитационные монстры": {
        uk: "Гравітаційні монстри",
        bg: "Гравитационни чудовища",
        mn: "Таталцлын мангасууд"
    },
    "Галактика Андромеды": {
        uk: "Галактика Андромеди",
        bg: "Галактика Андромеда",
        mn: "Андромедагийн галактик"
    },
    "Соседка Млечного Пути": {
        uk: "Сусідка Чумацького Шляху",
        bg: "Съседка на Млечния път",
        mn: "Тэнгэрийн заадасын хөрш"
    },
    "🔬 Факт:": {
        uk: "🔬 Факт:",
        bg: "🔬 Факт:",
        mn: "🔬 Баримт:"
    },
    "Закрыть": {
        uk: "Закрити",
        bg: "Затвори",
        mn: "Хаах"
    },
    "Безумный Дэйв": {
        uk: "Шалений Дейв",
        bg: "Лудия Дейв",
        mn: "Галзуу Дэйв"
    },
    "Новая игра": {
        uk: "Нова гра",
        bg: "Нова игра",
        mn: "Шинэ тоглоом"
    },
    "Победа!": {
        uk: "Перемога!",
        bg: "Победа!",
        mn: "Ялалт!"
    },
    "Зомби": {
        uk: "Зомбі",
        bg: "Зомбита",
        mn: "Зомбинууд"
    },
    "Растения": {
        uk: "Рослини",
        bg: "Растения",
        mn: "Ургамлууд"
    },
    "Космос": {
        uk: "Космос",
        bg: "Космос",
        mn: "Сансар"
    },
    "Звезда": {
        uk: "Зоря",
        bg: "Звезда",
        mn: "Од"
    },
    "Планета": {
        uk: "Гараг",
        bg: "Планета",
        mn: "Гараг"
    },
    "Галактика": {
        uk: "Галактика",
        bg: "Галактика",
        mn: "Галактик"
    },
    "← Вернуться в космическое приключение": {
        uk: "← Повернутися до космічної пригоди",
        bg: "← Обратно към космическото приключение",
        mn: "← Сансрын адал явдал руу буцах"
    },
    "Зомби прорвались! 🧟 Нажми «Новая игра», чтобы начать заново.": {
        uk: "Зомбі прорвалися! 🧟 Натисни «Нова гра», щоб почати заново.",
        bg: "Зомбитата пробиха! 🧟 Натисни „Нова игра“, за да започнеш отначало.",
        mn: "Зомбинууд цөмөрлөө! 🧟 Дахин эхлэхийн тулд «Шинэ тоглоом» дээр дар."
    },
    "🏆 ПОБЕДА! Все 20 волн пройдены! Лаборатория Дэйва спасена! 🌻": {
        uk: "🏆 ПЕРЕМОГА! Усі 20 хвиль пройдено! Лабораторію Дейва врятовано! 🌻",
        bg: "🏆 ПОБЕДА! Всички 20 вълни са преминати! Лабораторията на Дейв е спасена! 🌻",
        mn: "🏆 ЯЛАЛТ! Бүх 20 давалгааг давлаа! Дэйвийн лаборатори аврагдлаа! 🌻"
    },
    "⭐ Проксима Центавра": { uk: "⭐ Проксима Центавра", bg: "⭐ Проксима Кентавър", mn: "⭐ Проксима Центавр" },
    "🪐 Экзопланеты": { uk: "🪐 Екзопланети", bg: "🪐 Екзопланети", mn: "🪐 Экзогарагууд" },
    "🌌 Туманность Ориона": { uk: "🌌 Туманність Оріона", bg: "🌌 Мъглявина Орион", mn: "🌌 Орионы мананцар" },
    "🕳️ Чёрные дыры": { uk: "🕳️ Чорні діри", bg: "🕳️ Черни дупки", mn: "🕳️ Хар нүхнүүд" },
    "🌠 Галактика Андромеды": { uk: "🌠 Галактика Андромеди", bg: "🌠 Галактика Андромеда", mn: "🌠 Андромедагийн галактик" },
    "Проксима Центавра — красный карлик, ближайшая к Солнцу звезда. Она находится примерно в 4,24 светового года от нас. Вокруг неё обращается как минимум одна известная планета — Проксима b.": {
        uk: "Проксима Центавра — червоний карлик, найближча до Сонця зоря. Вона розташована приблизно за 4,24 світлового року від нас. Навколо неї обертається щонайменше одна відома планета — Проксима b.",
        bg: "Проксима Кентавър е червено джудже, най-близката до Слънцето звезда. Тя се намира на около 4,24 светлинни години от нас. Около нея обикаля поне една известна планета — Проксима b.",
        mn: "Проксима Центавр бол нарнаас хамгийн ойр орших улаан одой од юм. Энэ нь биднээс ойролцоогоор 4.24 гэрлийн жилийн зайд оршдог. Түүнийг тойрон эргэдэг дор хаяж нэг мэдэгдэж буй гараг бий — Проксима b."
    },
    "🔬 Факт: Проксима Центавра значительно холоднее и тусклее Солнца.": {
        uk: "🔬 Факт: Проксима Центавра значно холодніша й тьмяніша за Сонце.",
        bg: "🔬 Факт: Проксима Кентавър е значително по-студена и по-слаба от Слънцето.",
        mn: "🔬 Баримт: Проксима Центавр нь Нарнаас хамаагүй хүйтэн бөгөөд бүдэг."
    },
    "БРРРРР! Красная звезда! Может, это гигантский помидор?! Нужно отправить туда подсолнух и выяснить!": {
        uk: "БРРРРР! Червона зоря! Може, це гігантський помідор?! Треба відправити туди соняшник і з'ясувати!",
        bg: "БРРРРР! Червена звезда! Може да е гигантски домат?! Трябва да изпратим слънчоглед и да проверим!",
        mn: "БРРРРР! Улаан од! Магадгүй аварга улаан лооль юм болов уу?! Тэнд наранцэцэг явуулж шалгая!"
    },
    "Экзопланеты — это планеты за пределами нашей Солнечной системы. Одни раскалены, другие могут быть холодными, а некоторые обращаются вокруг нескольких звёзд.": {
        uk: "Екзопланети — це планети за межами нашої Сонячної системи. Одні розпечені, інші можуть бути холодними, а деякі обертаються навколо кількох зірок.",
        bg: "Екзопланетите са планети извън нашата Слънчева система. Едни са нажежени, други могат да бъдат студени, а някои обикалят около няколко звезди.",
        mn: "Экзогарагууд бол манай Нарны аймгаас гадна орших гарагууд юм. Зарим нь хэт халуун, зарим нь хүйтэн байж болох бөгөөд зарим нь хэд хэдэн одыг тойрон эргэдэг."
    },
    "🔬 Факт: Учёные часто находят экзопланеты, наблюдая, как их прохождение перед звездой немного уменьшает её яркость.": {
        uk: "🔬 Факт: Науковці часто знаходять екзопланети, спостерігаючи, як їхнє проходження перед зорею трохи зменшує її яскравість.",
        bg: "🔬 Факт: Учените често откриват екзопланети, като наблюдават как преминаването им пред звездата леко намалява яркостта ѝ.",
        mn: "🔬 Баримт: Эрдэмтэд гараг одны урдуур өнгөрөхөд одны гэрэл бага зэрэг буурахыг ажиглан экзогарагуудыг ихэвчлэн илрүүлдэг."
    },
    "МОЗГИ ИЗ ДРУГОЙ ПЛАНЕТЫ?! Сначала проверим, можно ли там выращивать горохострел!": {
        uk: "МІЗКИ З ІНШОЇ ПЛАНЕТИ?! Спочатку перевіримо, чи можна там вирощувати горохостріл!",
        bg: "МОЗЪЦИ ОТ ДРУГА ПЛАНЕТА?! Първо да проверим дали там може да расте грахомет!",
        mn: "ӨӨР ГАРГИЙН ТАРХИ ЮУ?! Эхлээд тэнд вандуй буулагч ургуулж болох эсэхийг шалгая!"
    },
    "Туманность Ориона — область газа и пыли, в которой формируются новые звёзды. Она находится примерно в 1 300–1 400 световых годах от Земли.": {
        uk: "Туманність Оріона — ділянка газу й пилу, у якій формуються нові зорі. Вона розташована приблизно за 1 300–1 400 світлових років від Землі.",
        bg: "Мъглявината Орион е област от газ и прах, в която се формират нови звезди. Намира се на около 1 300–1 400 светлинни години от Земята.",
        mn: "Орионы мананцар бол шинэ одод үүсдэг хий, тоосноос бүрдсэн бүс юм. Энэ нь Дэлхийгээс ойролцоогоор 1 300–1 400 гэрлийн жилийн зайд оршдог."
    },
    "🔬 Факт: Изображения туманности показывают газ, светящийся под действием излучения горячих молодых звёзд.": {
        uk: "🔬 Факт: Знімки туманності показують газ, який світиться під дією випромінювання гарячих молодих зір.",
        bg: "🔬 Факт: Снимките на мъглявината показват газ, светещ под въздействието на излъчването на горещи млади звезди.",
        mn: "🔬 Баримт: Мананцарын зураг дээр халуун залуу оддын цацрагийн нөлөөгөөр гэрэлтэж буй хий харагддаг."
    },
    "ОГРОМНАЯ КОСМИЧЕСКАЯ ТЕПЛИЦА! Где моя лейка? И почему тут нет таблички «Не топтать»?!": {
        uk: "ВЕЛИЧЕЗНА КОСМІЧНА ТЕПЛИЦЯ! Де моя лійка? І чому тут немає таблички «Не топтати»?!",
        bg: "ОГРОМНА КОСМИЧЕСКА ОРАНЖЕРИЯ! Къде ми е лейката? И защо тук няма табела „Не тъпчи“?!",
        mn: "АВАРГА САНСРЫН ХҮЛЭМЖ! Миний услагч хаана байна? Яагаад энд «Гишгэж болохгүй» гэсэн самбар алга вэ?!"
    },
    "Чёрная дыра — область пространства-времени с настолько сильной гравитацией, что за её горизонтом событий не может выбраться даже свет.": {
        uk: "Чорна діра — ділянка простору-часу з настільки сильною гравітацією, що за її горизонтом подій не може вирватися навіть світло.",
        bg: "Черната дупка е област от пространство-времето с толкова силна гравитация, че отвъд хоризонта на събитията не може да излезе дори светлината.",
        mn: "Хар нүх бол маш хүчтэй таталцалтай орон зай-цаг хугацааны бүс бөгөөд түүний үйл явдлын хаяанаас гэрэл ч гарч чаддаггүй."
    },
    "🔬 Факт: Чёрные дыры обнаруживают, в частности, по влиянию на окружающее вещество и по гравитационным волнам от их слияний.": {
        uk: "🔬 Факт: Чорні діри виявляють, зокрема, за впливом на навколишню речовину та за гравітаційними хвилями від їхніх злиттів.",
        bg: "🔬 Факт: Черните дупки се откриват по влиянието им върху околната материя и по гравитационните вълни при сливанията им.",
        mn: "🔬 Баримт: Хар нүхнүүдийг эргэн тойрон дахь бодист үзүүлэх нөлөө болон тэдгээрийн нэгдлээс үүсэх таталцлын долгионоор илрүүлдэг."
    },
    "Э-Э-Э! МОЯ КАСТРЮЛЯ ЧУТЬ НЕ УЛЕТЕЛА ТУДА! Эксперимент отменяется. Отходим на безопасное расстояние!": {
        uk: "Е-Е-Е! МОЯ КАСТРУЛЯ МАЙЖЕ ПОЛЕТІЛА ТУДИ! Експеримент скасовується. Відходимо на безпечну відстань!",
        bg: "Ъ-Ъ-Ъ! ТЕНДЖЕРАТА МИ ЩЕШЕ ДА ОТЛЕТИ ТАМ! Експериментът се отменя. Отдръпваме се на безопасно разстояние!",
        mn: "Э-Э-Э! МИНИЙ ТОГОО ТИЙШЭЭ НИСЭХ ШАХЛАА! Туршилт цуцлагдлаа. Аюулгүй зайд ухарцгаая!"
    },
    "Галактика Андромеды — большая спиральная галактика, соседняя с Млечным Путём. Она находится примерно в 2,5 миллиона световых лет от Земли.": {
        uk: "Галактика Андромеди — велика спіральна галактика, сусідня з Чумацьким Шляхом. Вона розташована приблизно за 2,5 мільйона світлових років від Землі.",
        bg: "Галактиката Андромеда е голяма спирална галактика, съседна на Млечния път. Намира се на около 2,5 милиона светлинни години от Земята.",
        mn: "Андромедагийн галактик бол Тэнгэрийн заадастай зэргэлдээ орших том мушгиа галактик юм. Энэ нь Дэлхийгээс ойролцоогоор 2.5 сая гэрлийн жилийн зайд оршдог."
    },
    "🔬 Факт: Андромеда и Млечный Путь сближаются. Их будущее взаимодействие ожидается через миллиарды лет, но точный сценарий остаётся неопределённым.": {
        uk: "🔬 Факт: Андромеда й Чумацький Шлях зближуються. Їхня майбутня взаємодія очікується через мільярди років, але точний сценарій залишається невизначеним.",
        bg: "🔬 Факт: Андромеда и Млечният път се сближават. Бъдещото им взаимодействие се очаква след милиарди години, но точният сценарий остава несигурен.",
        mn: "🔬 Баримт: Андромеда болон Тэнгэрийн заадас хоорондоо ойртож байна. Тэдгээрийн ирээдүйн харилцан үйлчлэл тэрбум жилийн дараа болох төлөвтэй ч нарийн хувилбар нь тодорхойгүй хэвээр байна."
    },
    "ЦЕЛАЯ ГАЛАКТИКА?! Сколько там грядок?! Нужна ракета побольше и запас тако!": {
        uk: "ЦІЛА ГАЛАКТИКА?! Скільки там грядок?! Потрібна більша ракета і запас тако!",
        bg: "ЦЯЛА ГАЛАКТИКА?! Колко ли лехи има там?! Трябва по-голяма ракета и запас от такос!",
        mn: "БҮХЭЛ БҮТЭН ГАЛАКТИК УУ?! Тэнд хэдэн ургамлын талбай байгаа бол?! Том пуужин болон такогийн нөөц хэрэгтэй!"
    },
    "⚠️ ВНИМАНИЕ: ЗОМБИ В ЛАБОРАТОРИИ!": {
        uk: "⚠️ УВАГА: ЗОМБІ В ЛАБОРАТОРІЇ!",
        bg: "⚠️ ВНИМАНИЕ: ЗОМБИТА В ЛАБОРАТОРИЯТА!",
        mn: "⚠️ АНХААР: ЛАБОРАТОРИД ЗОМБИНУУД БАЙНА!"
    },
    "Мо-о-озги-и-и...": { uk: "Мі-і-ізки...", bg: "Мо-о-озъци-и-и...", mn: "Та-а-архи-и-и..." },
    "Где тако?!": { uk: "Де тако?!", bg: "Къде са такосите?!", mn: "Тако хаана байна?!" },
    "Брррр...": { uk: "Брррр...", bg: "Брррр...", mn: "Брррр..." },
    "🌻 Лаборатория Безумного Дэйва · Космос ещё не готов к Дэйву.": {
        uk: "🌻 Лабораторія Шаленого Дейва · Космос ще не готовий до Дейва.",
        bg: "🌻 Лабораторията на Лудия Дейв · Космосът още не е готов за Дейв.",
        mn: "🌻 Галзуу Дэйвийн лаборатори · Сансар Дэйвд хараахан бэлэн биш байна."
    }
};

/* ========================================
   🇰🇿 ОФОРМЛЕНИЕ КО ДНЮ НЕЗАВИСИМОСТИ (16 ДЕКАБРЯ)
======================================== */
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

    function isDec16Today() {
        const now = new Date();
        return now.getMonth() === 11 && now.getDate() === 16;
    }

    function resolveLabLang() {
        const params = new URLSearchParams(window.location.search);
        const raw =
            window.daveLabLanguage ||
            window.currentLanguage ||
            params.get("lang") ||
            localStorage.getItem("siteLanguage") ||
            document.documentElement.getAttribute("lang") ||
            "ru";
        const code = String(raw).toLowerCase().split("-")[0];
        return Object.prototype.hasOwnProperty.call(dec16Texts, code) ? code : "ru";
    }

    function ensureDec16Styles() {
        if (document.getElementById("daveLabDec16Style")) return;
        const style = document.createElement("style");
        style.id = "daveLabDec16Style";
        style.textContent = `
            body.ind-dec16-lab-active {
                background-image:
                    radial-gradient(circle at 15% 15%, rgba(0, 175, 202, 0.28), transparent 42%),
                    radial-gradient(circle at 85% 20%, rgba(255, 213, 0, 0.22), transparent 45%),
                    linear-gradient(180deg, #07233b 0%, #093554 55%, #051829 100%) !important;
            }
            body.ind-dec16-lab-active #garden-board {
                border-color: rgba(255, 213, 0, 0.85) !important;
                box-shadow: 0 0 24px rgba(0, 175, 202, 0.35), inset 0 0 18px rgba(255, 213, 0, 0.14) !important;
            }
            body.ind-dec16-lab-active .garden-cell {
                border-color: rgba(255, 213, 0, 0.35) !important;
            }
            body.ind-dec16-lab-active .space-card,
            body.ind-dec16-lab-active #experiment-panel,
            body.ind-dec16-lab-active .plant-choice {
                border-color: rgba(255, 213, 0, 0.65) !important;
                box-shadow: 0 8px 22px rgba(0, 175, 202, 0.2) !important;
            }
            .dave-lab-dec16-banner {
                display: none;
                align-items: center;
                justify-content: center;
                gap: 10px;
                margin: 12px auto 16px;
                padding: 9px 18px;
                max-width: 780px;
                border-radius: 999px;
                border: 1.5px solid rgba(255, 213, 0, 0.88);
                background: linear-gradient(90deg, rgba(0, 175, 202, 0.3), rgba(255, 213, 0, 0.22), rgba(0, 175, 202, 0.3));
                color: #fff3a1;
                font-size: 0.96rem;
                font-weight: 700;
                text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7);
            }
            body.ind-dec16-lab-active .dave-lab-dec16-banner {
                display: flex;
            }
        `;
        document.head.appendChild(style);
    }

    function ensureDec16Banner() {
        if (document.getElementById("daveLabDec16Banner")) return;
        const banner = document.createElement("div");
        banner.id = "daveLabDec16Banner";
        banner.className = "dave-lab-dec16-banner";
        banner.setAttribute("role", "status");
        banner.innerHTML = `
            <span aria-hidden="true">☀</span>
            <span id="daveLabDec16BannerText"></span>
            <span aria-hidden="true">✦</span>
        `;
        const board = document.getElementById("garden-board");
        const mainEl = document.querySelector("main") || document.body;
        if (board && board.parentNode) {
            board.parentNode.insertBefore(banner, board);
        } else {
            mainEl.prepend(banner);
        }
    }

    function updateDec16BannerText() {
        const el = document.getElementById("daveLabDec16BannerText");
        if (!el) return;
        const lang = resolveLabLang();
        el.textContent = dec16Texts[lang] || dec16Texts.ru;
    }

    window.setDaveLabDec16Theme = function (active) {
        ensureDec16Styles();
        ensureDec16Banner();
        document.body.classList.toggle("ind-dec16-lab-active", Boolean(active));
        document.body.classList.toggle("ind-dec16-active", Boolean(active));
        updateDec16BannerText();
    };

    function bootDec16Lab() {
        if (isDec16Today()) {
            window.setDaveLabDec16Theme(true);
        }
        window.addEventListener("storage", updateDec16BannerText);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootDec16Lab);
    } else {
        bootDec16Lab();
    }
})();
