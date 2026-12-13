const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good morning! Welcome to my portfolio.";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon! Welcome to my portfolio.";
} else {
    greeting.textContent = "Good evening! Welcome to my portfolio.";
}

const introButton = document.getElementById("intro-button");
const extraIntro = document.getElementById("extra-intro");
extraIntro.hidden = true;
introButton.hidden = false;

introButton.addEventListener("click", function () {
    extraIntro.hidden = !extraIntro.hidden;
    introButton.setAttribute("aria-expanded", String(!extraIntro.hidden));
    introButton.textContent = extraIntro.hidden ? "Read more" : "Show less";
});
