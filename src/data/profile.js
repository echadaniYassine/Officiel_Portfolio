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
      url: "https://www.linkedin.com/in/yassine-echadani-5904b8268/",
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
    period: "Nov 2025 — Dec 2026",
    location: "Témara, Morocco",
    type: "Full-time",
    tasks: [
      "Contributed to the development of three business information systems for ONAPE (Chad), covering human resources, procurement, finance, assets, and self-employment programs.",
      "Developed business modules on an HMVC architecture, focused on modularity and maintainability.",
      "Structured features and separated responsibilities to support future development.",
    ],
    tags: ["PHP", "HMVC", "SQL", "Information systems"],
  },
  {
    company: "Station A Corporation",
    role: "WordPress Developer",
    period: "Mar 2025 — Jul 2025",
    location: "Rabat, Morocco",
    type: "Internship",
    url: "https://stationa.co/",
    tasks: [
      "Developed and customized several websites with WordPress.",
      "Helped build and integrate new pages on the company’s official website with Laravel, using PHP, HTML, CSS, and JavaScript.",
    ],
    tags: ["WordPress", "Laravel", "PHP", "JavaScript"],
  },
  {
    company: "Think Group Agency",
    role: "Web Developer",
    period: "Apr 2024 — Jul 2024",
    location: "Rabat, Morocco",
    type: "Final-year internship",
    url: "https://thinkgroup.ma/",
    tasks: [
      "Final-year project: designed and built a full-stack e-commerce application with the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Additional work: built landing pages with React.js for various projects of the agency.",
    ],
    tags: ["MERN", "React", "E-commerce", "Landing pages"],
  },
];
