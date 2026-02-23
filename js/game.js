const playerName = Storage.getPlayer();
const playerInfo = document.getElementById("playerInfo");
const scoreInfo = document.getElementById("scoreInfo");
const levelInfo = document.getElementById("levelInfo");
const gameArea = document.getElementById("gameArea");
const message = document.getElementById("message");
const timerFill = document.getElementById("timerFill");

let totalScore = 0;
let levelScore = 0;
let levelStartScore = 0;
let levelTime = 120; 
let timerInterval;
let startTime;
let currentLevel = ""; 

if (!playerName) {
    window.location.href = "index.html";
}

playerInfo.textContent = "Игрок: " + playerName;

//Таймер
function startLevelTimer(callback) {
    let timeLeft = levelTime;

    timerFill.style.width = "100%";

    timerInterval = setInterval(() => {
        timeLeft--;

        let percent = (timeLeft / levelTime) * 100;
        timerFill.style.width = percent + "%";

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            callback();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}
//Задание
function showTaskOverlay(taskText, callback) {

    const overlay = document.createElement("div");
    overlay.classList.add("center-task");

    overlay.innerHTML = `
        <h2>${taskText}</h2>
    `;
    gameArea.appendChild(overlay);
    setTimeout(() => {

        overlay.innerHTML = `<div class="countdown">3</div>`;
        let count = 3;
        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                overlay.querySelector(".countdown").textContent = count;
            } else {
                clearInterval(interval);
                overlay.remove();
                message.innerHTML = `<p class="task-hint">${taskText}</p>`;

                callback();
            }
        }, 1000);

    }, 3000);
}

//Обновление очков
function updateScore(points) {
    levelScore += points;
    totalScore += points;

    if (scoreInfo) {
        scoreInfo.textContent = "Счёт: " + totalScore;
    }
    Storage.saveCurrentScore(totalScore);
}
//Время вышло
function timeOver() {

    gameArea.innerHTML = "";
    stopTimer();
    totalScore = levelStartScore;
    Storage.saveCurrentScore(totalScore);
    scoreInfo.textContent = "Счёт: " + totalScore;

    message.innerHTML = `
        <h2>Время вышло</h2>
        <p>Уровень не пройден</p>
        <button onclick="location.href='menu.html'">Вернуться в меню</button>
    `;
}
//Легкий уровень

let easyTasks = [
    { img: "dot.png", times: [5, 7, 9] },
    { img: "flower.png", times: [4, 6, 8] },
    { img: "mouse_cursor.png", times: [7, 9, 11] }
];

let currentTaskIndex = 0;

function startEasyLevel() {
    currentLevel = "easy";
    levelInfo.textContent = "Уровень: Лёгкий";
    levelScore = 0;
    levelStartScore = totalScore;
    currentTaskIndex = 0;

    startLevelTimer(() => {
        timeOver();
    });

    nextEasyTask();
}

function nextEasyTask() {

    if (currentTaskIndex >= easyTasks.length) {
        stopTimer();
        endLevel();
        return;
    }

    gameArea.innerHTML = "";
    message.textContent = "";

    const task = easyTasks[currentTaskIndex];
    const targetTime = task.times[Math.floor(Math.random() * task.times.length)];
    let taskText = "";

    if (currentTaskIndex === 0) {
        taskText = "Наведи на точку через " + targetTime + " сек.";
    }
    else if (currentTaskIndex === 1) {
        taskText = "Наведи на цветок через " + targetTime + " сек.";
    }
    else {
        taskText = "Наведи на мышку через " + targetTime + " сек.";
    }

    showTaskOverlay(taskText, () => {

        startTime = Date.now();

        const button = document.createElement("div");
        button.classList.add("game-button");
        button.innerHTML = `<img src="../image/${task.img}" class="game-img">`;

        button.style.left = Math.random() * 80 + "%";
        button.style.top = Math.random() * 70 + "%";

        gameArea.appendChild(button);

        button.addEventListener("mouseenter", () => {

            let hoverTime = (Date.now() - startTime) / 1000;
            let error = Math.abs(hoverTime - targetTime);

            let points = calculateEasyPoints(error);
            updateScore(points);

            currentTaskIndex++;
            nextEasyTask();
        });

    });

}
//Подсчет баллов
function calculateEasyPoints(error) {

    if (error <= 1) return 100;
    if (error <= 1.2) return 80;
    if (error <= 2) return 50;
    return 0;
}
//Завершение легкого уровня

