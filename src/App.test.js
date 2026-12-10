import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import emailjs from "@emailjs/browser";
import App from "./App";

jest.mock("@emailjs/browser", () => ({
  __esModule: true,
  default: {
    sendForm: jest.fn(),
  },
}));

describe("Portfolio App", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders hero positioning, Chennai context, Worked Projects CTA, and safe CV link", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /Dinesh Ram Govindaraj/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/2\+ years of hands-on full-stack development experience/i)
    ).toBeInTheDocument();

    const workedProjectsCta = screen.getByRole("link", {
      name: /View Worked Projects/i,
    });
    expect(workedProjectsCta).toHaveAttribute("href", "#workedproject");

    const cvLink = screen.getByRole("link", { name: /Download CV/i });
    expect(cvLink).toHaveAttribute("target", "_blank");
    expect(cvLink).toHaveAttribute("rel", "noreferrer");
  });

  test("removes standalone Projects section and #project anchor links", () => {
    render(<App />);

    expect(
      screen.queryByRole("region", { name: /^Projects$/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("group", { name: /Filter projects by category/i })
    ).not.toBeInTheDocument();

    const allLinks = screen.getAllByRole("link");
    allLinks.forEach((link) => {
      expect(link.getAttribute("href")).not.toBe("#project");
    });

    const nav = screen.getByRole("navigation", { name: /Primary navigation/i });
    expect(within(nav).queryByRole("link", { name: /^Projects$/i })).not.toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: /Worked Projects/i })
    ).toHaveAttribute("href", "#workedproject");
  });

  test("supports mobile navbar toggle, link click, Escape key, and outside-click dismissal", () => {
    render(<App />);

    const toggleButton = screen.getByRole("button", {
      name: /Toggle navigation/i,
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    // Open and close via nav link click
    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    const nav = screen.getByRole("navigation", { name: /Primary navigation/i });
    fireEvent.click(within(nav).getByRole("link", { name: /^About$/i }));
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    // Open and close via Escape key
    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    // Open and close via outside click
    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.mouseDown(document.body);
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
  });

  test("renders verified experience, work projects, and excludes unverified claims", () => {
    render(<App />);
    const experienceSection = screen.getByRole("region", {
      name: /Work Experience/i,
    });

    expect(
      within(experienceSection).getByText(
        /Software Developer \(Project Associate\)/i
      )
    ).toBeInTheDocument();
    expect(
      within(experienceSection).getByText(/Nov 2025 – Present/i)
    ).toBeInTheDocument();
    expect(
      within(experienceSection).getByText(/Junior Programmer \/ Programmer/i)
    ).toBeInTheDocument();
    expect(
      within(experienceSection).getByText(/Sep 2024 – Sep 2025/i)
    ).toBeInTheDocument();

    const workedSection = screen.getByRole("region", {
      name: /Worked Projects/i,
    });
    expect(
      within(workedSection).getByText(
        /SAIF Sample Registration & Approval Portal/i
      )
    ).toBeInTheDocument();
    expect(
      within(workedSection).getByText(/HRM \/ Uzhiyar Portal \(QMS\)/i)
    ).toBeInTheDocument();
    expect(
      within(workedSection).getByText(/SRM University — Leave Management System/i)
    ).toBeInTheDocument();
    expect(
      within(workedSection).getByText(/Vels University — Event Request System/i)
    ).toBeInTheDocument();

    expect(screen.queryByText(/4\.5\+/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/HIPAA|HL7|FHIR|SIMS HOSPITAL/i)
    ).not.toBeInTheDocument();
  });

  test("renders About and Education table accurately without typos or DOB", () => {
    render(<App />);
    const aboutSection = screen.getByRole("region", { name: /About Me/i });

    expect(
      within(aboutSection).getByText(/Bharath Niketan Engineering College/i)
    ).toBeInTheDocument();
    expect(
      within(aboutSection).getByText(/B\.Tech in Information Technology/i)
    ).toBeInTheDocument();
    expect(within(aboutSection).getByText(/8\.06/)).toBeInTheDocument();
    expect(
      within(aboutSection).getByText(/dineshramgovindaraj@gmail\.com/i)
    ).toBeInTheDocument();
    expect(
      within(aboutSection).queryByText(/Cource|October 19, 2002|Date of birth/i)
    ).not.toBeInTheDocument();
  });

  test("renders categorized tech stack including Java, Spring Boot, PostgreSQL, SDD, and MCP", () => {
    render(<App />);
    const techSection = screen.getByRole("region", { name: /Tech Stack/i });

    expect(
      within(techSection).getByText(/Backend & APIs/i)
    ).toBeInTheDocument();
    expect(within(techSection).getByText(/Frontend/i)).toBeInTheDocument();
    expect(
      within(techSection).getByText(/Databases & Data/i)
    ).toBeInTheDocument();
    expect(
      within(techSection).getByText(/Architecture & Tooling/i)
    ).toBeInTheDocument();
    expect(within(techSection).getByText(/Core Java/i)).toBeInTheDocument();
    expect(within(techSection).getByText(/Spring Boot/i)).toBeInTheDocument();
    expect(within(techSection).getByText(/PostgreSQL/i)).toBeInTheDocument();
    expect(
      within(techSection).getByText(/Spec-Driven Development \(SDD\)/i)
    ).toBeInTheDocument();
    expect(
      within(techSection).getByText(/Model Context Protocol \(MCP\)/i)
    ).toBeInTheDocument();
  });

  test("opens contact modal and handles EmailJS success and failure inline", async () => {
    emailjs.sendForm.mockResolvedValueOnce({ text: "OK" });
    render(<App />);

    fireEvent.click(screen.getByRole("link", { name: /^Contact$/i }));

    const dialog = await screen.findByRole("dialog");
    fireEvent.change(within(dialog).getByLabelText(/^Name$/i), {
      target: { value: "Recruiter" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email address/i), {
      target: { value: "recruiter@example.com" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Message/i), {
      target: { value: "Interested in Java Full Stack interview." },
    });

    fireEvent.click(
      within(dialog).getByRole("button", { name: /Send Message/i })
    );

    await waitFor(() => {
      expect(
        within(dialog).getByText(/Your message has been sent/i)
      ).toBeInTheDocument();
    });

    emailjs.sendForm.mockRejectedValueOnce(new Error("Network error"));
    fireEvent.change(within(dialog).getByLabelText(/^Name$/i), {
      target: { value: "Recruiter" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email address/i), {
      target: { value: "recruiter@example.com" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Message/i), {
      target: { value: "Follow up" },
    });
    fireEvent.click(
      within(dialog).getByRole("button", { name: /Send Message/i })
    );

    await waitFor(() => {
      expect(
        within(dialog).getByText(/Unable to send via form right now/i)
      ).toBeInTheDocument();
    });
  });

  test("renders accessible footer links for LinkedIn, GitHub, and Email", () => {
    render(<App />);
    const footer = screen.getByRole("contentinfo");

    const linkedinLink = within(footer).getByRole("link", { name: /LinkedIn/i });
    const githubLink = within(footer).getByRole("link", { name: /GitHub/i });
    const emailLink = within(footer).getByRole("link", {
      name: /Send email to Dinesh Ram/i,
    });

    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/dinesh-ram-govindaraj"
    );
    expect(linkedinLink).toHaveAttribute("rel", "noreferrer");
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/dineshramGovindaraj"
    );
    expect(githubLink).toHaveAttribute("rel", "noreferrer");
    expect(emailLink).toHaveAttribute(
      "href",
      "mailto:dineshramgovindaraj@gmail.com"
    );
  });
});
