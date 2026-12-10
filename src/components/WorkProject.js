import React from "react";
import "../styles/Project.css";
import { WORK_PROJECTS } from "../data/portfolioData";

const WorkProject = () => {
  return (
    <section id="workedproject" aria-labelledby="workedproject-heading" className="section-block">
      <div className="container">
        <h2
          id="workedproject-heading"
          className="section-title"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          Worked Projects
        </h2>
        <p
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          Production institutional portals and Educational ERP modules delivered
          in my work
        </p>

        <div className="row g-4">
          {WORK_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="col-lg-6"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <article className="portfolio-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="work-meta-row">
                    <span className="work-org-badge">{project.organization}</span>
                    <span className="work-period-text">{project.period}</span>
                  </div>
                  <h3 className="card-title work-card-title">{project.title}</h3>
                  <ul className="work-points-list">
                    {project.points.map((point, index) => (
                      <li key={`${project.id}-pt-${index}`}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="stack-tag-row mt-3">
                  {project.stack.map((tech) => (
                    <span key={`${project.id}-${tech}`} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProject;
