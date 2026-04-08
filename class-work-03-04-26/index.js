// 1. Калькулятор
function calculate() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const op = document.getElementById("operator").value;

    let result;

    switch (op) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': result = num2 !== 0 ? num1 / num2 : 'На 0 ділити не можна'; break;
        default: result = 'Некоректна операція';
    }

    document.getElementById("result").innerText = "Результат: " + result;
}

document.getElementById("calcBtn").addEventListener("click", calculate);

// 2
function compareNumbers() {
    const num1 = parseFloat(document.getElementById("compNum1").value);
    const num2 = parseFloat(document.getElementById("compNum2").value);


    let result;
    if (num1 > num2) {
        result = num1 + " більше за " + num2;
    } else if (num2 > num1) {
        result = num2 + " більше за " + num1;
    } else {
        result = "Числа рівні";
    }

    document.getElementById("compareResult").innerText = result
}


document.getElementById("compareBtn").addEventListener("click", compareNumbers);

// 3
function calculateDiscriminant() {
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        document.getElementById("discrResult").innerText = "Введіть всі числа";
        return;
    }

    const D = b * b - 4 * a * c;
    document.getElementById("discrResult").innerText = "Дискримінант: " + D;
}

document.getElementById("discrBtn").addEventListener("click", calculateDiscriminant);

// 4
let secretNumber = Math.floor(Math.random() * 100) + 1;
let guessAttempts = 0;

function guessNumber() {
    const guess = parseInt(document.getElementById("guessInput").value);
    guessAttempts++;
    let message = "";

    if (isNaN(guess)) {
        message = "Введіть число!";
    } else if (guess < secretNumber) {
        message = "Більше";
    } else if (guess > secretNumber) {
        message = "Менше";
    } else {
        message = "Вітаю! Ви вгадали число! | Спроби: " + guessAttempts;
        secretNumber = Math.floor(Math.random() * 100) + 1;
        guessAttempts = 0;
    }

    document.getElementById("guessResult").innerText = message;
}

document.getElementById("guessBtn").addEventListener("click", guessNumber);




// 5
let number = 0;

function add_number() {

    if (number < 100) {
        number++;
        document.getElementById("numberResult").innerText = number;
    } else {
        document.getElementById("numberResult").innerText = "Більше ніж 100";
    }
}

document.getElementById("addNumber").addEventListener("click", add_number)

// 6
let box = document.querySelector(".reaction-box");
let startButton = document.getElementById("Start_buttoon");
let resultText = document.getElementById("reaction_result");

let title = box.querySelector("h3");
let instructions = box.querySelector("p");

let a = 0;

function startGame() {
    title.style.display = "none";
    instructions.style.display = "none";
    startButton.style.display = "none";

    box.style.background = "red";
    resultText.textContent = "Чекай!";

    setTimeout(function() {
        box.style.background = "green";
        a = Date.now(); 
    }, Math.random() * 2000 + 1000);
}

function recordReaction() {
    if (a === 0) return;

    let reactionTime = Date.now() - a;
    resultText.textContent = "Результат: " + reactionTime + " ms";

    title.style.display = "";
    instructions.style.display = "";
    startButton.style.display = "";
    box.style.background = "";

    a = 0;
}

startButton.addEventListener("click", startGame);
box.addEventListener("click", recordReaction);