import React from "react";
import "../styles/Home.css";
import Myimg from "../images/my-image.jpeg";
import { TypeAnimation } from "react-type-animation";
import { PROFILE } from "../data/portfolioData";

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="col-lg-5 col-md-5 text-center"
          >
            <img
              className="avathar-img"
              src={Myimg}
              alt={PROFILE.name}
            />
          </div>
          <div className="col-lg-7 col-md-7 hero-copy">
            <span className="hero-badge">
              {PROFILE.location} · {PROFILE.experienceHighlight}
            </span>
            <h1 className="home-head">
              Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
            </h1>
            <p className="hero-role" aria-live="polite">
              <TypeAnimation
                sequence={[
                  "Java Full Stack Developer",
                  1800,
                  "Spring Boot & React.js Developer",
                  1800,
                  "PostgreSQL & Microservices Engineer",
                  1800,
                ]}
                speed={45}
                repeat={Infinity}
              />
            </p>
            <p className="hero-summary">
              Software Developer at IIT Madras building enterprise portals,
              workflow automation, and scalable full-stack applications with Core
              Java, Spring Boot, React.js, PostgreSQL, SDD, and MCP.
            </p>
            <div className="hero-actions">
              <a href="#workedproject" className="btn hero-btn-primary">
                View Worked Projects
              </a>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="btn hero-btn-secondary"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
