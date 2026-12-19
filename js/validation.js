const form = document.getElementById("form");
const formStatus = document.getElementById("status");
const fields = form.querySelectorAll("input, textarea");

function validateField(field) {

    let message = "";

    if (field.value.trim() === "") {

        message = "This field is required.";

    } else if (field.type === "email" && (field.validity.typeMismatch || !field.value.includes("."))) {

        message = "Enter a valid email.";

    }

    document.getElementById(field.id + "Error").textContent = message;

    if (message !== "") {

        field.classList.add("invalid");
        return false;

    } else {

        field.classList.remove("invalid");
        return true;

    }

}


form.addEventListener("submit", function (event) {

    event.preventDefault();
    let valid = true;

    for (let i = 0; i < fields.length; i++) {

        if (!validateField(fields[i])) {

            valid = false;

        }

    }

    if (valid) {

        formStatus.textContent = "All fields passed the check. No message was sent.";

    } else {

        formStatus.textContent = "Check the highlighted fields.";

    }

});
