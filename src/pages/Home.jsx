import Navbar from "../components/Navbar.jsx";
import Hero from "../sections/Hero.jsx";
import FeaturedProjects from "../sections/FeaturedProjects.jsx";
import Skills from "../sections/Skills.jsx";
import Experience from "../sections/Experience.jsx";
import About from "../sections/About.jsx";
import Contact from "../sections/Contact.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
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