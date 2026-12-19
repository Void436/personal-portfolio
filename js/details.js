function showDetails(id) {

    let details = document.getElementById(id);

    if (details.hidden) {

        details.hidden = false;

    } else {

        details.hidden = true;

    }

}


function filterSkills() {

    const selected = document.getElementById("category").value;
    const categories = document.querySelectorAll(".skill-category");

    for (let i = 0; i < categories.length; i++) {

        categories[i].hidden = selected !== "all" && selected !== categories[i].id;

    }

}
