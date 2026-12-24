import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";
import Assistant from "./components/Assistant.jsx";
import Aurora from "./components/Aurora.jsx";
import LiveFavicon from "./components/LiveFavicon.jsx";
import SceneBackground from "./components/SceneBackground.jsx";
import ThemeTransition from "./components/ThemeTransition.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Loader from "./components/Loader.jsx";
import CustomCursor from './components/CustomCursor'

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
      <Loader />
      <Analytics />
      <Aurora />
      <ThemeTransition />
      <CustomCursor />
      <LiveFavicon />
      <SceneBackground />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Assistant />
    </>
  );
}
