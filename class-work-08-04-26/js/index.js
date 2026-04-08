const btn = document.getElementById("black");
let theme = localStorage.getItem("theme");

if (theme === "dark") {
    document.body.classList.add("dark");
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// 2
const input = document.getElementById("a");
const btn1 = document.getElementById("add");
const list = document.getElementById("list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    list.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task;
        list.appendChild(li);
    });
}

btn1.addEventListener("click", () => {
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    showTasks();

});

showTasks();


// 3
const input1 = document.getElementById("b");
const btn3 = document.getElementById("c");
const mes = document.getElementById("d");
const atts = document.getElementById("att");
const bestt = document.getElementById("best");

let sec = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

let best = localStorage.getItem("bestScore");
bestt.textContent = best || "немає";

btn3.addEventListener("click", () => {

    let guess = Number(input1.value);
    attempts++;
    atts.textContent = attempts;

    if (guess > sec) {
        mes.textContent = "Менше!";
    }

    else if (guess < sec) {
        mes.textContent = "Більше!";
    }

    else {

        mes.textContent = "Ти вгадав!";

        if (!best || attempts < best) {
            localStorage.setItem("bestScore", attempts);
            bestt.textContent = attempts;
        }

    }

});