function endLevel() {

    gameArea.innerHTML = "";
    stopTimer();

    if (levelScore >= 150) {
    
        let progress = Storage.getProgress();
        progress.easyPassed = true;
        Storage.saveProgress(progress);
    
        message.innerHTML = `
            <h2>Лёгкий уровень пройден</h2>
            <p>Очки за уровень: ${levelScore}</p>
            <p>Общий счёт: ${totalScore}</p>
            <button id="nextBtn">Пройти средний</button>
            <button onclick="location.href='menu.html'">Вернуться в меню</button>
        `;
    
        document.getElementById("nextBtn").addEventListener("click", () => {
            startMediumLevel();
        });
    
    } else {
        message.innerHTML = `
            <h2>Недостаточно очков</h2>
            <p>Вы набрали ${levelScore} баллов</p>
            <button onclick="location.reload()">Попробовать снова</button>
        `;
    }
}

//Средний уровень
let mediumTasks = [
    { img: "frog.png", times: [3, 6, 8] },
    { img: "moon.png", times: [5, 6, 7] },
    { img: "desktop.png", times: [8, 9, 10] }
];

let mediumIndex = 0;

function startMediumLevel() {
    currentLevel = "medium";
    levelInfo.textContent = "Уровень: Средний";
    levelStartScore = totalScore;
    levelScore = 0;
    mediumIndex = 0;

    startLevelTimer(() => {
        timeOver();
    });

    nextMediumTask();
}
function createDistractors(scene, icon, count = 5) {

    let waveCount = 0;

    const interval = setInterval(() => {

        for (let i = 0; i < count; i++) {

            const el = document.createElement("div");
            el.classList.add("distractor");
            el.innerHTML = `<img src="../image/${icon}" class="small-img">`;

            el.style.left = Math.random() * 90 + "%";
            el.style.top = Math.random() * 90 + "%";

            scene.appendChild(el);

            setTimeout(() => {
                el.remove();
            }, 2000);
        }

        waveCount++;

        if (waveCount >= 4) {
            clearInterval(interval);
        }

    }, 3000);
}

function nextMediumTask() {
    if (mediumIndex >= mediumTasks.length) {
        stopTimer();
        endMediumLevel();
        return;
    }

    gameArea.innerHTML = "";
    message.textContent = "";

    const task = mediumTasks[mediumIndex];
    const targetTime = task.times[Math.floor(Math.random() * task.times.length)];
    let taskText = "";

    if (mediumIndex === 0) {
        taskText = "Кликни по жабе 2 раза через " + targetTime + " сек.";
    }
    else if (mediumIndex === 1) {
        taskText = "Кликни по луне 2 раза через " + targetTime + " сек.";
    }
    else {
        taskText = "Кликни по компьютеру 2 раза через " + targetTime + " сек.";
    }

    showTaskOverlay(taskText, () => {
        startTime = Date.now();

        const scene = document.createElement("div");
        scene.classList.add("scene");
        gameArea.appendChild(scene);

        if (mediumIndex === 0) {

            const stump = document.createElement("div");
            stump.innerHTML = `<img src="../image/stump.png" class="bg-img">`;
            stump.classList.add("background-item");
            stump.style.left = "20%";
            stump.style.top = "60%";

            const leaf = document.createElement("div");
            leaf.innerHTML = `<img src="../image/leaf.png" class="bg-img">`;
            leaf.classList.add("background-item");
            leaf.style.left = "60%";
            leaf.style.top = "50%";

            const frog = document.createElement("div");
            frog.innerHTML = `<img src="../image/frog.png" class="object-img">`;
            frog.classList.add("object");
            frog.style.left = "20%";
            frog.style.top = "50%";

            scene.appendChild(stump);
            scene.appendChild(leaf);
            scene.appendChild(frog);
            createDistractors(scene, "fly.png", 6);

            //лягушка прыгает
            setTimeout(() => {
                frog.style.left = "60%";
                frog.style.top = "40%";
            }, 500);

            frog.addEventListener("dblclick", () => {

                let clickTime = (Date.now() - startTime) / 1000;
                let error = Math.abs(clickTime - targetTime);

                let points = calculateMediumPoints(error);
                updateScore(points);

                mediumIndex++;
                nextMediumTask();
            });
        }

        else if (mediumIndex === 1) {

            const celestial = document.createElement("div");
            celestial.innerHTML = `<img src="../image/sun.png" class="object-img">`;
            celestial.classList.add("object");
            celestial.style.left = "40%";
            celestial.style.top = "30%";

            scene.appendChild(celestial);
            createDistractors(scene, "star.png", 8);

            //солнце становится луной
            setTimeout(() => {
                celestial.innerHTML = `<img src="../image/moon.png" class="object-img">`;
            }, 500);

            celestial.addEventListener("dblclick", () => {

                let clickTime = (Date.now() - startTime) / 1000;
                let error = Math.abs(clickTime - targetTime);

                let points = calculateMediumPoints(error);
                updateScore(points);

                mediumIndex++;
                nextMediumTask();
            });
        }

        else if (mediumIndex === 2) {

            const computer = document.createElement("div");
            computer.innerHTML = `<img src="../image/desktop.png" class="object-img">`;
            computer.classList.add("object");
            computer.style.left = "40%";
            computer.style.top = "40%";

            scene.appendChild(computer);
            createDistractors(scene, "lightning.png", 7);

            // включается компьютер
            setTimeout(() => {
                computer.innerHTML = `<img src="../image/laptop.png" class="object-img">`;
            }, 500);

            computer.addEventListener("dblclick", () => {

                let clickTime = (Date.now() - startTime) / 1000;
                let error = Math.abs(clickTime - targetTime);

                let points = calculateMediumPoints(error);
                updateScore(points);

                mediumIndex++;
                nextMediumTask();
            });
        }
    });

}

