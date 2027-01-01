// Rendering module: builds the project cards from the data module and
// injects them into #project-grid. Cards are created with DOM APIs and
// textContent (never innerHTML with data), so project text cannot inject
// markup. Imports the named `projects` export from data.js.
import { projects } from "./data.js";

export function renderProjects(container) {
    if (!container) return;

    container.textContent = "";

    projects.forEach((project, index) => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.style.animationDelay = `${index * 0.07}s`;

        const image = document.createElement("img");
        image.className = "project-thumb";
        image.src = project.image;
        image.alt = project.alt;
        image.width = 400;
        image.height = 225;
        image.loading = "lazy";

        const body = document.createElement("div");
        body.className = "project-body";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const techList = document.createElement("ul");
        techList.className = "tech-list";
        project.technologies.forEach((tech) => {
            const item = document.createElement("li");
            item.textContent = tech;
            techList.append(item);
        });

        const link = document.createElement("a");
        link.className = "project-link";
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = project.linkLabel || "View project";
        link.setAttribute("aria-label", `${project.title} — ${link.textContent}`);

        body.append(title, description, techList, link);
        card.append(image, body);
        container.append(card);
    });
}
