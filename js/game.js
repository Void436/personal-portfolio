const directions = document.querySelectorAll(".board button");
const start = document.getElementById("start");
const message = document.getElementById("message");

function showDirection() {
    const index = Math.floor(Math.random() * directions.length);
    const direction = directions[index];

    start.disabled = true;
    direction.classList.add("lit");
    message.textContent = direction.textContent;

    setTimeout(function () {
        direction.classList.remove("lit");
        message.textContent = "Press Start for another direction.";
        start.disabled = false;
    }, 800);
}

start.addEventListener("click", showDirection);
