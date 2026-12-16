const search = document.getElementById("search");
const projects = document.querySelectorAll(".projects article");
const noResults = document.getElementById("no-results");

function filterProjects() {
    const query = search.value.trim().toLowerCase();
    let matches = 0;

    for (const project of projects) {
        const title = project.querySelector("h2").textContent.toLowerCase();
        project.hidden = !title.includes(query);
        if (!project.hidden) {
            matches++;
        }
    }

    noResults.hidden = matches > 0;
}

search.addEventListener("input", filterProjects);
filterProjects();
