// 1. Темна тема
let darkBtn = document.getElementById("darkBtn");
let darkContent = document.getElementById("darkContent");
darkBtn.addEventListener("click", function() {
    if (darkContent.style.backgroundColor === "black") {
        darkContent.style.backgroundColor = "white";
        darkContent.style.color = "black";
    } else {
        darkContent.style.backgroundColor = "black";
        darkContent.style.color = "white";
    }
});

// 2. Калькулятор
let screen = document.getElementById("screen");
let numButtons = document.querySelectorAll(".numBtn, .opBtn");
let clear = document.getElementById("clear");
let equals = document.getElementById("equals");

numButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        screen.value = screen.value + btn.textContent;
    });
});

clear.addEventListener("click", function() {
    screen.value = "";
});

equals.addEventListener("click", function() {
    if (screen.value.indexOf("+") >= 0) {
        let parts = screen.value.split("+");
        screen.value = Number(parts[0]) + Number(parts[1]);
    } else if (screen.value.indexOf("-") >= 0) {
        let parts = screen.value.split("-");
        screen.value = Number(parts[0]) - Number(parts[1]);
    } else if (screen.value.indexOf("*") >= 0) {
        let parts = screen.value.split("*");
        screen.value = Number(parts[0]) * Number(parts[1]);
    } else if (screen.value.indexOf("/") >= 0) {
        let parts = screen.value.split("/");
        screen.value = Number(parts[0]) / Number(parts[1]);
    }
});

// 3. Форма
let form = document.getElementById("myForm");
let msg = document.getElementById("msg");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let val = document.getElementById("name").value;
    if (val.length < 3) {
        msg.textContent = "Мінімум 3 символи!";
    } else {
        msg.textContent = "Успішно!";
    }
});

// 4. Гра "Клікни швидше"
let startBtn = document.getElementById("start");
let clickBtn = document.getElementById("clickBtn");
let countSpan = document.getElementById("count");
let timeSpan = document.getElementById("time");

let clicks = 0;
let timer;

startBtn.addEventListener("click", function() {
    clicks = 0;
    countSpan.textContent = clicks;
    clickBtn.disabled = false;
    startBtn.disabled = true;
    let timeLeft = 5;
    timeSpan.textContent = timeLeft;

    timer = setInterval(function() {
        timeLeft = timeLeft - 1;
        timeSpan.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            clickBtn.disabled = true;
            startBtn.disabled = false;
            alert("Час вийшов! Кліки: " + clicks);
        }
    }, 1000);
});

clickBtn.addEventListener("click", function() {
    clicks = clicks + 1;
    countSpan.textContent = clicks;
});