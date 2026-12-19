function showProjectDetails() {

    const descriptions = document.querySelectorAll(".project-details");
    const button = document.getElementById("detailsBtn");

    for (let i = 0; i < descriptions.length; i++) {

        descriptions[i].hidden = !descriptions[i].hidden;

    }

    if (descriptions[0].hidden) {

        button.textContent = "Show project details";

    } else {

        button.textContent = "Hide project details";

    }

}
