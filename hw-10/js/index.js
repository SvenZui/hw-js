// 1
let draft = document.getElementById("draft");

let saved = localStorage.getItem("draft");
if (saved) draft.value = saved;


draft.addEventListener("input", function () {
    if (draft.value === "") {
        localStorage.removeItem("draft");
    } else {
        localStorage.setItem("draft", draft.value);
    }
});

// 2
let items = document.querySelectorAll("#list li");
let last = document.getElementById("last");

let savedItem = localStorage.getItem("last");
if (savedItem) {
    last.textContent = "Останній: " + savedItem;
}

items.forEach(function (item) {
    item.addEventListener("click", function () {
        let name = item.dataset.id;
        localStorage.setItem("last", name);
        last.textContent = "Останній: " + name;
    });
});


// 3
let startBtn = document.getElementById("startTimer");
let timerText = document.getElementById("timer");

let duration = 60;

function updateTimer() {
    let start = localStorage.getItem("timerStart");

    if (!start) return;

    let now = Date.now();
    let diff = Math.floor((now - start) / 1000);
    let left = duration - diff;

    if (left <= 0) {
        timerText.textContent = "Час вийшов";
        localStorage.removeItem("timerStart");
    } else {
        timerText.textContent = "Залишилось: " + left + " сек";
    }
}

startBtn.addEventListener("click", function () {
    localStorage.setItem("timerStart", Date.now());
    updateTimer();
});

setInterval(updateTimer, 1000);

updateTimer();


// 4
let search = document.getElementById("search");
let historyList = document.getElementById("history");

let history = JSON.parse(localStorage.getItem("history")) || [];

function renderHistory() {
    historyList.innerHTML = "";
    history.slice(0, 5).forEach(function (item) {
        let li = document.createElement("li");
        li.textContent = item;
        historyList.appendChild(li);
    });
}

renderHistory();


search.addEventListener("change", function () {
    let value = search.value.trim();
    if (!value) return;

    history = history.filter(function (item) {
        return item !== value;
    });

    history.unshift(value);

    localStorage.setItem("history", JSON.stringify(history));
    renderHistory();

    search.value = "";
});