import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  MapPin,
  CalendarDays,
  Briefcase,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { experience as jobs } from "../data/profile.js";
import { useLang } from "../context/LangContext.jsx";

gsap.registerPlugin(ScrollTrigger);

const N = jobs.length;
const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// "Africa System Information Consulting (ASIC)" -> "ASIC", "Station A Corporation" -> "Station A"
const short = (c) =>
  c.match(/\(([^)]+)\)/)?.[1] ?? c.replace(/\s+(Corporation|Groupe)$/i, "");
const isCurrent = (j) => /present/i.test(j.period);

export default function Experience() {
  const { t, tr } = useLang();
  const [active, setActive] = useState(0);
  const [ind, setInd] = useState({ x: 0, w: 0 });

  const root = useRef();
  const pin = useRef();
  const panel = useRef();
  const bar = useRef();
  const tabsBox = useRef();
  const tabEls = useRef([]);
  const stRef = useRef(null);

  // Animation state lives in refs so scroll callbacks never go stale
  const cur = useRef(0);
  const want = useRef(0);
  const busy = useRef(false);
  const dir = useRef(1);
  const revealed = useRef(false);
  const first = useRef(true);

  const { contextSafe } = useGSAP({ scope: root });

  /* ---------- Enter: new job flies in ---------- */
  const enter = contextSafe((d) => {
    const q = gsap.utils.selector(panel.current);
    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;
        if (want.current !== cur.current) step(); // catch up if the user scrolled further
      },
    });

    tl.fromTo(
      q(".ex-left > *"),
      { opacity: 0, x: -40 * d },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" },
      0,
    )
      .fromTo(
        q(".ex-title-in"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.75, ease: "power4.out" },
        0.05,
      )
      .fromTo(
        q(".ex-card"),
        { opacity: 0, x: 70 * d, y: 30, scale: 0.9, rotateY: 16 * d },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "back.out(1.5)",
        },
        0.12,
      )
      .fromTo(
        q(".ex-num"),
        { scale: 0, rotate: -120 * d },
        {
          scale: 1,
          rotate: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "back.out(2.5)",
        },
        0.28,
      )
      .fromTo(
        q(".ex-line"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, stagger: 0.09, ease: "power3.out" },
        0.3,
      )
      .fromTo(
        q(".ex-chip"),
        { opacity: 0, y: 14, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: "back.out(2)",
        },
        0.55,
      );
  });

  /* ---------- Exit: old job flies out ---------- */
  const exit = contextSafe((d, done) => {
    const q = gsap.utils.selector(panel.current);
    gsap
      .timeline({ onComplete: done })
      .to(
        q(".ex-card, .ex-chip"),
        {
          opacity: 0,
          x: -60 * d,
          scale: 0.92,
          duration: 0.3,
          stagger: 0.02,
          ease: "power2.in",
        },
        0,
      )
      .to(
        q(".ex-left > *"),
        { opacity: 0, x: 40 * d, duration: 0.25, ease: "power2.in" },
        0,
      );
  });

  /* ---------- Switching logic (coalesces fast scrolling) ---------- */
  const step = () => {
    const from = cur.current;
    const to = want.current;
    if (to === from) {
      busy.current = false;
      return;
    }
    busy.current = true;
    dir.current = to > from ? 1 : -1;
    const swap = () => {
      cur.current = want.current;
      setActive(cur.current);
    };
    if (reduced()) {
      swap();
      busy.current = false;
      return;
    }
    exit(dir.current, swap);
  };

  const goTo = (i) => {
    want.current = i;
    if (!busy.current) step();
  };

  /* Run the entrance after React renders the new job */
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!revealed.current || reduced()) return;
    enter(dir.current);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Sliding tab highlight + progress on touch devices */
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabEls.current[active];
      if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tabsBox.current);
    if (!stRef.current)
      gsap.to(bar.current, {
        scaleX: (active + 1) / N,
        duration: 0.5,
        ease: "power2.out",
      });
    return () => ro.disconnect();
  }, [active]);

  /* ---------- Pin + scroll driving ---------- */
  useGSAP(
    () => {
      const items = panel.current.querySelectorAll(
        ".ex-left > *, .ex-card, .ex-chip",
      );
      if (!reduced()) gsap.set(items, { opacity: 0 });

      const reveal = () => {
        if (revealed.current) return;
        revealed.current = true;
        if (reduced()) return;
        busy.current = true;
        enter(1);
      };
      ScrollTrigger.create({
        trigger: pin.current,
        start: "top 85%",
        onEnter: reveal,
        onEnterBack: reveal,
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        stRef.current = ScrollTrigger.create({
          trigger: pin.current,
          start: "top 88px",
          end: () =>
            `+=${window.innerHeight * (window.innerWidth < 768 ? 0.6 : 0.75) * N}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar.current, { scaleX: Math.max(0.03, self.progress) });
            goTo(Math.min(N - 1, Math.floor(self.progress * N)));
          },
        });
        return () => (stRef.current = null);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  /* Clicking a tab: scroll to that job's slot (or switch directly on mobile) */
  const onTab = (i) => {
    const st = stRef.current;
    if (!st) return goTo(i);
    const y = st.start + ((i + 0.5) / N) * (st.end - st.start);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const job = jobs[active];

  return (
    <section id="experience" ref={root} className="py-28">
      <div className="wrap">
        <p className="eyebrow">{t("exp.eyebrow")}</p>
        <h2 className="section-title">{t("exp.title")}</h2>
      </div>

      <div ref={pin}>
        <div className="wrap flex h-[calc(100svh-6.5rem)] flex-col md:h-[calc(100svh-7rem)]">
          {/* Tabs + counter */}
          <div className="flex items-center justify-between gap-4">
            <div
              ref={tabsBox}
              role="tablist"
              aria-label={t("exp.tablist")}
              className="glass no-scrollbar relative flex min-w-0 gap-1 overflow-x-auto rounded-full p-1.5"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-1.5 top-1.5 rounded-full bg-linear-to-r from-violet to-accent2 shadow-[0_6px_24px_var(--glow)] transition-[transform,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  left: 0,
                  width: ind.w,
                  transform: `translateX(${ind.x}px)`,
                }}
              />
              {jobs.map((j, i) => (
                <button
                  key={j.company}
                  ref={(el) => (tabEls.current[i] = el)}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => onTab(i)}
                  className={`relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 md:px-5 ${
                    active === i ? "text-white" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {isCurrent(j) && (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                  )}
                  {short(j.company)}
                </button>
              ))}
            </div>

            <p className="shrink-0 text-sm text-muted">
              <span className="font-display text-xl font-extrabold text-ink">
                0{active + 1}
              </span>{" "}
              / 0{N}
              <span className="ml-3 hidden md:inline">{t("exp.scroll")}</span>
            </p>
          </div>

          {/* Scroll progress */}
          <div className="mt-5 h-0.75 w-full bg-line">
            <div
              ref={bar}
              className="h-full origin-left bg-sun"
              style={{ transform: "scaleX(0.03)" }}
            />
          </div>

          {/* Content */}
          <div
            ref={panel}
            className="mt-4 grid flex-1 content-start gap-3 md:mt-8 md:grid-cols-[minmax(260px,0.9fr)_2fr] md:content-normal md:items-center md:gap-12"
          >
            {/* Left: job info */}
            <div
              key={job.company}
              className="ex-left flex flex-col gap-2 md:gap-4"
            >
              <p className="text-outline hidden font-display text-[clamp(5rem,11vw,9.5rem)] font-extrabold leading-[0.85] md:block">
                0{active + 1}
              </p>

              <div className="overflow-hidden pb-1">
                <h3 className="ex-title-in font-display text-[clamp(1.5rem,3.6vw,3.2rem)] font-extrabold leading-[1.02]">
                  {job.company}
                </h3>
              </div>

              <p className="flex flex-wrap items-center gap-2 text-lg font-medium text-violet">
                <Briefcase size={18} aria-hidden="true" />
                {tr(["experience", active, "role"], job.role)}
                <span className="rounded-full border border-line px-3 py-0.5 text-xs font-medium text-ink">
                  {tr(["experience", active, "type"], job.type)}
                </span>
                {isCurrent(job) && (
                  <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-500">
                    {t("exp.current")}
                  </span>
                )}
              </p>

              <ul className="space-y-1.5 text-muted">
                <li className="flex items-center gap-2">
                  <CalendarDays
                    size={16}
                    className="text-sun-text"
                    aria-hidden="true"
                  />
                  {tr(["experience", active, "period"], job.period)}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin
                    size={16}
                    className="text-sun-text"
                    aria-hidden="true"
                  />
                  {tr(["experience", active, "location"], job.location)}
                </li>
                {job.url && (
                  <li>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-2 font-medium text-violet transition-colors duration-300 hover:text-ink"
                    >
                      <Globe
                        size={16}
                        className="text-sun-text"
                        aria-hidden="true"
                      />
                      {job.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Right: what I did */}
            <div key={job.company + "-right"} style={{ perspective: 1200 }}>
              <ul className="grid gap-2 sm:grid-cols-2 md:gap-3">
                {job.tasks.map((t, i) => (
                  <li
                    key={t}
                    className="ex-card glass group relative overflow-hidden rounded-2xl p-3 md:p-5 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-violet/60 hover:shadow-[0_12px_40px_var(--glow)]"
                  >
                    <span
                      aria-hidden="true"
                      className="ex-line absolute inset-x-0 top-0 h-0.75 origin-left bg-linear-to-r from-violet to-accent2"
                    />
                    <span className="ex-num mb-3 hidden h-9 w-9 place-items-center md:grid rounded-xl bg-violet/15 font-display text-sm font-extrabold text-violet transition-colors duration-300 group-hover:bg-violet group-hover:text-white">
                      0{i + 1}
                    </span>
                    <p className="line-clamp-3 text-sm leading-snug text-muted md:line-clamp-none md:text-[0.95rem] md:leading-relaxed transition-colors duration-300 group-hover:text-ink">
                      {tr(["experience", active, "tasks", i], t)}
                    </p>
                  </li>
                ))}
              </ul>

              <ul className="mt-3 flex flex-wrap gap-2 md:mt-5">
                {job.tags.map((t) => (
                  <li
                    key={t}
                    className="ex-chip glass rounded-full px-3.5 py-1 text-xs font-medium transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-violet/60"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
