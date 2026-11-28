
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "SS Railing Work",
    category: "Railing",
    description: "Stainless steel railing fabrication and finishing.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
  },
  {
    id: 2,
    title: "SS Staircase Design",
    category: "Staircase",
    description: "Modern staircase design with stainless steel details.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
  },
  {
    id: 3,
    title: "Metal Fabrication",
    category: "Custom Work",
    description: "Custom metal fabrication for project requirements.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900"
  },
  {
    id: 4,
    title: "SS Interior Work",
    category: "Interior",
    description: "Stainless steel elements for interior applications.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"
  }
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Railing", "Staircase", "Custom Work", "Interior"];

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
            concepts and project gallery.
          </p>
        </div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? "filter-btn active" : "filter-btn"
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
                />

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-arrow">View Project ↗</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
