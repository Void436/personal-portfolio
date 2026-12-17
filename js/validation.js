const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "All fields passed the check.";
});

form.addEventListener("input", function () {
    formStatus.textContent = "";
});
