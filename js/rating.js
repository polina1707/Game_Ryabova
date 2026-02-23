document.addEventListener("DOMContentLoaded", function () {

    const ratingTable = document.getElementById("ratingTable");
    const finalResultBlock = document.getElementById("finalResult");
    const clearBtn = document.getElementById("clearRatingBtn");
    const backBtn = document.getElementById("backToMenu");

    let results = [];

    try {
        results = Storage.getResults() || [];
    } catch (error) {
        console.error("Ошибка чтения localStorage:", error);
        results = [];
    }

    if (!results.length) {
        if (finalResultBlock) {
            finalResultBlock.innerHTML = "<p>Нет результатов</p>";
        }
        return;
    }

    // Последний результат
    const lastResult = results[results.length - 1];

    if (finalResultBlock) {

        let resultMessage = "";

        if (lastResult.score >= 1000) {
            resultMessage = `
                <h2 style="color: green;">🎉 ПОБЕДА!</h2>
                <p>Вы набрали ${lastResult.score} баллов.</p>
                <p>Отличный результат!</p>
            `;
        } else {
            resultMessage = `
                <h2 style="color: red;">Игра завершена</h2>
                <p>Вы набрали ${lastResult.score} баллов.</p>
                <p>Для победы нужно минимум 1000 баллов.</p>
            `;
        }

        finalResultBlock.innerHTML = resultMessage;
    }

    // Сортировка по убыванию
    results.sort((a, b) => b.score - a.score);

    if (ratingTable) {

        ratingTable.innerHTML = `
            <tr>
                <th>Место</th>
                <th>Имя</th>
                <th>Баллы</th>
                <th>Дата</th>
            </tr>
        `;

        results.forEach((player, index) => {
            ratingTable.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${player.name}</td>
                    <td>${player.score}</td>
                    <td>${player.date || "-"}</td>
                </tr>
            `;
        });
    }

    // Очистка рейтинга
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {

            if (confirm("Вы уверены, что хотите очистить рейтинг?")) {

                Storage.clearRating();

                if (ratingTable) ratingTable.innerHTML = "";
                if (finalResultBlock) finalResultBlock.innerHTML = "<p>Рейтинг очищен</p>";
            }
        });
    }

});