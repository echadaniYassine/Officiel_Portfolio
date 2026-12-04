import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft } from "lucide-react";
import LogoMark from "../components/LogoMark.jsx";
import LangToggle from "../components/LangToggle.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { useLang } from "../context/LangContext.jsx";

export default function NotFound() {
  const { t } = useLang();
  const root = useRef();

  // Error pages should not be indexed by search engines
  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    document.title = "404 | Yassine Echadani";
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".nf-code", { yPercent: 40, opacity: 0, duration: 1.1, ease: "power4.out" });
      gsap.from(".nf-in", { opacity: 0, y: 28, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.15 });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative z-10 flex min-h-svh flex-col">
      <header className="wrap flex items-center justify-between py-5">
        <Link to="/" aria-label="Home">
          <LogoMark size={40} />
        </Link>
        <div className="flex items-center gap-3">
          <LangToggle />
          <ThemeToggle />
        </div>
      </header>

      <main className="wrap flex flex-1 flex-col items-center justify-center pb-24 text-center">
        <p className="eyebrow nf-in">{t("notFound.eyebrow")}</p>
        <h1 className="nf-code name-gradient font-display text-[clamp(7rem,28vw,20rem)] font-extrabold leading-[0.85]">
          404
        </h1>
        <h2 className="nf-in mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] font-extrabold">
          {t("notFound.title")}
        </h2>
        <p className="nf-in mt-4 max-w-md text-lg text-muted">{t("notFound.text")}</p>

        <Link
          to="/"
          className="nf-in btn-primary group relative mt-10 inline-flex items-center gap-2 overflow-hidden rounded-full bg-violet px-7 py-4 font-medium text-white"
        >
          <span className="btn-shine" aria-hidden="true" />
          <ArrowLeft size={18} className="relative transition-transform duration-300 group-hover:-translate-x-1.5" />
          <span className="relative">{t("notFound.back")}</span>
        </Link>
      </main>
    </div>
  );
}