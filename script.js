const game = document.getElementById("game");
const player = document.getElementById("player");
const score = document.getElementById('scoreboard');

let playerX = window.innerWidth / 2;
let points = 0;

let normal = setInterval(() => spawnItem("item"), 1000);
let special = setInterval(() => spawnItem("special"), 10_000);
let evil = setInterval(() => spawnItem("evil"), 10_000);


game.addEventListener("touchmove", (event) => {
    playerX = event.touches[0].clientX;

    const maxX = game.offsetWidth - player.offsetWidth;
    let x = playerX - player.offsetWidth / 2;

    if (x < 0) x = 0;
    if (x > maxX) x = maxX;

    player.style.left = x + "px";
});

updatePoints();



function spawnItem(type) {
    const item = document.createElement("div");
    item.classList.add(type);
    item.style.left = Math.random() * (game.offsetWidth - 50) + "px";
    item.style.top = "-50px";
    game.appendChild(item);
    moveItem(item, type);
}

function moveItem(item, type) {
    let y = -50;

    const interval = setInterval(() => {
        y += 5;
        item.style.top = y + "px";

        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if (
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ) {
            item.remove();
            clearInterval(interval);
            gainPoints(type);
        }

        if (y > game.offsetHeight) {
            item.remove();
            clearInterval(interval);
        }
    }, 20);
}

function gainPoints(type) {
    switch(type) {
        case "evil":
            points -= 5;
            break;
        case "special":
            points += 5;
            break;
        default:
            points++;
            break;
    }

    updatePoints();
}

function updatePoints() {
    score.innerHTML = points;
}