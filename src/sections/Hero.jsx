import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Sun, Moon } from "lucide-react";
import { FaJava, FaPhp, FaLaravel, FaReact } from "react-icons/fa";
import {
  SiSpringboot,
  SiNextdotjs,
  // SiMysql, SiMongodb
} from "react-icons/si";
import { useTheme } from "../context/ThemeContext.jsx";
import CvButton from "../components/CvButton.jsx";
import { useLang } from "../context/LangContext.jsx";

const skills = [
  { label: "Java / Spring Boot", icons: [FaJava, SiSpringboot] },
  { label: "PHP / Laravel", icons: [FaPhp, FaLaravel] },
  { label: "React / Next.js", icons: [FaReact, SiNextdotjs] },
  // { label: "Databases", icons: [SiMysql, SiMongodb] },
];

export default function Hero() {
  const { t, tr } = useLang();
  const { theme } = useTheme();
  const dark = theme === "dark";
  const root = useRef();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Entrance
      gsap.from(".hero-line", {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.12,
      });
      gsap.from(".hero-fade", {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.5,
        stagger: 0.1,
      });
      gsap.from(".hero-chip", {
        opacity: 0,
        y: 26,
        scale: 0.9,
        duration: 0.7,
        ease: "back.out(1.8)",
        delay: 0.95,
        stagger: 0.09,
      });

      // Magnetic buttons: they lean toward the cursor
      const mm = gsap.matchMedia();
      mm.add("(hover: hover)", () => {
        const cleanups = [];
        root.current.querySelectorAll(".magnetic").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          const move = (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("mousemove", move);
          el.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", move);
            el.removeEventListener("mouseleave", leave);
          });
        });
        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-svh items-center pb-16 pt-28"
    >
      <div className="wrap grid w-full items-end gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow hero-fade mb-1!">{t("hero.eyebrow")}</p>
          <p className="hero-fade mb-6 text-sm font-medium uppercase tracking-[0.14em] text-muted">
            {t("hero.role")}
          </p>

          <h1 className="text-[clamp(3.4rem,9.5vw,8.2rem)] font-extrabold leading-[0.9]">
            <span className="block overflow-hidden pb-2">
              <span className="hero-line name-gradient inline-block align-top">
                Yassine
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                className="hero-line name-gradient inline-block align-top"
                style={{ animationDelay: "-7s" }}
              >
                Echadani.
              </span>
            </span>
          </h1>

          <p className="hero-fade mb-8 mt-7 max-w-lg text-lg text-muted">
            {t("hero.text")}
          </p>

          <div className="hero-fade flex flex-wrap gap-3">
            <a
              href="#work"
              className="magnetic btn-primary group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-violet px-6 py-3.5 font-medium text-white"
            >
              <span className="btn-shine" aria-hidden="true" />
              <span className="relative">{t("hero.cta1")}</span>
              <ArrowRight
                size={18}
                className="relative transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </a>
            <a
              href="#contact"
              className="magnetic group relative inline-flex items-center gap-2 overflow-hidden rounded-full border-[1.5px] border-ink px-6 py-3.5 font-medium transition-colors duration-300 hover:text-paper"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span className="relative">{t("hero.cta2")}</span>
              <ArrowUpRight
                size={18}
                className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <div className="flex w-full justify-center md:w-auto">
              <CvButton />
            </div>{" "}
          </div>

          <ul className="mt-10 flex flex-wrap gap-2.5 max-md:justify-center">
            {skills.map(({ label, icons }) => (
              <li
                key={label}
                className="hero-chip glass group flex items-center gap-2.5 rounded-full px-3.5 py-2.5 text-sm font-medium md:px-4 md:py-2 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-violet/60 hover:shadow-[0_8px_30px_var(--glow)]"
              >
                <span className="flex gap-1.5 text-lg md:text-base text-violet transition-transform duration-300 group-hover:scale-110">
                  {icons.map((Icon, i) => (
                    <Icon key={i} aria-hidden="true" />
                  ))}
                </span>
                <span className="sr-only md:not-sr-only">{tr(["chips", label], label)}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="hero-fade glass mb-14 hidden items-center gap-2 justify-self-end rounded-full px-4 py-2 text-xs font-medium md:flex">
          {dark ? (
            <Moon size={14} className="text-violet" />
          ) : (
            <Sun size={14} className="text-violet" />
          )}
          {dark ? t("hero.galaxy") : t("hero.sun")} · {t("hero.hint")}
        </p>
      </div>
    </section>
  );
}
