const pads = document.querySelectorAll(".board button");
const start = document.getElementById("start");
const message = document.getElementById("message");
const score = document.getElementById("score");
const best = document.getElementById("best");
const rounds = 5;

let sequence = [];
let position = 0;
let bestScore = 0;
let timer;
let feedbackTimer;

function enablePads(enabled) {
    for (const pad of pads) {
        pad.disabled = !enabled;
    }
}

function showStep(step) {
    if (step === sequence.length) {
        message.textContent = "Your turn";
        enablePads(true);
        return;
    }

    const pad = pads[sequence[step]];
    pad.classList.add("lit");
    message.textContent = pad.getAttribute("aria-label");

    timer = setTimeout(function () {
        pad.classList.remove("lit");
        message.textContent = "Watch the pattern";
        timer = setTimeout(function () {
            showStep(step + 1);
        }, 220);
    }, 550);
}

function nextRound() {
    enablePads(false);
    position = 0;
    sequence.push(Math.floor(Math.random() * pads.length));
    message.textContent = "Watch round " + sequence.length + " of " + rounds;
    timer = setTimeout(function () {
        showStep(0);
    }, 850);
}

function startGame() {
    clearTimeout(timer);
    clearTimeout(feedbackTimer);
    for (const pad of pads) {
        pad.classList.remove("lit");
    }
    sequence = [];
    score.textContent = "0";
    start.textContent = "Restart";
    nextRound();
}

function endGame(result) {
    enablePads(false);
    message.textContent = result + " Score: " + score.textContent + "/" + rounds;
    start.textContent = "Play again";
}

function choosePad(index) {
    if (pads[index].disabled) {
        return;
    }

    clearTimeout(feedbackTimer);
    for (const pad of pads) {
        pad.classList.remove("lit");
    }
    pads[index].classList.add("lit");
    feedbackTimer = setTimeout(function () {
        pads[index].classList.remove("lit");
    }, 250);

    if (index !== sequence[position]) {
        endGame("Wrong pad!");
        return;
    }

    position++;
    if (position < sequence.length) {
        message.textContent = "Correct! " + position + " of " + sequence.length;
        return;
    }

    score.textContent = sequence.length;
    bestScore = Math.max(bestScore, sequence.length);
    best.textContent = bestScore;

    if (sequence.length === rounds) {
        endGame("You win!");
    } else {
        nextRound();
    }
}

start.addEventListener("click", startGame);

for (let i = 0; i < pads.length; i++) {
    pads[i].addEventListener("click", function () {
        choosePad(i);
    });
}

document.addEventListener("keydown", function (event) {
    const index = Number(event.key) - 1;
    if (!event.repeat && index >= 0 && index < pads.length) {
        choosePad(index);
    }
});
