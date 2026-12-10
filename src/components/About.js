import React from "react";
import "../styles/About.css";
import { PROFILE } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-block">
      <div className="container">
        <h2
          id="about-heading"
          className="section-title"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          About Me
        </h2>
        <p
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          Engineering background, education, and target full-stack roles
        </p>

        <div className="row g-4 align-items-stretch">
          <div
            className="col-lg-6"
            data-aos="fade-up"
            data-aos-duration="700"
          >
            <div className="portfolio-card p-4 h-100">
              <h3 className="about-card-heading">Engineering Profile</h3>
              <p className="about-para">{PROFILE.summary}</p>
              <div className="about-highlights">
                <span className="tech-pill">2+ Years Experience</span>
                <span className="tech-pill">Java &amp; Spring Boot</span>
                <span className="tech-pill">React.js &amp; PostgreSQL</span>
                <span className="tech-pill">SDD &amp; MCP</span>
              </div>
            </div>
          </div>

          <div
            className="col-lg-6"
            data-aos="fade-up"
            data-aos-duration="700"
          >
            <div className="portfolio-card p-4 h-100">
              <h3 className="about-card-heading">Profile &amp; Education</h3>
              <table className="about-table">
                <tbody>
                  <tr>
                    <th scope="row" className="about-question">
                      Name
                    </th>
                    <td className="about-answer">{PROFILE.name}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="about-question">
                      Location
                    </th>
                    <td className="about-answer">{PROFILE.location}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="about-question">
                      Target Roles
                    </th>
                    <td className="about-answer">{PROFILE.targetRoles}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="about-question">
                      Degree
                    </th>
                    <td className="about-answer">
                      {PROFILE.education.degree}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="about-question">
                      College
                    </th>
                    <td className="about-answer">
                      {PROFILE.education.institution} ({PROFILE.education.period})
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="about-question">
                      CGPA
                    </th>
                    <td className="about-answer">{PROFILE.education.cgpa}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="about-question">
                      Email
                    </th>
                    <td className="about-answer">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="about-email-link"
                      >
                        {PROFILE.email}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
