import HtmlIcon from "../images/vscode-icons_file-type-html.svg";
import CssIcon from "../images/vscode-icons_file-type-css.svg";
import JsIcon from "../images/vscode-icons_file-type-js-official.svg";
import ReactIcon from "../images/logos_react.svg";
import BootstrapIcon from "../images/logos_bootstrap.svg";
import GitIcon from "../images/logos_git-icon.svg";
import GithubIcon from "../images/akar-icons_github-fill.svg";
import VscodeIcon from "../images/vscode-icons_file-type-vscode.svg";

export const PROFILE = {
  name: "Dinesh Ram Govindaraj",
  shortName: "Dinesh Ram",
  headline: "Java Full Stack & Spring Boot Developer",
  experienceHighlight: "2+ years of hands-on full-stack development experience",
  location: "Chennai, Tamil Nadu, India",
  targetRoles: "Java Full Stack Developer · Full Stack Developer · Spring Boot Developer",
  email: "dineshramgovindaraj@gmail.com",
  github: "https://github.com/dineshramGovindaraj",
  linkedin: "https://www.linkedin.com/in/dinesh-ram-govindaraj",
  cvUrl:
    "https://drive.google.com/file/d/1JPUfkeAFmjg04N-caCk4TAh63UaE6s7G/view?usp=drive_link",
  summary:
    "Full-stack software developer based in Chennai with 2+ years of hands-on experience designing and delivering production web applications and institutional ERP systems. Core expertise spans Core Java, Spring Boot, RESTful APIs, React.js (Hooks, Router, Redux), PostgreSQL, SQL, RBAC, Spec-Driven Development (SDD), and Model Context Protocol (MCP) workflows.",
  education: {
    degree: "B.Tech in Information Technology",
    institution: "Bharath Niketan Engineering College",
    period: "2020 – 2024",
    cgpa: "8.06",
  },
};

export const TECH_STACK_CATEGORIES = [
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Server-side services, business workflows, and access control",
    items: [
      { name: "Core Java", level: "Core" },
      { name: "Spring Boot", level: "Core" },
      { name: "RESTful APIs", level: "Core" },
      { name: "RBAC", level: "Security" },
      { name: "Microservices", level: "Architecture" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive interfaces and state-driven single-page applications",
    items: [
      { name: "React.js (Hooks, Router, Redux)", icon: ReactIcon },
      { name: "JavaScript (ES6+)", icon: JsIcon },
      { name: "HTML5", icon: HtmlIcon },
      { name: "CSS3", icon: CssIcon },
      { name: "Bootstrap 5", icon: BootstrapIcon },
    ],
  },
  {
    id: "database",
    title: "Databases & Data",
    description: "Relational schema design, normalization, and query tuning",
    items: [
      { name: "PostgreSQL", level: "Primary" },
      { name: "SQL", level: "Primary" },
      { name: "Schema Normalization", level: "Design" },
    ],
  },
  {
    id: "architecture-tooling",
    title: "Architecture & Tooling",
    description: "Event streaming, containers, and spec-first engineering",
    items: [
      { name: "Spec-Driven Development (SDD)", level: "Workflow" },
      { name: "Model Context Protocol (MCP)", level: "Workflow" },
      { name: "Apache Kafka", level: "Messaging" },
      { name: "Docker", level: "Containers" },
      { name: "Git", icon: GitIcon },
      { name: "GitHub", icon: GithubIcon },
      { name: "VS Code", icon: VscodeIcon },
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: "iitm",
    role: "Software Developer (Project Associate)",
    organization: "IIT Madras",
    location: "Chennai, Tamil Nadu",
    period: "Nov 2025 – Present",
    current: true,
    stack: ["Java", "Spring Boot", "React.js", "PostgreSQL", "RBAC", "REST APIs"],
    highlights: [
      "Engineered SAIF sample registration and multi-stage approval workflows using Java, Spring Boot, React.js, and PostgreSQL.",
      "Built and maintained modules for the HRM / Uzhiyar Portal (Quarters Management System / QMS) with role-based access control and structured relational data flows.",
      "Designed RESTful APIs and React.js user interfaces aligned with institutional operational workflows.",
    ],
  },
  {
    id: "firstline",
    role: "Junior Programmer / Programmer",
    organization: "Firstline Infotech Pvt. Ltd.",
    location: "Chennai, Tamil Nadu",
    period: "Sep 2024 – Sep 2025",
    current: false,
    stack: ["React.js", "JavaScript", "PostgreSQL", "SQL", "REST APIs"],
    highlights: [
      "Developed Educational ERP modules including interactive institutional forms, leave allocation/application flows, and event request management.",
      "Implemented normalized PostgreSQL schemas and SQL workflows to ensure data integrity and efficient institutional reporting.",
      "Collaborated across full-stack teams to deliver responsive UI screens and reliable validation workflows on schedule.",
    ],
  },
];

export const WORK_PROJECTS = [
  {
    id: "iitm-saif",
    title: "IIT Madras — SAIF Sample Registration & Approval Portal",
    organization: "IIT Madras",
    period: "Nov 2025 – Present",
    stack: ["Java", "Spring Boot", "React.js", "PostgreSQL"],
    points: [
      "Implemented end-to-end sample registration forms, status tracking, and multi-tier approval workflows for laboratory users and administrators.",
      "Enforced role-aware backend validation and PostgreSQL persistence for reliable auditability across sample lifecycles.",
    ],
  },
  {
    id: "iitm-uzhiyar-qms",
    title: "IIT Madras — HRM / Uzhiyar Portal (QMS)",
    organization: "IIT Madras",
    period: "Nov 2025 – Present",
    stack: ["Java", "Spring Boot", "React.js", "PostgreSQL", "RBAC"],
    points: [
      "Contributed to the Quarters Management System (QMS) within the Uzhiyar HRM portal for housing allocation and administrative processing.",
      "Built responsive React.js views integrated with Spring Boot REST services and PostgreSQL data models.",
    ],
  },
  {
    id: "srm-leave",
    title: "SRM University — Leave Management System",
    organization: "Firstline Infotech Pvt. Ltd.",
    period: "Sep 2024 – Sep 2025",
    stack: ["React.js", "PostgreSQL", "SQL", "Educational ERP"],
    points: [
      "Built the Educational ERP leave management module allowing staff to allocate leave balances and students to submit leave requests.",
      "Integrated real-time leave balance tracking and SQL-backed approval records inside the student and staff portals.",
    ],
  },
  {
    id: "vels-events",
    title: "Vels University — Event Request System",
    organization: "Firstline Infotech Pvt. Ltd.",
    period: "Sep 2024 – Sep 2025",
    stack: ["React.js", "PostgreSQL", "SQL", "Interactive Forms"],
    points: [
      "Developed the Educational ERP event request workflow managing symposiums, workshops, student registrations, and hall bookings.",
      "Streamlined multi-step form capture and PostgreSQL storage for institutional event coordination.",
    ],
  },
];
