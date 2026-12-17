const search = document.getElementById("search");
const technology = document.getElementById("technology");
const projectCount = document.getElementById("project-count");

class Project {
    constructor(card) {
        this.card = card;
        this.title = Project.normalize(card.querySelector("h2").textContent);
        this.tools = card.querySelector("small").textContent.split(", ");
    }

    static normalize(text) {
        return text.trim().toLowerCase();
    }

    matches(query, tool) {
        return this.title.includes(query) && (tool === "" || this.tools.includes(tool));
    }
}

const cards = document.querySelectorAll(".projects article");
const projects = Array.from(cards, card => new Project(card));

function filterProjects() {
    const query = Project.normalize(search.value);
    let matches = 0;
    let index = 0;

    while (index < projects.length) {
        const project = projects[index];
        project.card.hidden = !project.matches(query, technology.value);
        if (!project.card.hidden) {
            matches++;
        }
        index++;
    }

    switch (matches) {
        case 0:
            projectCount.textContent = "No matching projects. Try a different title or technology.";
            break;
        case 1:
            projectCount.textContent = "1 project";
            break;
        default:
            projectCount.textContent = matches + " projects";
    }
}

technology.addEventListener("change", filterProjects);
search.addEventListener("input", filterProjects);
filterProjects();
