const STORAGE_PREFIX = "reactionGame_";
const Storage = {

    getPlayer() {
        try {
            return localStorage.getItem(STORAGE_PREFIX + "player");
        } catch {
            return null;
        }
    },

    savePlayer(name) {
        try {
            localStorage.setItem(STORAGE_PREFIX + "player", name);
        } catch {}
    },

    //прогресс
    getProgress() {
        try {
            const player = this.getPlayer();
            if (!player) return this.defaultProgress();
    
            //открытие всех уровней для проверки
            if (player.trim().toLowerCase() === "елена викторовна") {
                return {
                    easyPassed: true,
                    mediumPassed: true,
                    hardPassed: true
                };
            }
    
            const data = localStorage.getItem(
                STORAGE_PREFIX + "progress_" + player
            );
    
            return data ? JSON.parse(data) : this.defaultProgress();
        } catch {
            return this.defaultProgress();
        }
    },

    saveProgress(progress) {
        try {
            const player = this.getPlayer();
            if (!player) return;

            localStorage.setItem(
                STORAGE_PREFIX + "progress_" + player,
                JSON.stringify(progress)
            );
        } catch {}
    },

    defaultProgress() {
        return {
            easyPassed: false,
            mediumPassed: false,
            hardPassed: false
        };
    },

    //текущий счет
    getCurrentScore() {
        try {
            const player = this.getPlayer();
            if (!player) return 0;

            return parseInt(
                localStorage.getItem(
                    STORAGE_PREFIX + "currentScore_" + player
                )
            ) || 0;
        } catch {
            return 0;
        }
    },

    saveCurrentScore(score) {
        try {
            const player = this.getPlayer();
            if (!player) return;

            localStorage.setItem(
                STORAGE_PREFIX + "currentScore_" + player,
                score
            );
        } catch {}
    },

    clearCurrentScore() {
        try {
            const player = this.getPlayer();
            if (!player) return;

            localStorage.removeItem(
                STORAGE_PREFIX + "currentScore_" + player
            );
        } catch {}
    },
    

    //рейтинг
    saveResult(result) {
        try {
            let results = JSON.parse(
                localStorage.getItem(STORAGE_PREFIX + "results")
            ) || [];

            results.push(result);

            localStorage.setItem(
                STORAGE_PREFIX + "results",
                JSON.stringify(results)
            );
        } catch {}
    },

    getResults() {
        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_PREFIX + "results")
            ) || [];
        } catch {
            return [];
        }
    },
    clearRating() {
        try {
            localStorage.removeItem(STORAGE_PREFIX + "results");
        } catch {}
    }
};
