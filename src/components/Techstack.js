import React from "react";
import "../styles/Techstack.css";
import { TECH_STACK_CATEGORIES } from "../data/portfolioData";

const Techstack = () => {
  return (
    <section id="tech-stack" aria-labelledby="tech-stack-heading" className="section-block">
      <div className="container">
        <h2
          id="tech-stack-heading"
          className="section-title"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          Tech Stack
        </h2>
        <p
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          Core technologies, frameworks, and engineering workflows I work with
        </p>

        <div className="row g-4">
          {TECH_STACK_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="col-lg-6"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <div className="portfolio-card tech-category-card p-4 h-100">
                <h3 className="tech-category-title">{category.title}</h3>
                <p className="tech-category-desc">{category.description}</p>
                <div className="tech-items-grid">
                  {category.items.map((item) => (
                    <div key={`${category.id}-${item.name}`} className="tech-chip">
                      {item.icon && (
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="tech-chip-icon"
                        />
                      )}
                      <span className="tech-chip-name">{item.name}</span>
                      {item.level && (
                        <span className="tech-chip-level">{item.level}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Techstack;
