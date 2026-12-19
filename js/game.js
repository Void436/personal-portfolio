const board = document.getElementById("board");
const start = document.getElementById("start");
const message = document.getElementById("message");
const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");
const timeText = document.getElementById("time");
const colors = ["red", "green", "blue", "yellow"];

let pads = [];
let sequence = [];
let position = 0;
let score = 0;
let best = 0;
let elapsed = 0;
let timer;
let timeLoop;
let feedbackTimer;


function setupGame() {

    board.innerHTML = "";
    pads = [];

    for (let i = 0; i < colors.length; i++) {

        let pad = document.createElement("button");
        pad.id = colors[i];
        pad.disabled = true;
        pad.onclick = function () {

            choosePad(i);

        };

        board.appendChild(pad);
        pads.push(pad);

    }

}


function enablePads(enabled) {

    for (let i = 0; i < pads.length; i++) {

        pads[i].disabled = !enabled;

    }

}


function showStep(step) {

    if (step === sequence.length) {

        message.textContent = "Your turn";
        enablePads(true);
        return;

    }

    let pad = pads[sequence[step]];
    pad.classList.add("lit");
    message.textContent = pad.id;

    timer = setTimeout(function () {

        pad.classList.remove("lit");

        timer = setTimeout(function () {

            showStep(step + 1);

        }, 250);

    }, 550);

}


function nextRound() {

    enablePads(false);
    position = 0;
    sequence.push(Math.floor(Math.random() * colors.length));
    message.textContent = "Watch round " + sequence.length + " of 5";

    timer = setTimeout(function () {

        showStep(0);

    }, 700);

}


function startGame() {

    clearTimeout(timer);
    clearTimeout(feedbackTimer);
    clearInterval(timeLoop);

    setupGame();
    sequence = [];
    score = 0;
    elapsed = 0;
    scoreText.textContent = score;
    timeText.textContent = "0s";
    start.textContent = "Restart";

    timeLoop = setInterval(function () {

        elapsed++;
        timeText.textContent = elapsed + "s";

    }, 1000);

    console.log("Game started");
    nextRound();

}


function endGame(result) {

    enablePads(false);
    clearInterval(timeLoop);
    message.textContent = result + " Score: " + score + "/5";
    start.textContent = "Play again";

}


function choosePad(index) {

    if (pads[index].disabled) {

        return;

    }

    clearTimeout(feedbackTimer);
    pads.forEach(pad => pad.classList.remove("lit"));
    pads[index].classList.add("lit");

    feedbackTimer = setTimeout(function () {

        pads[index].classList.remove("lit");

    }, 200);

    if (index !== sequence[position]) {

        endGame("Wrong pad!");
        return;

    }

    position++;

    if (position === sequence.length) {

        score++;
        scoreText.textContent = score;

        if (score > best) {

            best = score;
            bestText.textContent = best;

        }

        if (score === 5) {

            endGame("You win!");

        } else {

            nextRound();

        }

    } else {

        message.textContent = "Correct! " + position + "/" + sequence.length;

    }

}

start.addEventListener("click", startGame);

document.addEventListener("keydown", function (event) {

    let index = Number(event.key) - 1;

    if (!event.repeat && index >= 0 && index < pads.length && Number.isInteger(index)) {

        choosePad(index);

    }

});

setupGame();
