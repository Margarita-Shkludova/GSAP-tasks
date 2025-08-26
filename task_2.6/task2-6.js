const gameBotFunction = function () {
    const getGreetingMessage = function () {
        return "Привет! Угадай число от 1 до 100, которое я загадал";
    }
    function randomNumber(min, max) {
        let random = min - 0.5 + Math.random() * (max - min + 1);
        return Math.round(random);
    }

    let mysteryNumber = randomNumber(1, 100);

    const checkIsNumber = function (value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    }

    return function startGame() {
        let tries = 3;
        alert(getGreetingMessage());
        while (tries > 0) {
            let answerNumber = prompt("Введите число от 1 до 100. Осталось попыток: " + tries);
            if (answerNumber === null) {
                alert("Игра окончена");
                return;
            }

            while (!checkIsNumber(answerNumber) || answerNumber.trim() === '' || answerNumber < 1 || answerNumber > 100) {
                alert("Введите корректное число от 1 до 100");
                answerNumber = prompt("Введите число от 1 до 100. Осталось попыток: " + tries);
                if (answerNumber === null) {
                    alert("Игра окончена");
                    return;
                }
            }
            answerNumber = Number(answerNumber);

            if (answerNumber > mysteryNumber) {
                alert("Загаданное число меньше");
            } else if (answerNumber < mysteryNumber) {
                alert("Загаданное число больше");
            } else {
                const newGame = confirm("Поздравляю! Вы угадали число " + mysteryNumber + "! Хотите сыграть еще раз?");
                if (newGame) {
                    mysteryNumber = randomNumber(1, 100);
                    tries = 3;
                    continue;
                } else {
                    alert("Спасибо за игру! Загаданное число было " + mysteryNumber);
                    return;
                }
            }
            tries--;
        }
        const tryNewGame = confirm("Попробовать еще раз?");
        if (tryNewGame) {
            mysteryNumber = randomNumber(1, 100);
            startGame();
        } else {
            alert("Спасибо за игру!");
        }
    }
}

let game = gameBotFunction();
game();