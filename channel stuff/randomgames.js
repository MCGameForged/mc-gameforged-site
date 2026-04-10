// ===== GAME DEFINITIONS =====

const games = [
    // CLICKERS
    {
        id: "slimeClicker",
        name: "Slime Clicker",
        category: "clicker",
        desc: "Click the slime as fast as you can in 10 seconds.",
        start: startClickGame
    },
    {
        id: "energyClicker",
        name: "Energy Clicker",
        category: "clicker",
        desc: "Build up energy and buy multipliers.",
        start: startEnergyClicker
    },

    // TYCOONS
    {
        id: "slimeFactory",
        name: "Slime Factory Tycoon",
        category: "tycoon",
        desc: "Generate slime, buy upgrades, grow your factory.",
        start: startSlimeFactory
    },

    // RNG
    {
        id: "lootboxSim",
        name: "Lootbox Simulator",
        category: "rng",
        desc: "Open boxes and see what rarity you get.",
        start: startLootboxSim
    },
    {
        id: "randomWheel",
        name: "Randomizer Wheel",
        category: "rng",
        desc: "Spin the wheel and get a random result.",
        start: startRandomWheel
    },

    // REACTION
    {
        id: "reactionTime",
        name: "Reaction Time",
        category: "reaction",
        desc: "Tap when the box turns green.",
        start: startReactionGame
    },

    // MEMORY
    {
        id: "memoryTiles",
        name: "Memory Tiles",
        category: "memory",
        desc: "Remember the pattern and repeat it.",
        start: startMemoryGame
    },

    // CHAOS
    {
        id: "dodgeCube",
        name: "Dodge The Cube",
        category: "chaos",
        desc: "Move the player and avoid the red cube.",
        start: startDodgeCube
    }
];

// ===== LAUNCHER LOGIC =====

const gameListEl = document.getElementById("gameList");
const categoryTitleEl = document.getElementById("categoryTitle");
const sidebarItems = document.querySelectorAll(".gamehub-sidebar ul li");

const overlay = document.getElementById("gameOverlay");
const gameTitleEl = document.getElementById("gameTitle");
const gameDescEl = document.getElementById("gameDesc");
const gameArea = document.getElementById("gameArea");
const closeBtn = document.getElementById("closeGame");

let currentCategory = "clicker";

function renderGames() {
    gameListEl.innerHTML = "";
    const filtered = games.filter(g => g.category === currentCategory);

    filtered.forEach(g => {
        const card = document.createElement("div");
        card.className = "gamehub-card";
        card.innerHTML = `
            <h3>${g.name}</h3>
            <p>${g.desc}</p>
            <button>Play</button>
        `;
        card.querySelector("button").onclick = () => openGame(g);
        gameListEl.appendChild(card);
    });

    const prettyName = {
        clicker: "Clickers",
        tycoon: "Tycoons",
        rng: "RNG / Luck",
        reaction: "Reaction",
        memory: "Memory",
        chaos: "Chaos"
    }[currentCategory];

    categoryTitleEl.textContent = prettyName || "Games";
}

sidebarItems.forEach(item => {
    item.addEventListener("click", () => {
        sidebarItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        currentCategory = item.dataset.category;
        renderGames();
    });
});

function openGame(game) {
    overlay.classList.remove("hidden");
    gameTitleEl.textContent = game.name;
    gameDescEl.textContent = game.desc;
    gameArea.innerHTML = "";
    game.start();
}

closeBtn.addEventListener("click", () => {
    overlay.classList.add("hidden");
    gameArea.innerHTML = "";
});

// initial render
renderGames();

// ===== GAMES IMPLEMENTATION =====

