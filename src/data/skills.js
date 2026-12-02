import {
  FaPhp, FaJava, FaJs, FaDatabase, FaLaravel, FaReact, FaHtml5, FaCss3Alt,
  FaBootstrap, FaServer, FaGitAlt, FaGithub, FaCubes,
} from "react-icons/fa";
import {
  SiTypescript, SiSpringboot, SiExpress, SiNextdotjs, SiJquery,
  SiTailwindcss, SiMysql, SiPostgresql, SiMongodb,
} from "react-icons/si";

// Source: your own skills list. Levels marked "new" are my first guess, set your real level.
export const skillCategories = [
  {
    category: "Languages",
    items: [
      { name: "PHP", level: 92, icon: FaPhp, description: "Server-side apps and information systems" },
      { name: "Java", level: 88, icon: FaJava, description: "Object-oriented programming" },
      { name: "JavaScript", level: 90, icon: FaJs, description: "ES6+, DOM, async programming" },
      { name: "TypeScript", level: 70, icon: SiTypescript, description: "Typed JavaScript" }, // new
      { name: "SQL", level: 88, icon: FaDatabase, description: "Queries, joins, and database design" },
    ],
  },
  {
    category: "Back-End",
    items: [
      { name: "Laravel", level: 95, icon: FaLaravel, description: "PHP framework: MVC and APIs" },
      { name: "Spring Boot", level: 75, icon: SiSpringboot, description: "Java back-end applications" },
      { name: "J2EE", level: 70, icon: FaCubes, description: "Enterprise Java applications" }, // new
      { name: "Express.js", level: 90, icon: SiExpress, description: "Node.js web framework" },
    ],
  },
  {
    category: "Front-End",
    items: [
      { name: "React.js", level: 95, icon: FaReact, description: "UI library: hooks, Context, performance" },
      { name: "Next.js", level: 90, icon: SiNextdotjs, description: "React framework: SSR, SSG, App Router" },
      { name: "jQuery", level: 80, icon: SiJquery, description: "DOM scripting and AJAX" }, // new
      { name: "HTML5", level: 95, icon: FaHtml5, description: "Semantic markup and accessibility" },
      { name: "CSS3", level: 95, icon: FaCss3Alt, description: "Responsive design, Flexbox, Grid" },
    ],
  },
  {
    category: "CSS Frameworks",
    items: [
      { name: "Bootstrap", level: 85, icon: FaBootstrap, description: "Component-based responsive layouts" }, // new
      { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, description: "Utility-first CSS framework" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", level: 95, icon: SiMysql, description: "Relational database" },
      { name: "PostgreSQL", level: 75, icon: SiPostgresql, description: "Relational database" },
      { name: "Oracle", level: 70, icon: FaServer, description: "Oracle databases and PL/SQL" }, // new
      { name: "NoSQL", level: 95, icon: SiMongodb, description: "Document databases with MongoDB" },
    ],
  },
  {
    category: "Version Control",
    items: [
      { name: "Git", level: 90, icon: FaGitAlt, description: "Branching, merging, history" },
      { name: "GitHub", level: 90, icon: FaGithub, description: "Collaboration, pull requests, CI" }, // new
    ],
  },
];