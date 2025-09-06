const BASE_URL = "https://api.github.com/users";
const USERNAME = "alenj0x1";
const REPOSITORIES_PER_PAGE = 100;

document.addEventListener("DOMContentLoaded", () => {
  getProfile();
  getAllRepos();
});

function getProfile() {
  fetch(`${BASE_URL}/${USERNAME}`)
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("github-profile-picture").src = data.avatar_url;

      document.querySelectorAll(".github-profile-name").forEach((elem) => {
        elem.textContent = data.name;
      });

      document.getElementById("about-me-username").textContent = data.login;
      document.getElementById("about-me-bio").textContent = data.bio;
    });
}

function getAllRepos() {
  fetch(`${BASE_URL}/${USERNAME}/repos?per_page=${REPOSITORIES_PER_PAGE}`)
    .then((res) => res.json())
    .then((data) => {
      const projectsContainer = document.getElementById("projects-container");

      data.forEach((repo) => {
        const repoElement = document.createElement("article");
        repoElement.classList.add("project");

        repoElement.innerHTML = `
            <header class="project-header">
              <span class="project-name">${repo.name}</span>
              <span class="project-description">${
                repo.description ?? "Sin descripción."
              }</span>
            </header>

            <ul class="project-topics">
              ${repo.topics
                .map((topic) => {
                  return `<li class="project-topic ${getTopic(topic)}">
                <span>${topic}</span>
              </li>`;
                })
                .join("")}
            </ul>

            <section class="project-actions">
              <a href="https://github.com/alenj0x1/${
                repo.name
              }" target="_blank">
                <button class="btn btn-primary">Ir al repositorio</button>
              </a>
            </section>
        `;

        projectsContainer.append(repoElement);
      });
    });
}

function getTopic(topic) {
  if (topic == "angular") {
    return "topic-angular";
  }

  if (topic == "netcore") {
    return "topic-netcore";
  }

  if (topic == "css") {
    return "topic-css";
  }

  return "topic-default";
}