// 1) Slime Clicker
function startClickGame() {
    let score = 0;
    let time = 10;

    gameArea.innerHTML = `
        <h3>Click The Slime!</h3>
        <p>Time left: <span id="time">${time}</span>s</p>
        <p>Score: <span id="score">${score}</span></p>
        <button id="slimeBtn">😝</button>
    `;

    const slimeBtn = document.getElementById("slimeBtn");
    slimeBtn.style.fontSize = "50px";

    slimeBtn.onclick = () => {
        score++;
        document.getElementById("score").textContent = score;
    };

    const timer = setInterval(() => {
        time--;
        document.getElementById("time").textContent = time;

        if (time <= 0) {
            clearInterval(timer);
            gameArea.innerHTML = `<h2>Time's up!</h2><p>Your score: ${score}</p>`;
        }
    }, 1000);
}

// 2) Energy Clicker (simple idle-ish)
function startEnergyClicker() {
    let energy = 0;
    let perClick = 1;
    let perSecond = 0;

    gameArea.innerHTML = `
        <h3>Energy Clicker</h3>
        <p>Energy: <span id="energy">0</span></p>
        <p>Per Click: <span id="perClick">1</span> | Per Second: <span id="perSecond">0</span></p>
        <button id="clickBtn">Generate Energy</button>
        <div class="upgrade-row">
            <button id="buyClick">Upgrade Click (+1) – Cost: 20</button>
            <button id="buyIdle">Idle Generator (+1/s) – Cost: 50</button>
        </div>
    `;

    const energyEl = document.getElementById("energy");
    const perClickEl = document.getElementById("perClick");
    const perSecondEl = document.getElementById("perSecond");
    const clickBtn = document.getElementById("clickBtn");
    const buyClick = document.getElementById("buyClick");
    const buyIdle = document.getElementById("buyIdle");

    let clickCost = 20;
    let idleCost = 50;

    function updateUI() {
        energyEl.textContent = energy;
        perClickEl.textContent = perClick;
        perSecondEl.textContent = perSecond;
        buyClick.textContent = `Upgrade Click (+1) – Cost: ${clickCost}`;
        buyIdle.textContent = `Idle Generator (+1/s) – Cost: ${idleCost}`;
    }

    clickBtn.onclick = () => {
        energy += perClick;
        updateUI();
    };

    buyClick.onclick = () => {
        if (energy >= clickCost) {
            energy -= clickCost;
            perClick++;
            clickCost = Math.floor(clickCost * 1.6);
            updateUI();
        }
    };

    buyIdle.onclick = () => {
        if (energy >= idleCost) {
            energy -= idleCost;
            perSecond++;
            idleCost = Math.floor(idleCost * 1.8);
            updateUI();
        }
    };

    setInterval(() => {
        energy += perSecond;
        updateUI();
    }, 1000);

    updateUI();
}

// 3) Slime Factory Tycoon
function startSlimeFactory() {
    let slime = 0;
    let workers = 0;
    let machines = 0;

    let workerCost = 25;
    let machineCost = 100;

    gameArea.innerHTML = `
        <h3>Slime Factory Tycoon</h3>
        <p>Total Slime: <span id="slime">${slime}</span></p>
        <p>Workers: <span id="workers">${workers}</span> | Machines: <span id="machines">${machines}</span></p>
        <button id="manualBtn">Make Slime</button>
        <div class="upgrade-row">
            <button id="buyWorker">Hire Worker (+1/s) – Cost: 25</button>
            <button id="buyMachine">Buy Machine (+5/s) – Cost: 100</button>
        </div>
    `;

    const slimeEl = document.getElementById("slime");
    const workersEl = document.getElementById("workers");
    const machinesEl = document.getElementById("machines");
    const manualBtn = document.getElementById("manualBtn");
    const buyWorker = document.getElementById("buyWorker");
    const buyMachine = document.getElementById("buyMachine");

    function updateUI() {
        slimeEl.textContent = slime;
        workersEl.textContent = workers;
        machinesEl.textContent = machines;
        buyWorker.textContent = `Hire Worker (+1/s) – Cost: ${workerCost}`;
        buyMachine.textContent = `Buy Machine (+5/s) – Cost: ${machineCost}`;
    }

    manualBtn.onclick = () => {
        slime++;
        updateUI();
    };

    buyWorker.onclick = () => {
        if (slime >= workerCost) {
            slime -= workerCost;
            workers++;
            workerCost = Math.floor(workerCost * 1.7);
            updateUI();
        }
    };

    buyMachine.onclick = () => {
        if (slime >= machineCost) {
            slime -= machineCost;
            machines++;
            machineCost = Math.floor(machineCost * 1.9);
            updateUI();
        }
    };

    setInterval(() => {
        slime += workers + machines * 5;
        updateUI();
    }, 1000);

    updateUI();
}

