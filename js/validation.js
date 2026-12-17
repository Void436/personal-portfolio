const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const fields = form.querySelectorAll("[required]");
const requiredMessages = {
    name: "Enter your full name.",
    email: "Enter your email address.",
    subject: "Add a subject.",
    message: "Write a message."
};

form.noValidate = true;

function validateField(field) {
    const value = field.value.trim();
    const error = document.getElementById(field.id + "-error");
    let message = "";

    if (value === "") {
        message = requiredMessages[field.name];
    } else if (field.type === "email") {
        const [local, domain] = value.split("@");
        if (field.validity.typeMismatch || !domain || !domain.includes(".") ||
            local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
            message = "Use an address like name@example.com.";
        }
    }

    error.textContent = message;
    field.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let firstError = null;
    for (const field of fields) {
        const valid = validateField(field);
        if (!valid && !firstError) {
            firstError = field;
        }
    }

    if (firstError) {
        formStatus.textContent = "Check the highlighted fields.";
        firstError.focus();
    } else {
        formStatus.textContent = "All fields passed the check.";
    }
});

form.addEventListener("input", function (event) {
    formStatus.textContent = "";
    if (event.target.hasAttribute("aria-invalid")) {
        validateField(event.target);
    }
});
