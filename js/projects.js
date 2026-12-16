const search = document.getElementById("search");
const technology = document.getElementById("technology");
const projects = document.querySelectorAll(".projects article");
const noResults = document.getElementById("no-results");

function filterProjects() {
    const query = search.value.trim().toLowerCase();
    let matches = 0;

    for (const project of projects) {
        const title = project.querySelector("h2").textContent.toLowerCase();
        const tools = project.querySelector("small").textContent;
        project.hidden = !title.includes(query) || !tools.includes(technology.value);
        if (!project.hidden) {
            matches++;
        }
    }

    noResults.hidden = matches > 0;
}

technology.addEventListener("change", filterProjects);
search.addEventListener("input", filterProjects);
filterProjects();