// 4) Lootbox Simulator
function startLootboxSim() {
    let coins = 100;
    const cost = 10;
    const rarities = [
        { name: "Common", chance: 60, color: "#ccc" },
        { name: "Uncommon", chance: 25, color: "#4caf50" },
        { name: "Rare", chance: 10, color: "#2196f3" },
        { name: "Epic", chance: 4, color: "#9c27b0" },
        { name: "Legendary", chance: 1, color: "#ff9800" }
    ];

    gameArea.innerHTML = `
        <h3>Lootbox Simulator</h3>
        <p>Coins: <span id="coins">${coins}</span></p>
        <button id="openBox">Open Box (10 coins)</button>
        <div id="result" style="margin-top:20px;"></div>
    `;

    const coinsEl = document.getElementById("coins");
    const openBtn = document.getElementById("openBox");
    const resultEl = document.getElementById("result");

    function updateCoins() {
        coinsEl.textContent = coins;
    }

    openBtn.onclick = () => {
        if (coins < cost) {
            resultEl.innerHTML = `<p>Not enough coins!</p>`;
            return;
        }
        coins -= cost;
        updateCoins();

        let roll = Math.random() * 100;
        let sum = 0;
        let got = rarities[0];

        for (let r of rarities) {
            sum += r.chance;
            if (roll <= sum) {
                got = r;
                break;
            }
        }

        resultEl.innerHTML = `<p style="color:${got.color};font-size:1.3rem;">You got: ${got.name}</p>`;
    };
}

// 5) Randomizer Wheel
function startRandomWheel() {
    gameArea.innerHTML = `
        <h3>Randomizer Wheel</h3>
        <p>Click spin and see what you get.</p>
        <button id="spinBtn">Spin</button>
        <p id="wheelResult" style="margin-top:20px;font-size:1.3rem;"></p>
    `;

    const spinBtn = document.getElementById("spinBtn");
    const resultEl = document.getElementById("wheelResult");

    const options = ["Win 10 coins", "Lose 5 coins", "Nothing", "Double next score", "Slime bonus", "You get nothing 😝"];

    spinBtn.onclick = () => {
        resultEl.textContent = "Spinning...";
        setTimeout(() => {
            const pick = options[Math.floor(Math.random() * options.length)];
            resultEl.textContent = pick;
        }, 800);
    };
}

// 6) Reaction Time (from before)
function startReactionGame() {
    gameArea.innerHTML = `
        <h3>Reaction Time</h3>
        <p>Wait for green, then click!</p>
        <div id="reactionBox" style="
            width:200px;height:200px;margin:20px auto;
            background:red;border-radius:10px;">
        </div>
    `;

    const box = document.getElementById("reactionBox");

    let startTime;
    let timeout = Math.random() * 3000 + 1000;

    setTimeout(() => {
        box.style.background = "green";
        startTime = Date.now();
    }, timeout);

    box.onclick = () => {
        if (!startTime) return;
        let rt = Date.now() - startTime;
        gameArea.innerHTML = `<h2>Your reaction time: ${rt}ms</h2>`;
    };
}

