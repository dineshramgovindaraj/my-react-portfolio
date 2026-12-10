import React, { useEffect, useRef, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import emailjs from "@emailjs/browser";
import { PROFILE } from "../data/portfolioData";
import "../styles/Navbar.css";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#tech-stack", label: "Tech Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#workedproject", label: "Worked Projects" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validateField = (name, value) => {
  const trimmed = value.trim();

  if (name === "from_name") {
    if (!trimmed) return "Please enter your name.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
    return "";
  }

  if (name === "from_email") {
    if (!trimmed) return "Please enter your email address.";
    const [localPart = "", domainPart = ""] = trimmed.split("@");
    const hasDoubleDots =
      trimmed.includes("..") ||
      localPart.startsWith(".") ||
      localPart.endsWith(".") ||
      domainPart.startsWith(".") ||
      domainPart.endsWith(".") ||
      domainPart.startsWith("-") ||
      domainPart.endsWith("-");
    if (!EMAIL_PATTERN.test(trimmed) || hasDoubleDots) {
      return "Please enter a valid email address (e.g., name@example.com).";
    }
    return "";
  }

  if (name === "message") {
    if (!trimmed) return "Please enter a message.";
    if (trimmed.length < 10) return "Message must be at least 10 characters.";
    return "";
  }

  return "";
};

const validateForm = (values) => ({
  from_name: validateField("from_name", values.from_name),
  from_email: validateField("from_email", values.from_email),
  message: validateField("message", values.message),
});

const INITIAL_VALUES = {
  from_name: "",
  from_email: "",
  message: "",
};

const INITIAL_TOUCHED = {
  from_name: false,
  from_email: false,
  message: false,
};

const Navbar = () => {
  const [showContact, setShowContact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [status, setStatus] = useState("idle");
  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [errors, setErrors] = useState({});

  const formRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  const handleOpenContact = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    setStatus("idle");
    setTouched(INITIAL_TOUCHED);
    setErrors({});
    setShowContact(true);
  };

  const handleCloseContact = () => {
    setShowContact(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
    }
    if (touched[name] || errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleInputBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validateForm(formValues);
    setTouched({ from_name: true, from_email: true, message: true });
    setErrors(validationErrors);

    const firstInvalidField = ["from_name", "from_email", "message"].find(
      (field) => Boolean(validationErrors[field])
    );
    if (firstInvalidField) {
      const invalidEl = formRef.current?.querySelector(
        `[name="${firstInvalidField}"]`
      );
      invalidEl?.focus();
      return;
    }

    setStatus("submitting");
    try {
      await emailjs.sendForm(
        "service_svn2lij",
        "template_jexzh1c",
        formRef.current,
        "-Fxoc4QKMaMf6lCEX"
      );
      setStatus("success");
      setFormValues(INITIAL_VALUES);
      setTouched(INITIAL_TOUCHED);
      setErrors({});
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <header id="navbar" ref={navRef}>
      <nav
        className="navbar navbar-expand-lg fixed-top portfolio-navbar"
        aria-label="Primary navigation"
      >
        <div className="container">
          <a
            className="navbar-brand portfolio-brand"
            href="#home"
            onClick={() => handleNavClick("#home")}
          >
            <span className="gradient-text fw-bold">{PROFILE.shortName}</span>
            <span className="brand-role-pill d-none d-sm-inline-block">
              Software Developer
            </span>
          </a>

          <button
            className={`navbar-toggler portfolio-toggler ${menuOpen ? "is-open" : ""
              }`}
            type="button"
            aria-controls="portfolioNavbar"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="toggler-bar" aria-hidden="true" />
            <span className="toggler-bar" aria-hidden="true" />
            <span className="toggler-bar" aria-hidden="true" />
          </button>

          <div
            className={`collapse navbar-collapse portfolio-nav-panel ${menuOpen ? "show" : ""
              }`}
            id="portfolioNavbar"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 mb-2 mb-lg-0">
              {NAV_LINKS.map((link) => (
                <li className="nav-item" key={link.href}>
                  <a
                    className={`nav-link nav-text ${activeHref === link.href ? "is-active" : ""
                      }`}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <a
                  className="nav-link nav-contact-cta"
                  href="#contact"
                  onClick={handleOpenContact}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Modal
        show={showContact}
        onHide={handleCloseContact}
        centered
        contentClassName="contact-modal-content"
      >
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title>Contact {PROFILE.shortName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form
            ref={formRef}
            onSubmit={sendEmail}
            className="contact-form"
            noValidate
          >
            <Form.Group className="mb-3" controlId="contactName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                name="from_name"
                value={formValues.from_name}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                isInvalid={Boolean(touched.from_name && errors.from_name)}
                isValid={Boolean(
                  touched.from_name &&
                  !errors.from_name &&
                  formValues.from_name.trim()
                )}
                aria-invalid={Boolean(touched.from_name && errors.from_name)}
                aria-describedby="contactNameError"
                required
              />
              <Form.Control.Feedback type="invalid" id="contactNameError">
                {errors.from_name}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contactEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="you@example.com"
                name="from_email"
                value={formValues.from_email}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                isInvalid={Boolean(touched.from_email && errors.from_email)}
                isValid={Boolean(
                  touched.from_email &&
                  !errors.from_email &&
                  formValues.from_email.trim()
                )}
                aria-invalid={Boolean(touched.from_email && errors.from_email)}
                aria-describedby="contactEmailError"
                required
              />
              <Form.Control.Feedback type="invalid" id="contactEmailError">
                {errors.from_email}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contactMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                placeholder="Write your message..."
                rows={4}
                name="message"
                value={formValues.message}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                isInvalid={Boolean(touched.message && errors.message)}
                isValid={Boolean(
                  touched.message &&
                  !errors.message &&
                  formValues.message.trim()
                )}
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby="contactMessageError"
                required
              />
              <Form.Control.Feedback type="invalid" id="contactMessageError">
                {errors.message}
              </Form.Control.Feedback>
            </Form.Group>

            {status === "success" && (
              <div className="alert alert-success py-2" role="status">
                Thank you for reaching out! Your message has been sent.
              </div>
            )}

            {status === "error" && (
              <div className="alert alert-danger py-2" role="alert">
                Unable to send via form right now. Please email{" "}
                <a href={`mailto:${PROFILE.email}`} className="alert-link">
                  {PROFILE.email}
                </a>{" "}
                directly.
              </div>
            )}

            <div className="contact-modal-footer mt-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="direct-email-link"
              >
                Or email {PROFILE.email}
              </a>
              <button
                type="submit"
                className="btn contact-btn"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </header>
  );
};

export default Navbar;
