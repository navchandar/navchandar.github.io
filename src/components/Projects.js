import React from "react";
import "./Projects.css";

let repoStats = {};
try {
  repoStats = require("../data/repoStats.json");
} catch (err) {
  console.warn("⚠️ repoStats.json not found, using empty data.");
}

const projects = [
  {
    title: "Look Like Scanned",
    description:
      "Python based CLI tool to turn any image/ PDF into a “scanned” format",
    link: "https://navchandar.github.io/look-like-scanned/",
    repo: "navchandar/look-like-scanned",
  },
  {
    title: "Random Name Generator",
    description:
      "Python data provider module. Useful for testing with random data",
    link: "https://navchandar.github.io/Python-Random-Name-Generator/",
    repo: "navchandar/Python-Random-Name-Generator",
  },
  {
    title: "Naukri Updater",
    description:
      "Automatically update your Naukri profiles daily using Selenium based script",
    link: "https://github.com/navchandar/Naukri/?tab=readme-ov-file#daily-naukri-update/",
    repo: "navchandar/Naukri",
  },
  {
    title: "Civic Media Scout",
    description:
      "Web app to curate publicly available contact information from official govt websites",
    link: "https://navchandar.github.io/civic-media-scout/",
    repo: "navchandar/civic-media-scout",
  },
  {
    title: "Persistent Containers",
    description: "Mozilla Firefox extension to make containers persistent and sticky",
    link: "https://navchandar.github.io/persistent-containers/",
    repo: "navchandar/persistent-containers",
  },
  {
    title: "Smart Tab Renamer",
    description:
      "Browser extension to automatically rename browser tabs using custom rules with title enforcement",
    link: "https://github.com/navchandar/smart-tab-renamer/",
    repo: "navchandar/smart-tab-renamer",
  },
  {
    title: "Token Copier",
    description:
      "Browser extension to copy your application's bearer token to the clipboard and use it any API tool",
    link: "https://github.com/navchandar/token-copier/",
    repo: "navchandar/token-copier",
  },
  {
    title: "Laboratory",
    description:
      "Multiple tools, creative experiments and interactive web apps and games for fun and learning",
    link: "https://github.com/navchandar/lab?tab=readme-ov-file#project-index:~:text=Project%20Index",
    repo: "navchandar/lab",
  },
];

function ProjectCard({ project, stats }) {
  return (
    <div className="project-card">
      <h4>
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          {project.title}
        </a>
      </h4>
      <p>{project.description}</p>
      <div className="repo-stats">
        <span className="badge stars" title={`GitHub Stars: ${stats.stars}`}>
          <span className="star-icon">⭐</span> {stats.stars}
        </span>
        <span className="badge forks" title={`GitHub Forks: ${stats.forks}`}>
          <span className="fork-icon">⑂</span> {stats.forks}
        </span>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div className="projects">
      <h3>Featured Projects</h3>
      <div className="project-list">
        {projects.map((project, index) => {
          const stats = repoStats[project.repo] || { stars: "-", forks: "-" };
          return <ProjectCard key={index} project={project} stats={stats} />;
        })}
      </div>
    </div>
  );
}

export default Projects;

