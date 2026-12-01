
import { useState } from "react";

import roofing1 from "../assets/images/roo2.jpg";
import roofing2 from "../assets/images/roof1.jpg";
import roofing3 from "../assets/images/roof3.jpg";

import staircase1 from "../assets/images/Stair1.jpg";
import staircase2 from "../assets/images/stair2.jpg";

import custom1 from "../assets/images/bar2.jpg";
import custom2 from "../assets/images/bar1.jpg";

import solar1 from "../assets/images/solar1.jpg";
import solar2 from "../assets/images/solar2.jpg";
const projects = [
  {
    id: 1,
    title: "SS Roofing Work 1",
    category: "Roofing",
    description: "Stainless steel roofing fabrication.",
    image: roofing1
  },
  {
    id: 2,
    title: "SS Roofing Work 2",
    category: "Roofing",
    description: "Custom stainless steel roofing work.",
    image: roofing2
  },
  {
    id: 3,
    title: "SS Roofing Work 3",
    category: "Roofing",
    description: "Roofing fabrication and finishing.",
    image: roofing3
  },
  {
    id: 4,
    title: "SS Staircase 1",
    category: "Staircase",
    description: "Modern stainless steel staircase.",
    image: staircase1
  },
  {
    id: 5,
    title: "SS Staircase 2",
    category: "Staircase",
    description: "Custom staircase fabrication.",
    image: staircase2
  },
  {
    id: 6,
    title: "Metal Fabrication 1",
    category: "Custom Work",
    description: "Custom metal fabrication work.",
    image: custom1
  },
  {
    id: 7,
    title: "Metal Fabrication 2",
    category: "Custom Work",
    description: "Precision metal fabrication.",
    image: custom2
  },
  {
    id: 8,
    title: "Solar Work 1",
    category: "Solar Works",
    description: "Solar installation-related fabrication work.",
    image: solar1
  },
  {
    id: 9,
    title: "Solar Work 2",
    category: "Solar Works",
    description: "Solar structure fabrication work.",
    image: solar2
  }
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Roofing",
    "Staircase",
    "Custom Work",
    "Solar Works"
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="projects-section" id="projects">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">OUR PORTFOLIO</span>
          <h2>
            Our Recent <span>Works</span>
          </h2>
          <p>
            Explore our stainless steel fabrication
            projects and completed works.
          </p>
        </div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.id}>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p>No projects available in this category.</p>
        )}

      </div>
    </section>
  );
}

export default Projects;
