import React from "react";
import { EXPERIENCE_ITEMS } from "../data/portfolioData";
import "../styles/Project.css";

const Experience = () => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-block">
      <div className="container">
        <h2
          id="experience-heading"
          className="section-title"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          Work Experience
        </h2>
        <p
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          2+ years of production full-stack engineering across institutional and
          enterprise systems
        </p>

        <div className="experience-timeline">
          {EXPERIENCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="portfolio-card experience-card p-4"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <div className="experience-header">
                <div>
                  <h3 className="experience-role">{item.role}</h3>
                  <p className="experience-org">
                    {item.organization} · {item.location}
                  </p>
                </div>
                <div className="experience-meta">
                  <span className="experience-period">{item.period}</span>
                  {item.current && (
                    <span className="current-badge">Current</span>
                  )}
                </div>
              </div>

              <ul className="experience-list">
                {item.highlights.map((point, index) => (
                  <li key={`${item.id}-pt-${index}`}>{point}</li>
                ))}
              </ul>

              <div className="stack-tag-row">
                {item.stack.map((tech) => (
                  <span key={`${item.id}-${tech}`} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
