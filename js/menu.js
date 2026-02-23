const playerName = Storage.getPlayer();

if (!playerName) {
    window.location.href = "index.html";
}

const menuPlayer = document.getElementById("menuPlayer");
const currentScore = Storage.getCurrentScore();

menuPlayer.textContent = "Игрок: " + playerName + " | Счёт: " + currentScore;

let progress = Storage.getProgress();
// если прогресс пустой — создаём по умолчанию
if (!progress) {
    progress = {
        easyPassed: false,
        mediumPassed: false,
        hardPassed: false
    };
    Storage.saveProgress(progress);
}

const scoreElement = document.getElementById("menuScore");

if (scoreElement) {
    scoreElement.textContent = Storage.getCurrentScore();
}

const easyCard = document.getElementById("easyCard");
const mediumCard = document.getElementById("mediumCard");
const hardCard = document.getElementById("hardCard");


//блокировка среднего и сложного
if (!progress.easyPassed) {
    mediumCard.classList.add("locked");
}
if (!progress.mediumPassed) {
    hardCard.classList.add("locked");
}

easyCard.addEventListener("click", () => {
    localStorage.setItem("selectedLevel", "easy");
    window.location.href = "game.html";
});

mediumCard.addEventListener("click", () => {

    if (!progress.easyPassed) return;

    localStorage.setItem("selectedLevel", "medium");
    window.location.href = "game.html";
});

hardCard.addEventListener("click", () => {

    if (!progress.mediumPassed) return;

    localStorage.setItem("selectedLevel", "hard");
    window.location.href = "game.html";
});


//Правила

const modal = document.getElementById("rulesModal");
const closeBtn = document.getElementById("closeModal");

function showRules() {
    modal.style.display = "block";
}

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
//выход

logoutBtn.addEventListener("click", () => {

    Storage.clearCurrentScore();
    localStorage.removeItem("reactionGame_player");

    window.location.href = "index.html";
});
