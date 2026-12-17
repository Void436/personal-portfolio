const pads = document.querySelectorAll(".board button");
const start = document.getElementById("start");
const message = document.getElementById("message");

const sequence = [];
let timer;
let position = 0;

function enablePads(enabled) {
    for (const pad of pads) {
        pad.disabled = !enabled;
    }
}

function showStep(step) {
    if (step === sequence.length) {
        message.textContent = "Your turn";
        enablePads(true);
        start.disabled = false;
        start.textContent = "New pattern";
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

function playPattern() {
    clearTimeout(timer);
    enablePads(false);
    start.disabled = true;
    sequence.length = 0;
    position = 0;

    for (const pad of pads) {
        pad.classList.remove("lit");
    }
    for (let i = 0; i < 3; i++) {
        sequence.push(Math.floor(Math.random() * pads.length));
    }
    showStep(0);
}

function choosePad(index) {
    if (pads[index].disabled) {
        return;
    }

    clearTimeout(timer);
    for (const pad of pads) {
        pad.classList.remove("lit");
    }
    const selected = pads[index];
    selected.classList.add("lit");
    timer = setTimeout(function () {
        selected.classList.remove("lit");
    }, 250);

    if (index !== sequence[position]) {
        enablePads(false);
        message.textContent = "Wrong pad! You matched " + position + " of " + sequence.length;
        return;
    }

    position++;
    if (position === sequence.length) {
        enablePads(false);
        message.textContent = "Pattern complete!";
    } else {
        message.textContent = "Correct! " + position + " of " + sequence.length;
    }
}

start.addEventListener("click", playPattern);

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
