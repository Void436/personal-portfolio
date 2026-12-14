const detailButtons = document.querySelectorAll(".details-button");

for (const button of detailButtons) {
    const details = document.getElementById(button.getAttribute("aria-controls"));

    button.addEventListener("click", function () {
        details.hidden = !details.hidden;
        button.setAttribute("aria-expanded", String(!details.hidden));
    });
}
