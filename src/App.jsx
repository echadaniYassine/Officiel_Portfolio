import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Aurora from "./components/Aurora.jsx";
import ThemeTransition from "./components/ThemeTransition.jsx";
import LiveFavicon from "./components/LiveFavicon.jsx";
import SceneBackground from "./components/SceneBackground.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import FeaturedProjects from "./sections/FeaturedProjects.jsx";
import Skills from "./sections/Skills.jsx";
import Experience from "./sections/Experience.jsx";
import About from "./sections/About.jsx";
import Contact from "./sections/Contact.jsx";
import { Analytics } from "@vercel/analytics/react";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // Smooth scroll, synced with GSAP's ticker
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -64 } });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <>
      <Analytics />
      <Aurora />
      <ThemeTransition />
      <LiveFavicon />
      <SceneBackground />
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
