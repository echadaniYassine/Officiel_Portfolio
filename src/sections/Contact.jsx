import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { profile } from "../data/profile.js";
import CvButton from "../components/CvButton.jsx";
import { useLang } from "../context/LangContext.jsx";

gsap.registerPlugin(ScrollTrigger);

const socialIcon = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Twitter: FaXTwitter,
  Instagram: FaInstagram,
};

export default function Contact() {
  const { t, tr } = useLang();
  const words = t("contact.words");
  const root = useRef();
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  /* Live local time in Témara */
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Casablanca",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: ".ct-head", start: "top 82%", once: true };
        gsap
          .timeline({ scrollTrigger: st })
          .from(".ct-eyebrow", {
            opacity: 0,
            y: 14,
            duration: 0.6,
            ease: "power3.out",
          })
          .from(
            ".ct-word",
            { yPercent: 115, duration: 1, stagger: 0.12, ease: "power4.out" },
            0.1,
          )
          .from(
            ".ct-badge",
            {
              opacity: 0,
              y: 16,
              scale: 0.9,
              duration: 0.6,
              ease: "back.out(2)",
            },
            0.5,
          )
          .from(
            ".ct-mail",
            {
              opacity: 0,
              y: 30,
              scale: 0.92,
              duration: 0.8,
              ease: "back.out(1.6)",
            },
            0.6,
          )
          .from(
            ".ct-card",
            {
              opacity: 0,
              y: 40,
              rotateX: -18,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.8,
          )
          .from(
            ".ct-soc",
            {
              opacity: 0,
              scale: 0,
              rotate: -90,
              duration: 0.6,
              stagger: 0.08,
              ease: "back.out(2.4)",
            },
            1.1,
          );

        // Magnetic buttons (mouse devices only)
        const cleanups = [];
        if (window.matchMedia("(hover: hover)").matches) {
          root.current.querySelectorAll(".magnetic").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", {
              duration: 0.5,
              ease: "power3",
            });
            const yTo = gsap.quickTo(el, "y", {
              duration: 0.5,
              ease: "power3",
            });
            const move = (e) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.25);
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
        }
        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cards = [
    {
      icon: Mail,
      label: t("contact.email"),
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: t("contact.phone"),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: t("contact.location"),
      value: tr(["location"], profile.location),
      sub: time && `${t("contact.time")} ${time}`,
    },
  ];

  return (
    <div ref={root}>
      <section
        id="contact"
        className="relative overflow-hidden py-28 text-center"
      >
        {/* Ambient glow behind the headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 h-105 w-[min(900px,90vw)] -translate-x-1/2 animate-[drift_20s_ease-in-out_infinite_alternate] rounded-full bg-violet/10 blur-[130px]"
        />

        <div className="wrap relative">
          <p className="eyebrow ct-eyebrow">{t("contact.eyebrow")}</p>

          <h2 className="ct-head section-title mb-8! text-[clamp(3rem,9vw,7.5rem)]! leading-[0.95]!">
            {words.map((w, i) => (
              <span
                key={w}
                className="inline-block overflow-hidden pb-2 align-top"
              >
                <span
                  className={`ct-word inline-block ${i === words.length - 1 ? "name-gradient" : ""}`}
                >
                  {w}
                </span>
                {i < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </h2>

          {/* Availability */}
          {/* <p className="ct-badge glass mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {t("contact.badge")}
          </p> */}

          {/* Main actions */}
          <div className="ct-mail flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="magnetic btn-primary group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-violet px-8 py-4 text-lg font-medium text-white"
            >
              <span className="btn-shine" aria-hidden="true" />
              <span className="relative">{t("contact.hello")}</span>
              <ArrowUpRight
                size={20}
                className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <button
              onClick={copy}
              className="magnetic border border-line bg-surface/20 backdrop-blur-sm inline-flex items-center gap-2 rounded-full px-6 py-4 text-base font-medium transition-colors duration-300 hover:border-violet/60"
              aria-live="polite"
            >
              {copied ? (
                <Check size={18} className="text-emerald-500" />
              ) : (
                <Copy size={18} />
              )}
             {copied ? t("contact.copied") : t("contact.copy")}
            </button>
            <CvButton variant="glass" />
          </div>

          {/* Info cards */}
          <ul
            className="mx-auto mt-14 grid max-w-4xl gap-4 text-left sm:grid-cols-3"
            style={{ perspective: 1000 }}
          >
            {cards.map(({ icon: Icon, label, value, href, sub }) => {
              const Tag = href ? "a" : "div";
              return (
                <li key={label} className="ct-card">
                  <Tag
                    {...(href ? { href } : {})}
                    className="group flex h-full flex-col gap-3 rounded-3xl border border-line p-5 [text-shadow:0_1px_14px_var(--paper)] transition-[translate,box-shadow,border-color,background-color,backdrop-filter] duration-300 hover:-translate-y-1.5 hover:border-violet/60 hover:bg-surface/50 hover:backdrop-blur-md hover:shadow-[0_16px_44px_var(--glow)]"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet/15 text-violet transition-colors duration-300 group-hover:bg-violet group-hover:text-white">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                      {label}
                    </span>
                    <span className="wrap-break-word font-medium">{value}</span>
                    {sub && (
                      <span className="text-xs text-sun-text">{sub}</span>
                    )}
                  </Tag>
                </li>
              );
            })}
          </ul>

          {/* Socials */}
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {profile.socials.map((s) => {
              const Icon = socialIcon[s.name];
              return (
                <li key={s.name} className="ct-soc">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="magnetic border border-line bg-surface/20 backdrop-blur-sm group relative grid h-14 w-14 place-items-center rounded-full text-xl transition-[border-color,box-shadow,color] duration-300 hover:border-violet/60 hover:text-violet hover:shadow-[0_10px_30px_var(--glow)]"
                  >
                    {Icon && <Icon aria-hidden="true" />}
                    <span className="pointer-events-none absolute -bottom-9 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper opacity-0 transition-all duration-300 group-hover:-bottom-10 group-hover:opacity-100">
                      {s.name}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <footer className="wrap flex flex-col items-center justify-between gap-4 border-t border-line py-8 text-sm text-muted sm:flex-row">
        <p>{t("contact.footer", { name: profile.name })}</p>
        <button
          onClick={toTop}
          className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-medium text-ink transition-colors duration-300 hover:border-violet hover:text-violet"
        >
          {t("contact.top")}
          <ArrowUp
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-1"
          />
        </button>
      </footer>
    </div>
  );
}
