import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle.jsx";
import LogoMark from "./LogoMark.jsx";
import CvButton from "./CvButton.jsx";
import LangToggle from "./LangToggle.jsx";
import { useLang } from "../context/LangContext.jsx";

const links = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(false);
  const [ind, setInd] = useState({ x: 0, w: 0, show: false });

  const header = useRef();
  const list = useRef();
  const items = useRef({});
  const bar = useRef();

  const target = hover ?? active;

  /* Shrink into a pill + scroll progress line */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current)
        bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy: which section is in the middle of the screen */
  useEffect(() => {
    const ids = [...links.map((l) => l.id), "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const atTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", atTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", atTop);
    };
  }, []);

  /* Sliding highlight: follows hover first, then the active section */
  useEffect(() => {
    const measure = () => {
      const el = items.current[target];
      if (!el) return setInd((s) => (s.show ? { ...s, show: false } : s));
      setInd({ x: el.offsetLeft, w: el.offsetWidth, show: true });
    };
    measure();
    const ro = new ResizeObserver(measure); // re-measures while the pill is shrinking
    ro.observe(list.current);
    return () => ro.disconnect();
  }, [target, scrolled]);

  /* Entrance animation on page load */
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from(".nav-in", {
        y: -18,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.15,
      });
    },
    { scope: header },
  );

  /* Links pop in again each time the bar turns into the pill */
  useEffect(() => {
    if (!scrolled || reduced()) return;
    const tween = gsap.fromTo(
      ".nav-link",
      { y: -10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.06 },
    );
    return () => tween.kill();
  }, [scrolled]);

  const close = () => {
    window.__lenis?.start();
    setOpen(false);
  };

  /* Mobile menu: lock the page behind it; close with Escape or when the screen gets wide */
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 md:px-0"
    >
      <div
        className={`pointer-events-auto relative flex w-full items-center justify-between overflow-hidden rounded-[28px] border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "mt-3 h-14 max-w-200 border-line bg-paper/40 px-3 shadow-[0_10px_40px_rgba(90,60,255,0.22)] ring-1 ring-inset ring-white/10 max-md:backdrop-blur-md backdrop-blur-2xl backdrop-saturate-150"
            : "mt-0 h-16 max-w-[1680px] border-transparent bg-transparent px-[clamp(0.25rem,4.5vw,6rem)] backdrop-blur-0 md:grid md:grid-cols-[1fr_auto_1fr]"
        }`}
      >
        {/* Logo: name collapses into the monogram */}
        
        <a
          href="#top"
          className="nav-in flex items-center gap-3 md:justify-self-start"
          aria-label="Yassine Echadani, home"
        >
          <LogoMark size={40} />
        </a>

        {/* Links with sliding highlight */}
        <nav aria-label="Main" className="nav-in hidden md:block">
          <ul
            ref={list}
            className="relative flex items-center text-sm font-medium"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-full rounded-full bg-ink/10 ring-1 ring-inset ring-line transition-[transform,width,opacity] duration-300 ease-out"
              style={{
                transform: `translateX(${ind.x}px)`,
                width: ind.w,
                opacity: ind.show ? 1 : 0,
              }}
            />
            {links.map((l) => (
              <li
                key={l.id}
                ref={(el) => (items.current[l.id] = el)}
                onMouseEnter={() => setHover(l.id)}
                onMouseLeave={() => setHover(null)}
                className="nav-link relative"
              >
                <a
                  href={`#${l.id}`}
                  className={`block rounded-full px-4 py-2 transition-colors duration-300 ${
                    target === l.id ? "text-ink" : "text-ink/70"
                  } ${active === l.id ? "text-violet!" : ""}`}
                >
                  {t(`nav.${l.id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side */}
        <div className="nav-in flex items-center gap-3 md:justify-self-end">
          <LangToggle />
          <ThemeToggle />
          <a
            href="#contact"
            className={`group hidden items-center gap-1.5 rounded-full bg-ink text-sm font-medium text-paper transition-all duration-500 hover:-translate-y-0.5 sm:inline-flex ${
              scrolled ? "px-4 py-2" : "px-5 py-2.5"
            }`}
          >
            {t("nav.talk")}
            <ArrowUpRight
              size={15}
              className={`transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                scrolled ? "w-3.75 opacity-100" : "w-0 opacity-0"
              }`}
            />
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-violet md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Scroll progress line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-6 bottom-0 h-0.5 overflow-hidden rounded-full transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            ref={bar}
            className="h-full bg-linear-to-r from-violet to-sun"
            style={{ transformOrigin: "left", transform: "scaleX(0)" }}
          />
        </div>
      </div>
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-3 top-full mt-2 origin-top overflow-hidden rounded-3xl border border-line bg-paper/90 shadow-[0_20px_60px_var(--glow)] backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-3 scale-95 opacity-0"
        }`}
      >
        <ul className="p-3">
          {[...links, { id: "contact", label: "Contact" }].map((l, i) => (
            <li
              key={l.id}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={`transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <a
                href={`#${l.id}`}
                onClick={close}
                className={`group flex items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl font-extrabold transition-colors duration-300 ${
                  active === l.id
                    ? "bg-violet/15 text-violet"
                    : "hover:bg-ink/5"
                }`}
              >
                <span>
                  <span className="mr-3 font-body text-sm font-medium text-muted">
                    0{i + 1}
                  </span>
                  {l.label}
                </span>
                <ArrowUpRight
                  size={22}
                  className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="border-t border-line p-3">
          <CvButton variant="list" onPick={close} />
        </div>
      </div>
    </header>
  );
}