function calculateMediumPoints(error) {

    if (error <= 1) return 150;
    if (error <= 2) return 120;
    if (error <= 3) return 90;
    return 0;
}
function endMediumLevel() {

    gameArea.innerHTML = "";
    stopTimer();

    if (levelScore >= 270) {
    
        let progress = Storage.getProgress();
        progress.mediumPassed = true;
        Storage.saveProgress(progress);
    
        message.innerHTML = `
            <h2>Средний уровень пройден</h2>
            <p>Очки за уровень: ${levelScore}</p>
            <p>Общий счёт: ${totalScore}</p>
            <button id="nextHardBtn">Пройти сложный</button>
            <button onclick="location.href='menu.html'">Вернуться в меню</button>
        `;
    
        document.getElementById("nextHardBtn").addEventListener("click", () => {
            startHardLevel();
        });
    
    } else {

        message.innerHTML = `
            <h2>Недостаточно очков</h2>
            <p>Вы набрали ${levelScore} баллов</p>
            <button onclick="location.reload()">Попробовать снова</button>
        `;
    }
}

//Сложный уровень

let hardTasks = [
    { img: "car.png", times: [10, 13, 18] },
    { img: "mouse_animal.png", times: [5, 8, 12] },
    { img: "bee.png", times: [7, 10, 14] }
];

let hardIndex = 0;

