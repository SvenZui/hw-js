// 1 завдання
const button = document.getElementById("button")
const text = document.getElementById("text")
let count = 0;

button.addEventListener('click', function(){
    text.textContent = count++;
})

// 2 завдання
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
button.addEventListener('click', function () {
    document.body.style.background = getRandomColor()
})

// 3 завдання
const text1 = document.getElementById("text2")

button.addEventListener('click', function(){
    if(text1.style.display === 'none'){
        text1.style.display = 'flex';
    }
    else{
        text1.style.display = 'none';
    }
})


// 4 завдання

// 5 завдання
const text12 = document.getElementById("text3")

document.addEventListener('mousemove',function(e){
    text12.textContent = `X: ${e.clientX}, Y: ${e.clientY}`;
})

// 6 завдання
const block = document.getElementById("block");

let x = 0;
let y = 0;
const ac = 10;

document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
        x += ac;
    } else if (e.key === "ArrowLeft") {
        x -= ac;
    } else if (e.key === "ArrowDown") {
        y += ac;
    } else if (e.key === "ArrowUp") {
        y -= ac;
    }

    block.style.left = x + "px";
    block.style.top = y + "px";
});



// 7 завдання
const button1 = document.getElementById("button23");
const input = document.getElementById("input23");
const error = document.getElementById("error");

button1.addEventListener('click', function () {
    if (input.value.trim() === "") {
        error.textContent = 'поле не може бути пустим'
    }
    else {
        error.textContent = "";
        alert("Введено: " + input.value);
    }
})

// 8 завдання
const a = document.getElementById("a");
const b = document.querySelectorAll(".b");

b.forEach(b => {
    b.addEventListener("click", function () {
        a.src = b.src;
    });
});