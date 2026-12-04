import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LogoMark from "./LogoMark.jsx";
import { useLang } from "../context/LangContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { onSceneReady } from "../lib/sceneReady.js";

const MIN = 900; // shortest time the loader stays, in ms
const MAX = 6000; // never block the page longer than this
const OUT = 900; // length of the exit animation, in ms

export default function Loader() {
  const { t } = useLang();
  const { theme } = useTheme();
  const [show, setShow] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [leaving, setLeaving] = useState(false);
  const numRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!show) return;

    document.documentElement.style.overflow = "hidden";
    gsap.globalTimeline.pause(); // the page's entrance animations wait until the loader opens

    const flags = {
      fonts: !document.fonts,
      load: document.readyState === "complete",
      scene: false,
    };
    document.fonts?.ready.then(() => (flags.fonts = true)).catch(() => (flags.fonts = true));
    const onLoad = () => (flags.load = true);
    window.addEventListener("load", onLoad);
    const offScene = onSceneReady(() => (flags.scene = true));

    const start = performance.now();
    let shown = 0;
    let raf = 0;
    let exitTimer = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (numRef.current) numRef.current.textContent = "100";
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      gsap.globalTimeline.resume(); // hero and navbar entrances play as the iris opens
      setLeaving(true);
      exitTimer = window.setTimeout(() => {
        setShow(false);
        window.__lenis?.resize?.();
        ScrollTrigger.refresh();
      }, OUT + 80);
    };

    const tick = (now) => {
      const elapsed = now - start;
      const ready = flags.fonts && flags.load && flags.scene;
      const real = 8 + (flags.fonts ? 22 : 0) + (flags.load ? 30 : 0) + (flags.scene ? 40 : 0);
      const timed = Math.min(elapsed / MIN, 1) * 100;
      const target = ready ? timed : Math.min(real, timed, 92);
      shown += (target - shown) * 0.14;

      if (numRef.current) numRef.current.textContent = String(Math.round(shown));
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown / 100})`;

      if ((ready && shown > 99.4 && elapsed >= MIN) || elapsed > MAX) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      window.removeEventListener("load", onLoad);
      offScene();
      document.documentElement.style.overflow = "";
      gsap.globalTimeline.resume();
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={leaving}
      className="fixed inset-0 z-200 grid place-items-center bg-paper"
      style={{
        clipPath: leaving ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
        transition: `clip-path ${OUT}ms cubic-bezier(0.76, 0, 0.24, 1)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 45%, var(--glow), transparent 55%)" }}
      />

      <div
        className={`relative flex flex-col items-center gap-6 transition-all duration-500 ${
          leaving ? "scale-90 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <LogoMark size={96} />
        <p className="font-display text-2xl font-extrabold tracking-tight">Yassine Echadani</p>

        <div className="w-52">
          <div className="h-0.75 overflow-hidden rounded-full bg-line">
            <div
              ref={barRef}
              className="h-full origin-left rounded-full bg-linear-to-r from-violet to-sun"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <p className="mt-3 flex justify-between text-xs font-medium uppercase tracking-[0.14em] text-muted">
            <span>{theme === "dark" ? t("loader.dark") : t("loader.light")}</span>
            <span className="tabular-nums">
              <span ref={numRef}>0</span>%
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}