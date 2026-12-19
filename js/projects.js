const search = document.getElementById("search");
const projectType = document.getElementById("type");
const projectCount = document.getElementById("count");

class Project {

    constructor(card) {

        this.card = card;
        this.title = card.querySelector("h2").textContent;
        this.type = "coursework";

    }

    static normalize(text) {

        return text.toLowerCase().trim();

    }

    matches(query, type) {

        return Project.normalize(this.title).includes(query) && (type === "" || this.type === type);

    }

}

class VideoProject extends Project {

    constructor(card) {

        super(card);
        this.type = "showcase";

    }

}

const cards = document.querySelectorAll(".projects article");
const projects = [];

for (let i = 0; i < cards.length; i++) {

    if (cards[i].classList.contains("video-project")) {

        projects.push(new VideoProject(cards[i]));

    } else {

        projects.push(new Project(cards[i]));

    }

}


function filterProjects() {

    let query = Project.normalize(search.value);
    let matches = 0;
    let i = 0;

    while (i < projects.length) {

        let project = projects[i];
        project.card.hidden = !project.matches(query, projectType.value);

        if (!project.card.hidden) {

            matches++;

        }

        i++;

    }

    switch (matches) {

        case 0:
            projectCount.textContent = "No matching projects.";
            break;
        case 1:
            projectCount.textContent = "1 project";
            break;
        default:
            projectCount.textContent = matches + " projects";

    }

}

projectType.addEventListener("change", filterProjects);
search.addEventListener("input", filterProjects);
filterProjects();
