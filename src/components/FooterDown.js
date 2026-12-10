import React from "react";
import "../styles/Footer.css";
import Github from "../images/footer-git.png";
import Linkedin from "../images/linkedin-new.png";
import { PROFILE } from "../data/portfolioData";

const FooterDown = () => {
  return (
    <footer id="footer" className="portfolio-footer">
      <div className="container text-center">
        <h2 className="footer-head">Get in Touch</h2>
        <p className="footer-alert">
          Open to Java Full Stack, Spring Boot, and Full Stack Developer roles
          in {PROFILE.location}.
        </p>

        <div className="footer-links-row">
          <a
            href={PROFILE.linkedin}
            className="footer-social-link"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <img src={Linkedin} className="footer-img" alt="" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.github}
            className="footer-social-link"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <img src={Github} className="footer-img" alt="" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="footer-social-link"
            aria-label="Send email to Dinesh Ram"
          >
            <span>{PROFILE.email}</span>
          </a>
        </div>

        <p className="footer-text">
          Designed and developed by{" "}
          <span className="gradient-text fw-semibold">{PROFILE.name}</span>
        </p>
      </div>
    </footer>
  );
};

export default FooterDown;
