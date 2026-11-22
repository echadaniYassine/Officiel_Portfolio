import {
  FaHtml5, FaCss3Alt, FaJs, FaPhp, FaJava, FaPython, FaReact, FaLaravel,
  FaNodeJs, FaGit, FaDocker, FaAws, FaWordpress, FaWindows, FaDatabase,
  FaPlug, FaLayerGroup, FaServer,
} from "react-icons/fa";
import {
  SiVuedotjs, SiAngular, SiDart, SiC, SiCplusplus, SiMysql, SiNextdotjs, SiTailwindcss, SiExpress,
  SiMongodb, SiPostgresql, SiRedis, SiFirebase, SiSpringboot, SiShopify,
} from "react-icons/si";

// Levels marked "new" are my first guess. Edit them to what you honestly feel.
export const skillCategories = [
  {
    category: "Languages",
    items: [
      { name: "HTML5", level: 95, icon: FaHtml5, description: "Semantic markup and accessibility" },
      { name: "CSS3", level: 95, icon: FaCss3Alt, description: "Responsive design, Flexbox, Grid, animations" },
      { name: "JavaScript", level: 90, icon: FaJs, description: "ES6+, DOM, async programming" },
      { name: "PHP", level: 92, icon: FaPhp, description: "Server-side apps and information systems" },
      { name: "Java", level: 88, icon: FaJava, description: "Object-oriented programming" },
      { name: "SQL", level: 95, icon: FaDatabase, description: "Queries, joins, and database design" },
      { name: "PL/SQL", level: 90, icon: FaServer, description: "Stored procedures and Oracle databases" }, // new
      { name: "Python", level: 80, icon: FaPython, description: "Scripting and automation" },
      { name: "C", level: 90, icon: SiC, description: "Low-level programming and memory" },
      { name: "C++", level: 90, icon: SiCplusplus, description: "Object-oriented programming" },
      { name: "Dart", level: 80, icon: SiDart, description: "Used with Flutter for cross-platform apps" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", level: 95, icon: FaReact, description: "UI library: hooks, Context, performance" },
      { name: "Next.js", level: 90, icon: SiNextdotjs, description: "React framework: SSR, SSG, App Router" },
      { name: "Vue.js", level: 60, icon: SiVuedotjs, description: "Progressive JavaScript framework" }, // new
      { name: "Angular", level: 55, icon: SiAngular, description: "TypeScript framework for large apps" }, // new
      { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, description: "Utility-first CSS framework" },
      // { name: "Framer Motion", level: 80, icon: SiFramer, description: "Animation library for React" },
      // { name: "Three.js", level: 70, icon: SiThreedotjs, description: "3D graphics library for the browser" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Laravel", level: 95, icon: FaLaravel, description: "MVC architecture and APIs" },
      { name: "Spring Boot", level: 75, icon: SiSpringboot, description: "Java back-end applications" },
      { name: "Node.js", level: 85, icon: FaNodeJs, description: "Server-side JavaScript" },
      { name: "Express", level: 90, icon: SiExpress, description: "Web application framework" },
      { name: "REST APIs", level: 90, icon: FaPlug, description: "API design and integration" },
      { name: "HMVC", level: 85, icon: FaLayerGroup, description: "Modular architecture for large systems" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", level: 95, icon: SiMongodb, description: "NoSQL document database" },
      { name: "MySQL", level: 95, icon: SiMysql, description: "Relational database" },
      { name: "PostgreSQL", level: 75, icon: SiPostgresql, description: "Relational database" },
      { name: "Redis", level: 75, icon: SiRedis, description: "In-memory data store" },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git", level: 90, icon: FaGit, description: "Version control" },
      { name: "WordPress", level: 85, icon: FaWordpress, description: "CMS and custom themes" },
      // { name: "WooCommerce", level: 80, icon: SiWoocommerce, description: "WordPress e-commerce stores" }, // new
      { name: "Shopify", level: 75, icon: SiShopify, description: "Store management and customization" }, // new
      { name: "Docker", level: 75, icon: FaDocker, description: "Containerization" },
      { name: "AWS", level: 70, icon: FaAws, description: "Cloud computing services" },
      { name: "Firebase", level: 78, icon: SiFirebase, description: "Backend-as-a-Service" },
      { name: "Windows Server", level: 70, icon: FaWindows, description: "Server setup and administration" }, // new
      // { name: "cPanel", level: 85, icon: SiCpanel, description: "Web hosting control panel" },
      // { name: "Phaser", level: 70, icon: FaGamepad, description: "2D browser games" }, // replaces "Canvas"
    ],
  },
];