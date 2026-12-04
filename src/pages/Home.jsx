import Navbar from "../components/Navbar.jsx";
import Hero from "../sections/Hero.jsx";
import FeaturedProjects from "../sections/FeaturedProjects.jsx";
import Skills from "../sections/Skills.jsx";
import Experience from "../sections/Experience.jsx";
import About from "../sections/About.jsx";
import Contact from "../sections/Contact.jsx";
import { useLang } from "../context/LangContext.jsx";

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={() => document.getElementById("main")?.focus()}
      >
        {t("a11y.skip")}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <FeaturedProjects />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
    </>
  );
}
