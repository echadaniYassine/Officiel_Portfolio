import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../data/projects.js";
import { FILTERS } from "../data/filters.js";
import { STATUS_CONFIG } from "../data/statusConfig.js";
import { useLang } from "../context/LangContext.jsx";
import Tilt from "../components/Tilt.jsx";

gsap.registerPlugin(ScrollTrigger);

const SIDE = "clamp(1.25rem, 5vw, 6rem)";

export default function FeaturedProjects() {
  const { t, tr } = useLang();
  const [active, setActive] = useState("all");
  const root = useRef();
  const pin = useRef();
  const track = useRef();
  const bar = useRef();

  const visible = projects
    .filter((p) => active === "all" || p.category === active)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  // Desktop only: pin the gallery and slide the cards sideways while scrolling down.
  // Phones get a plain vertical list (no pinning), which scrolls much better on touch.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const dist = () =>
            Math.max(
              0,
              track.current.scrollWidth - document.documentElement.clientWidth,
            );
          if (dist() <= 0) {
            gsap.set(bar.current, { scaleX: 1 });
            return;
          }
          gsap.fromTo(
            track.current,
            { x: 0 },
            {
              x: () => -dist(),
              ease: "none",
              scrollTrigger: {
                trigger: pin.current,
                start: "top 96px",
                end: () => `+=${dist()}`,
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) =>
                  gsap.set(bar.current, {
                    scaleX: Math.max(0.12, self.progress),
                  }),
              },
            },
          );
        },
      );
      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  return (
    <section id="work" ref={root} className="py-28">
      <div className="wrap mb-12 flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="eyebrow">{t("work.eyebrow")}</p>
          <h2 className="section-title mb-0!">
            {t("work.title")[0]}
            <br />
            {t("work.title")[1]}
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2.5"
          role="group"
          aria-label={t("work.filterLabel")}
        >
          {FILTERS.filter(
            (f) =>
              f.key === "all" || projects.some((p) => p.category === f.key),
          ).map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              aria-pressed={active === f.key}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                active === f.key
                  ? "border-violet bg-violet text-white"
                  : "border-line hover:border-violet hover:text-violet"
              }`}
            >
              <span className="md:hidden">
                {tr(["filters", f.key, "short"], f.shortLabel)}
              </span>
              <span className="hidden md:inline">
                {tr(["filters", f.key, "long"], f.label)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pinned area on desktop: cards + progress bar */}
      <div ref={pin}>
        <div className="md:overflow-hidden motion-reduce:md:overflow-x-auto">
          <ul
            ref={track}
            className="flex flex-col gap-6 md:w-max md:flex-row md:gap-8"
            style={{ paddingInline: SIDE }}
          >
            {visible.map((p, i) => {
              const status = STATUS_CONFIG[p.status];
              return (
                <li
                  key={p.id}
                  className="w-full shrink-0 md:w-[min(86vw,560px)]"
                >
                  <Tilt className="h-full rounded-4xl">
                    <div className="glass group flex h-full flex-col gap-5 rounded-4xl p-5 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-violet/60 hover:shadow-[0_24px_60px_var(--glow)]">
                      <div className="overflow-hidden rounded-[22px] bg-line">
                        <img
                          src={p.image}
                          alt={t("work.imgAlt", { title: p.title })}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="aspect-13/8 w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 text-sm">
                        <span>{p.year}</span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-xs font-medium ${status.className}`}
                        >
                          {status.icon} {tr(["status", p.status], status.label)}
                        </span>
                        {p.featured && (
                          <span className="rounded-full bg-sun px-3 py-0.5 text-xs font-medium text-[#17143a]">
                            {t("work.featured")}
                          </span>
                        )}
                        <div className="ms-auto flex gap-4 font-medium">
                          {p.liveLink && (
                            <a
                              href={p.liveLink}
                              target="_blank"
                              rel="noreferrer"
                              className="text-violet hover:underline"
                            >
                              {t("work.live")} ↗
                            </a>
                          )}
                          {p.githubLink && (
                            <a
                              href={p.githubLink}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-violet"
                            >
                              {t("work.code")}
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="text-[1.75rem] font-semibold leading-[1.1]">
                        {tr(["projects", p.id, "title"], p.title)}
                      </h3>
                      <p className="text-[0.95rem] leading-relaxed text-muted md:line-clamp-3">
                        {tr(["projects", p.id, "description"], p.description)}
                      </p>

                      {p.highlights && (
                        <ul className="space-y-1.5 text-sm">
                          {p.highlights.map((h, n) => (
                            <li
                              key={h}
                              className={`flex gap-2 ${n >= 3 ? "md:hidden" : ""}`}
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun"
                              />
                              <span>
                                {tr(["projects", p.id, "highlights", n], h)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <ul className="flex flex-wrap gap-1.5">
                        {p.tech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-line px-3 py-0.5 text-xs"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Tilt>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="wrap mt-10 hidden md:block">
          <div className="h-0.75 w-full bg-line">
            <div
              ref={bar}
              className="h-full bg-sun"
              style={{ transformOrigin: "left", transform: "scaleX(0.12)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