// 7) Memory Tiles (from before)
function startMemoryGame() {
    gameArea.innerHTML = `
        <h3>Memory Tiles</h3>
        <p>Watch the pattern, then repeat it.</p>
        <div id="tiles" style="display:grid;grid-template-columns:repeat(3,80px);gap:10px;margin:auto;width:260px;"></div>
    `;

    const tiles = document.getElementById("tiles");
    let pattern = [];
    let userIndex = 0;

    for (let i = 0; i < 9; i++) {
        let tile = document.createElement("div");
        tile.style.width = "80px";
        tile.style.height = "80px";
        tile.style.background = "#222";
        tile.style.border = "2px solid #00ff66";
        tile.style.borderRadius = "10px";
        tile.dataset.index = i;

        tile.onclick = () => {
            if (parseInt(tile.dataset.index) === pattern[userIndex]) {
                tile.style.background = "#00ff66";
                setTimeout(() => tile.style.background = "#222", 300);
                userIndex++;
                if (userIndex === pattern.length) {
                    nextRound();
                }
            } else {
                gameArea.innerHTML = `<h2>Wrong tile!</h2><p>You reached round ${pattern.length}</p>`;
            }
        };

        tiles.appendChild(tile);
    }

    function nextRound() {
        userIndex = 0;
        pattern.push(Math.floor(Math.random() * 9));

        let i = 0;
        let show = setInterval(() => {
            let tile = tiles.children[pattern[i]];
            tile.style.background = "#00ff66";
            setTimeout(() => tile.style.background = "#222", 300);
            i++;
            if (i >= pattern.length) clearInterval(show);
        }, 600);
    }

    nextRound();
}

// 8) Dodge The Cube (simple chaos game)
function startDodgeCube() {
    gameArea.innerHTML = `
        <h3>Dodge The Cube</h3>
        <p>Use arrow keys to move. Don't touch the red cube.</p>
        <div id="dodgeArea" style="position:relative;width:300px;height:200px;margin:20px auto;background:#111;border:2px solid #00ff66;border-radius:10px;overflow:hidden;"></div>
    `;

    const area = document.getElementById("dodgeArea");

    const player = document.createElement("div");
    player.style.position = "absolute";
    player.style.width = "20px";
    player.style.height = "20px";
    player.style.background = "#00ff66";
    player.style.borderRadius = "4px";
    area.appendChild(player);

    const enemy = document.createElement("div");
    enemy.style.position = "absolute";
    enemy.style.width = "20px";
    enemy.style.height = "20px";
    enemy.style.background = "red";
    enemy.style.borderRadius = "4px";
    area.appendChild(enemy);

    let px = 140, py = 90;
    let ex = 0, ey = 0;
    let vx = 2, vy = 2;

    function updatePlayer() {
        player.style.left = px + "px";
        player.style.top = py + "px";
    }

    function updateEnemy() {
        enemy.style.left = ex + "px";
        enemy.style.top = ey + "px";
    }

    updatePlayer();
    updateEnemy();

    function loop() {
        ex += vx;
        ey += vy;

        if (ex <= 0 || ex >= 280) vx *= -1;
        if (ey <= 0 || ey >= 180) vy *= -1;

        updateEnemy();

        // collision
        if (Math.abs(px - ex) < 20 && Math.abs(py - ey) < 20) {
            gameArea.innerHTML = `<h2>You got hit!</h2>`;
            return;
        }

        requestAnimationFrame(loop);
    }
    loop();

    function keyHandler(e) {
        if (e.key === "ArrowUp") py = Math.max(0, py - 10);
        if (e.key === "ArrowDown") py = Math.min(180, py + 10);
        if (e.key === "ArrowLeft") px = Math.max(0, px - 10);
        if (e.key === "ArrowRight") px = Math.min(280, px + 10);
        updatePlayer();
    }

    window.addEventListener("keydown", keyHandler);

    // remove listener when overlay closes
    const observer = new MutationObserver(() => {
        if (overlay.classList.contains("hidden")) {
            window.removeEventListener("keydown", keyHandler);
            observer.disconnect();
        }
    });
    observer.observe(overlay, { attributes: true });
}
