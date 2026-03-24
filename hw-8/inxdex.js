//1
const images = [
    "images/app.png",
    "images/sec2-1.png",
    "images/sec3-2.png"
];

const img = document.getElementById("img");
const btn = document.getElementById("randomBtn");

function setRandomImage() {
    const randomImage = images[Math.floor(Math.random() * images.length)];
    img.src = randomImage;

    const width = Math.floor(Math.random() * 300) + 100;
    const height = Math.floor(Math.random() * 300) + 100;

    img.style.width = width + "px";
    img.style.height = height + "px";
}

setRandomImage();
btn.onclick = setRandomImage;

//2
document.getElementById("clearBtn").onclick = () => {
    document.getElementById("box").innerHTML = "";
};

//3
const list = document.getElementById("list");
const items = ["Яблуко", "Банан", "Апельсин"];

items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
});


// 4
const text = document.getElementById("text");

text.style.color = "white";
text.style.backgroundColor = "green";


// 5️
document.getElementById("addNewsBtn").onclick = () => {
    const textValue = document.getElementById("newsText").value;
    const feed = document.getElementById("newsFeed");

    const news = document.createElement("div");

    const img = document.createElement("img");
    img.src = "images/app.png";

    const p = document.createElement("p");
    p.textContent = textValue;

    news.appendChild(img);
    news.appendChild(p);

    news.onclick = () => news.remove();
    
    feed.prepend(news);
};