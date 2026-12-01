import { projects } from "./projects.js";

export const profile = {
  name: "Yassine Echadani",
  role: "Full-Stack Developer",
  headline:
    "PHP Developer at ASIC · Software Engineering student at HighTech Rabat",
  location: "Témara, Morocco",
  email: "echadaniyassine@gmail.com",
  phone: "+212 771 473 306",
  bio: "I’m a PHP Developer at Africa System Information Consulting (ASIC), with a Bachelor’s degree in Computer Science, and I’m now studying for an engineering degree in Software Engineering at HighTech Rabat. I design, build, and maintain information systems with a full-stack approach, from back-end logic to the interface. I care about clean code, performance, and reliable solutions that meet users’ needs.",
  stats: [
    { value: 1, suffix: "+", label: "Years of experience" },
    { value: projects.length, suffix: "", label: "Projects built" },
    { value: 3, suffix: "", label: "Companies worked with" }, // ASIC, Station A, Think Groupe
  ],
  socials: [
    { name: "GitHub", url: "https://github.com/echadaniYassine" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/yassineechadani-5904b8268",
    },
    { name: "Twitter", url: "https://x.com/SNICKER49194247" },
    { name: "Instagram", url: "https://www.instagram.com/yassine_echadani" },
  ],
  cv: {
    fr: {
      label: "Français",
      href: "/cv/fr/Yassine-Echadani-CV.pdf",
      fileName: "Yassine-Echadani-CV-FR.pdf",
    },
    en: {
      label: "English",
      href: "/cv/en/Yassine-Echadani-CV.pdf",
      fileName: "Yassine-Echadani-CV-EN.pdf",
    },
  },

  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Intermediate" },
    { name: "English", level: "Fluent" },
  ],
  certifications: [
    { title: "Advanced JavaScript", issuer: "Orange Digital Center" },
  ],
};

export const education = [
  {
    school: "École HighTech",
    degree: "Engineering Degree, Software Engineering",
    location: "Rabat - Agdal, Morocco",
    period: "Oct 2026 — Jul 2028",
    current: true,
  },
  {
    school: "École HighTech",
    degree: "Bachelor’s Degree, Computer Science",
    location: "Rabat - Agdal, Morocco",
    period: "Oct 2025 — Jul 2026",
    current: false,
  },
  {
    school: "ISTA NTIC",
    degree: "Specialized Technician, Full Stack Digital Web Development",
    location: "Rabat - Hay Riad, Morocco",
    period: "Sep 2022 — Jul 2024",
    current: false,
  },
  {
    school: "Lycée Med Abid Eljabiri",
    degree: "Baccalauréat Scientifique (SVT)",
    location: "Témara, Morocco",
    period: "2022",
    current: false,
  },
];

export const experience = [
  {
    company: "Africa System Information Consulting (ASIC)",
    role: "PHP Developer",
    period: "Nov 2025 — Present",
    location: "Témara, Morocco",
    type: "Full-time",
    tasks: [
      "Development and maintenance of information systems on an HMVC architecture, focused on modularity, maintainability, and clear code organization.",
      "Development of back-end and front-end features.",
      "Design and enhancement of business modules and database interactions.",
      "Structuring features and separating responsibilities to support future development.",
    ],
    tags: ["PHP", "HMVC", "MySQL", "JavaScript", "jQuery", "AJAX"],
    url: "",
  },
  {
    company: "Station A Corporation",
    role: "WordPress Developer",
    period: "Mar 2025 — Jul 2025",
    location: "Agdal, Rabat, Morocco",
    type: "Internship",
    tasks: [
      "Created and customized corporate and e-commerce websites with WordPress to meet client requirements.",
      "Built web applications with Laravel, including back-end logic and front-end integration.",
      "Focused on performance, maintainability, and code quality.",
    ],
    tags: ["WordPress", "WooCommerce", "Laravel"],
    url: "https://stationa.co/",
  },
  {
    company: "Think Groupe",
    role: "Full-Stack Web Developer",
    period: "Apr 2024 — Jul 2024",
    location: "Agdal, Rabat, Morocco",
    type: "Internship",
    tasks: [
      "Built a web application with the MERN stack (MongoDB, Express.js, React, Node.js).",
      "Helped manage and customize Shopify e-commerce stores.",
      "Developed a game project with Phaser as part of a learning experience.",
    ],
    tags: ["React", "Express.js", "MongoDB", "Phaser", "Shopify"],
    url: "https://thinkgroup.ma/",
  },
];
