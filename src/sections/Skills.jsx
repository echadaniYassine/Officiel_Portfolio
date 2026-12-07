import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { skillCategories as cats } from "../data/skills.js";
import Marquee from "../components/Marquee.jsx";
import { useLang } from "../context/LangContext.jsx";

gsap.registerPlugin(ScrollTrigger);

const N = cats.length;
const R = 54;
const CIRC = 2 * Math.PI * R;
const avg = (c) =>
  Math.round(c.items.reduce((s, i) => s + i.level, 0) / c.items.length);
const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Skills() {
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

  /* ---------- Enter: new category flies in ---------- */
  const enter = contextSafe((d) => {
    const q = gsap.utils.selector(panel.current);
    const pcts = q(".sk-pct");
    pcts.forEach((el) => (el.textContent = "0%"));

    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;
        if (want.current !== cur.current) step(); // catch up if the user scrolled further
      },
    });

    tl.fromTo(
      q(".sk-left > *"),
      { opacity: 0, x: -40 * d },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" },
      0,
    )
      .fromTo(
        q(".sk-title-in"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.7, ease: "power4.out" },
        0.05,
      )
      .fromTo(
        q(".sk-ring-arc"),
        { strokeDashoffset: CIRC },
        {
          strokeDashoffset: (i, el) => Number(el.dataset.off),
          duration: 1.1,
          ease: "power3.out",
        },
        0.15,
      )
      .fromTo(
        q(".sk-card"),
        { opacity: 0, x: 70 * d, y: 30, scale: 0.88, rotateY: 18 * d },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.7,
          stagger: 0.045,
          ease: "back.out(1.5)",
        },
        0.1,
      )
      .fromTo(
        q(".sk-icon"),
        { scale: 0, rotate: -120 * d },
        {
          scale: 1,
          rotate: 0,
          duration: 0.6,
          stagger: 0.045,
          ease: "back.out(2.5)",
        },
        0.25,
      )
      .fromTo(
        q(".sk-fill"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, stagger: 0.045, ease: "power3.out" },
        0.3,
      );

    pcts.forEach((el) => {
      const o = { v: 0 };
      tl.to(
        o,
        {
          v: Number(el.dataset.v),
          duration: 0.9,
          ease: "power2.out",
          onUpdate: () => (el.textContent = Math.round(o.v) + "%"),
        },
        0.3,
      );
    });
  });

  /* ---------- Exit: old category flies out ---------- */
  const exit = contextSafe((d, done) => {
    const q = gsap.utils.selector(panel.current);
    gsap
      .timeline({ onComplete: done })
      .to(
        q(".sk-card"),
        {
          opacity: 0,
          x: -60 * d,
          scale: 0.9,
          duration: 0.3,
          stagger: 0.015,
          ease: "power2.in",
        },
        0,
      )
      .to(
        q(".sk-left > *"),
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

  /* Run the entrance after React renders the new category */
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
    const box = tabsBox.current;
    const cur = tabEls.current[active];
    if (cur && box.scrollWidth > box.clientWidth) {
      box.scrollTo({
        left: cur.offsetLeft - (box.clientWidth - cur.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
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
      const items = panel.current.querySelectorAll(".sk-left > *, .sk-card");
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

  /* Clicking a tab: scroll to that category's slot (or switch directly on mobile) */
  const onTab = (i) => {
    const st = stRef.current;
    if (!st) return goTo(i);
    const y = st.start + ((i + 0.5) / N) * (st.end - st.start);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const cat = cats[active];
  const average = avg(cat);

  return (
    <section id="skills" ref={root} className="pb-32 pt-28">
      <div className="wrap">
        <p className="eyebrow">{t("skills.eyebrow")}</p>
        <h2 className="section-title">{t("skills.title")}</h2>
      </div>

      <Marquee />

      <div ref={pin} className="mt-12">
        <div className="wrap flex h-[calc(100svh-6.5rem)] flex-col md:h-[calc(100svh-7rem)]">
          {/* Tabs + counter */}
          <div className="flex items-center justify-between gap-4">
            <div
              ref={tabsBox}
              role="group"
              aria-label={t("skills.tablist")}
              className="glass no-scrollbar relative flex min-w-0 gap-1 overflow-x-auto rounded-full p-1.5 max-sm:mask-[linear-gradient(to_right,#000_86%,transparent)]"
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
              {cats.map((c, i) => (
                <button
                  key={c.category}
                  ref={(el) => (tabEls.current[i] = el)}
                  aria-pressed={active === i}
                  onClick={() => onTab(i)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 md:px-5 ${
                    active === i ? "text-white" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {tr(["skillCats", c.category], c.category)}
                </button>
              ))}
            </div>

            <p className="hidden shrink-0 text-sm text-muted sm:block">
              <span className="font-display text-xl font-extrabold text-ink">
                0{active + 1}
              </span>{" "}
              / 0{N}
              <span className="ml-3 hidden md:inline">
                {t("skills.scroll")}
              </span>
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
            className="mt-4 grid flex-1 content-start gap-3 md:mt-8 md:grid-cols-[minmax(240px,0.8fr)_2fr] md:content-normal md:items-center md:gap-12"
          >
            {/* Left: category info */}
            <div
              key={cat.category}
              className="sk-left flex flex-col gap-1.5 md:gap-5"
            >
              <p className="sk-index text-outline hidden font-display text-[clamp(5rem,11vw,9.5rem)] font-extrabold leading-[0.85] md:block">
                0{active + 1}
              </p>
              <div className="overflow-hidden pb-1">
                <h3 className="sk-title-in font-display text-[clamp(2.2rem,4.5vw,4rem)] font-extrabold leading-none">
                  {tr(["skillCats", cat.category], cat.category)}
                </h3>
              </div>
              <p className="text-muted">
                {t("skills.count", { n: cat.items.length, a: average })}
              </p>
              <div className="relative hidden h-32 w-32 md:block">
                <svg
                  viewBox="0 0 128 128"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="skg" x1="0" y1="0" x2="1" y2="1">
                      <stop
                        offset="0%"
                        style={{ stopColor: "var(--violet)" }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "var(--accent2)" }}
                      />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="64"
                    cy="64"
                    r={R}
                    fill="none"
                    stroke="var(--line)"
                    strokeWidth="8"
                  />
                  <circle
                    className="sk-ring-arc"
                    cx="64"
                    cy="64"
                    r={R}
                    fill="none"
                    stroke="url(#skg)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    strokeDashoffset={CIRC * (1 - average / 100)}
                    data-off={CIRC * (1 - average / 100)}
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center font-display text-2xl font-extrabold">
                  {average}%
                </span>
              </div>
            </div>

            {/* Right: skill cards */}
            <ul
              key={cat.category + "-grid"}
              className="grid grid-cols-2 gap-2 md:gap-3 xl:grid-cols-3"
              style={{ perspective: 1200 }}
            >
              {cat.items.map(({ name, level, icon: Icon, description }) => (
                <li
                  key={name}
                  title={tr(["skillDesc", name], description)}
                  className="sk-card glass group rounded-2xl p-2.5 md:p-4 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-violet/60 hover:shadow-[0_12px_40px_var(--glow)]"
                >
                  <div className="flex items-center gap-2 md:gap-3">
                    <span className="sk-icon grid h-8 w-8 shrink-0 md:h-10 md:w-10 place-items-center rounded-xl bg-violet/15 text-violet transition-colors duration-300 group-hover:bg-violet group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[0.82rem] font-medium md:text-base">
                          {name}
                        </span>{" "}
                        <span
                          className="sk-pct text-[0.65rem] tabular-nums text-muted md:text-xs"
                          data-v={level}
                        >
                          {level}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                        <div
                          className="sk-fill h-full origin-left rounded-full bg-linear-to-r from-violet to-accent2"
                          style={{ width: `${level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
