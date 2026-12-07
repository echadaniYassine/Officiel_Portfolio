import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GraduationCap, MapPin, Languages, Award } from "lucide-react";
import { profile, education } from "../data/profile.js";
import { useLang } from "../context/LangContext.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { t, tr, lang } = useLang();
  const root = useRef();
  const panel = useRef();
  const spot = useRef();
  const bio = tr(["bio"], profile.bio);
  const words = bio.split(" ");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const w = q(".ab-word");
      const items = q(".ab-edu");
      const nodes = q(".ab-node");
      const line = q(".ab-line");
      const counts = q(".ab-count");
      const mm = gsap.matchMedia();

      /* ---------- Any screen (motion allowed): starting states + one-time intro ---------- */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(w, { opacity: 0.16 });
        gsap.set(items, { opacity: 0 });
        gsap.set(line, { scaleY: 0 });
        counts.forEach((el) => (el.textContent = "0"));

        const start = { trigger: panel.current, start: "top 80%", once: true };

        gsap
          .timeline({ scrollTrigger: start })
          .from(q(".ab-head"), {
            yPercent: 110,
            duration: 0.9,
            ease: "power4.out",
          })
          .from(
            q(".ab-eyebrow"),
            { opacity: 0, y: 14, duration: 0.6, ease: "power3.out" },
            0,
          )
          .from(
            q(".ab-stat"),
            {
              opacity: 0,
              y: 30,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.25,
          )
          .fromTo(
            q(".ab-statline"),
            { scaleX: 0 },
            { scaleX: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" },
            0.35,
          );

        counts.forEach((el) => {
          const o = { v: 0 };
          gsap.to(o, {
            v: Number(el.dataset.v),
            duration: 1.4,
            delay: 0.4,
            ease: "power2.out",
            onUpdate: () => (el.textContent = Math.round(o.v)),
            scrollTrigger: start,
          });
        });
      });

      /* ---------- Desktop: pin the panel, scroll writes the story ---------- */
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: panel.current,
              start: "top 84px",
              end: "+=220%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.to(w, { opacity: 1, stagger: 0.035, duration: 0.2 }, 0).to(
            line,
            { scaleY: 1, duration: 3 },
            0.2,
          );

          items.forEach((el, i) => {
            const t = 0.3 + i * 0.75;
            tl.fromTo(
              el,
              { opacity: 0, x: 60, rotateY: 14 },
              {
                opacity: 1,
                x: 0,
                rotateY: 0,
                duration: 0.5,
                ease: "power2.out",
              },
              t,
            ).fromTo(
              nodes[i],
              { scale: 0 },
              { scale: 1, duration: 0.3, ease: "back.out(3)" },
              t,
            );
          });

          tl.to({}, { duration: 0.4 }); // brief pause at the end before the page continues
        },
      );

      /* ---------- Phones: no pinning, effects play as you scroll past ---------- */
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(w, {
            opacity: 1,
            stagger: 0.035,
            duration: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: q(".ab-bio")[0],
              start: "top 85%",
              end: "bottom 68%",
              scrub: 0.6,
            },
          });
          gsap.to(line, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: q(".ab-edu-list")[0],
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          });
          items.forEach((el, i) => {
            const st = { trigger: el, start: "top 88%", once: true };
            gsap.to(el, {
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: st,
            });
            gsap.fromTo(
              nodes[i],
              { scale: 0 },
              {
                scale: 1,
                duration: 0.4,
                ease: "back.out(3)",
                scrollTrigger: st,
              },
            );
          });
        },
      );
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  /* Soft spotlight that follows the cursor inside the panel */
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spot.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    spot.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="about" ref={root} className="mx-2 my-12 md:mx-6">
      <div
        ref={panel}
        onMouseMove={onMove}
        className="group/panel relative overflow-hidden rounded-[40px] bg-panel/90 py-16 text-panel-ink backdrop-blur-xl md:flex md:min-h-[calc(100svh-7rem)] md:items-center md:py-12"
      >
        {/* Ambient glow orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 animate-[drift_18s_ease-in-out_infinite_alternate] rounded-full bg-violet/35 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 animate-[drift_22s_ease-in-out_infinite_alternate] rounded-full bg-accent2/25 blur-[120px]"
        />
        {/* Cursor spotlight */}
        <div
          ref={spot}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100"
          style={{
            background:
              "radial-gradient(520px circle at var(--mx,50%) var(--my,50%), var(--glow), transparent 60%)",
          }}
        />

        <div className="wrap relative w-full">
          <p className="eyebrow ab-eyebrow text-sun!">{t("about.eyebrow")}</p>
          <div className="mb-8 overflow-hidden pb-1">
            <h2 className="section-title ab-head mb-0!">{t("about.title")}</h2>
          </div>

          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {/* Left: bio (words light up as you scroll) + stats */}
            <div>
              <p className="sr-only">{bio}</p>
              <p
                aria-hidden="true"
                className="ab-bio mb-4 max-w-136 text-[1.2rem] leading-relaxed"
              >
                {words.map((word, i) => (
                  <span key={i} className="ab-word mr-[0.28em] inline-block">
                    {word}
                  </span>
                ))}
              </p>
              <p className="mb-8 flex items-center gap-2 text-sm opacity-70">
                <MapPin size={15} className="text-sun" aria-hidden="true" />
                {tr(["location"], profile.location)}
              </p>

              <dl className="grid grid-cols-3 gap-4">
                {profile.stats.map((s, i) => (
                  <div key={s.label} className="ab-stat flex flex-col-reverse">
                    <dt className="mt-1 text-sm">
                      {tr(["stats", i], s.label)}
                    </dt>
                    <dd className="font-display text-5xl font-extrabold leading-none text-sun">
                      <span className="ab-statline mb-3 block h-px origin-left bg-linear-to-r from-sun to-transparent" />
                      <span className="ab-count" data-v={s.value}>
                        {s.value}
                      </span>
                      {s.suffix}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="ab-stat mt-8 grid gap-3 text-sm">
                <p className="hidden flex-wrap items-center gap-2 md:flex">
                  {" "}
                  <Languages
                    size={16}
                    className="text-sun"
                    aria-hidden="true"
                  />
                  {profile.languages.map((l) => (
                    <span
                      key={l.name}
                      className="rounded-full border border-white/20 px-3 py-0.5"
                    >
                      {tr(["languages", l.name], `${l.name} · ${l.level}`)}
                    </span>
                  ))}
                </p>
                <p className="flex flex-wrap items-center gap-2">
                  <Award size={16} className="text-sun" aria-hidden="true" />
                  {profile.certifications.map((c) => (
                    <span
                      key={c.title}
                      className="rounded-full border border-white/20 px-3 py-0.5"
                    >
                      {tr(
                        ["certifications", c.title],
                        `${c.title} · ${c.issuer}`,
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* Right: education timeline that draws itself */}
            <ol
              className="ab-edu-list relative space-y-3 pl-9"
              style={{ perspective: 1200 }}
            >
              <span
                aria-hidden="true"
                className="ab-line absolute bottom-4 left-2.75 top-4 w-0.5 origin-top bg-linear-to-b from-sun via-violet to-transparent"
              />
              {education.map((e, i) => (
                <li key={e.school + e.period} className="ab-edu relative">
                  <span className="ab-node absolute -left-9 top-5 grid h-6 w-6 place-items-center rounded-full bg-panel ring-2 ring-sun">
                    {e.current ? (
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </span>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-sun" />
                    )}
                  </span>

                  <div className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-sun/50 hover:shadow-[0_12px_40px_rgba(255,180,0,0.12)]">
                    <div className="flex items-start gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet/20 text-violet transition-colors duration-300 group-hover:bg-sun group-hover:text-panel">
                        <GraduationCap size={18} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-3">
                          <h3 className="text-base font-semibold">
                            {e.school}
                          </h3>
                          <span className="text-xs opacity-70">
                            {tr(["education", i, "period"], e.period)}
                          </span>
                        </div>
                        <p className="text-sm text-sun">
                          {tr(["education", i, "degree"], e.degree)}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs opacity-60">
                          {tr(["education", i, "location"], e.location)}
                          {e.current && (
                            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-medium text-emerald-400 opacity-100">
                              {t("about.inProgress")}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