function startHardLevel() {
    currentLevel = "hard";
    levelInfo.textContent = "Уровень: Сложный";
    levelStartScore = totalScore;
    levelScore = 0;
    hardIndex = 0;

    startLevelTimer(() => {
        timeOver();
    });

    nextHardTask();
}
function nextHardTask() {

    if (hardIndex >= hardTasks.length) {
        stopTimer();
        endGameFinal();
        return;
    }

    gameArea.innerHTML = "";
    message.innerHTML = "";

    const task = hardTasks[hardIndex];
    const realTime = task.times[Math.floor(Math.random() * task.times.length)];

    let taskText = "";

    if (hardIndex === 0) {
        taskText = "Через какое время машина доедет?";
    }
    else if (hardIndex === 1) {
        taskText = "Через какое время мышь добежит?";
    }
    else {
        taskText = "Через какое время пчела долетит?";
    }
    showTaskOverlay(taskText, () => {

        startTime = Date.now();
    
        const startX = 20;
        const endX = 800;
        const distance = endX - startX;
    
        //Начало и конец пути
        const startPoint = document.createElement("img");
        const endPoint = document.createElement("img");
    
        startPoint.classList.add("point-img");
        endPoint.classList.add("point-img");
    
        startPoint.style.left = startX + "px";
        startPoint.style.top = "250px";
    
        endPoint.style.left = endX + "px";
        endPoint.style.top = "250px";
    
        if (hardIndex === 0) {
            startPoint.src = "../image/dot_end.png";
            endPoint.src = "../image/dot_end.png";
        }
        else if (hardIndex === 1) {
            startPoint.src = "../image/stone.png";
            endPoint.src = "../image/mouse_hole.png";
        }
        else {
            startPoint.src = "../image/flower_start.png";
            endPoint.src = "../image/beehive.png";
        }
    
        gameArea.appendChild(startPoint);
        gameArea.appendChild(endPoint);
    
        //Движущийся объект
        const obj = document.createElement("div");
        obj.classList.add("moving-object");
        obj.innerHTML = `<img src="../image/${task.img}" class="moving-img">`;
    
        obj.style.left = startX + "px";
        obj.style.top = "220px";
    
        gameArea.appendChild(obj);
    
        const input = document.createElement("input");
        input.type = "number";
        input.placeholder = "Введите время (сек)";
        input.id = "timeInput";
        message.appendChild(input);
    
        let animationStart = null;
        const easingType = Math.floor(Math.random() * 2);
    
        let curveHeight;
        let isZigzag = false;
    
        if (hardIndex === 0) {
            curveHeight = 150;
        }
        else if (hardIndex === 1) {
            curveHeight = 60;
        }
        else {
            curveHeight = 80;
            isZigzag = true; 
        }
    
        function animate(timestamp) {
    
            if (!animationStart) {
                animationStart = timestamp;
            }
    
            const elapsed = (timestamp - animationStart) / 1000;
    
            let t = elapsed / realTime;
            if (t > 1) t = 1;
    
            let eased;
    
            if (easingType === 0) {
                if (t < 0.5) {
                    eased = 2 * t * t;
                } else {
                    eased = 1 - Math.pow(-2 * t + 2, 2) / 2;
                }
            } else {
                eased = t * t;
            }
    
            if (eased > 1) eased = 1;
    
            const currentX = startX + distance * eased;
    
            let currentY;
    
            if (isZigzag) {
                currentY = 220 + Math.sin(eased * Math.PI * 4) * 40;
            } else {
                currentY = 220 - Math.sin(eased * Math.PI) * curveHeight;
            }
    
            obj.style.left = currentX + "px";
            obj.style.top = currentY + "px";
    
            if (t < 1) {
                requestAnimationFrame(animate);
            }
        }
        requestAnimationFrame(animate);
        input.addEventListener("keydown", (e) => {
    
            if (e.key === "Enter") {
    
                const userTime = parseFloat(input.value);
                if (isNaN(userTime)) return;
    
                const error = Math.abs(userTime - realTime);
                const points = calculateHardPoints(error);
    
                updateScore(points);
    
                hardIndex++;
                nextHardTask();
            }
        });
    
    });
}
function calculateHardPoints(error) {

    if (error <= 1) return 250;
    if (error <= 1.5) return 200;
    if (error <= 2.5) return 150;
    return 0;
}
function endGameFinal() {
    stopTimer();
    // сохраняем результат
    Storage.saveResult({
        name: playerName,
        score: totalScore,
        date: new Date().toLocaleString()
    });

    const overlay = document.createElement("div");
    overlay.classList.add("final-overlay");

    const modal = document.createElement("div");
    modal.classList.add("final-modal");

    if (totalScore >= 1000) {

        modal.classList.add("victory");
        modal.innerHTML = `
            <h2>🎉 Победа!</h2>
            <p>Вы набрали ${totalScore} баллов!</p>
            <p>Отличный результат!</p>
            <button id="toRating">В рейтинг</button>
            <button id="toMenu">В меню</button>
        `;

    } else {

        modal.classList.add("lose");
        modal.innerHTML = `
            <h2>😢 Проигрыш</h2>
            <p>Вы набрали ${totalScore} баллов.</p>
            <p>Попробуйте ещё раз!</p>
            <button id="restart">Начать заново</button>
            <button id="toMenu">В меню</button>
        `;
    }

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    //Кнопки
    if (totalScore >= 1000) {
        document.getElementById("toRating").onclick = () => {
            window.location.href = "rating.html";
        };
    } else {
        document.getElementById("restart").onclick = () => {
            Storage.clearCurrentScore();
            window.location.href = "index.html";
        };
    }

    document.getElementById("toMenu").onclick = () => {
        window.location.href = "menu.html";
    };

    Storage.clearCurrentScore();
}
function finishLevelEarly() {

    stopTimer();

    let progress = Storage.getProgress();

    if (currentLevel === "easy") {

        if (levelScore >= 150) {
            progress.easyPassed = true;
            Storage.saveProgress(progress);
        }

        window.location.href = "menu.html";
    }
    else if (currentLevel === "medium") {

        if (levelScore >= 270) {
            progress.mediumPassed = true;
            Storage.saveProgress(progress);
        }

        window.location.href = "menu.html";
    }
    else if (currentLevel === "hard") {

        if (levelScore >= 450) {
            progress.hardPassed = true;
            Storage.saveProgress(progress);
        }

        window.location.href = "menu.html";
    }
}
//Запуск игры из меню

const selected = localStorage.getItem("selectedLevel");

if (selected === "easy") {

    // новая игровая сессия
    totalScore = 0;
    Storage.saveCurrentScore(0);
    scoreInfo.textContent = "Счёт: " + totalScore;

    startEasyLevel();
}
else if (selected === "medium") {

    totalScore = Storage.getCurrentScore();
    scoreInfo.textContent = "Счёт: " + totalScore;

    startMediumLevel();
}
else if (selected === "hard") {

    totalScore = Storage.getCurrentScore();
    scoreInfo.textContent = "Счёт: " + totalScore;

    startHardLevel();
}
else {

    totalScore = 0;
    Storage.saveCurrentScore(0);
    scoreInfo.textContent = "Счёт: " + totalScore;

    startEasyLevel();
}