import { Download } from "lucide-react";
import { profile } from "../data/profile.js";
import { useLang } from "../context/LangContext.jsx";

export default function CvButton({ variant = "ghost", onPick }) {
  const { lang } = useLang();
  const other = lang === "fr" ? "en" : "fr";
  const cv = profile.cv[lang];
  const alt = profile.cv[other];

  const tag = (
    <span className="rounded-full border border-current/30 px-1.5 py-px text-[10px] font-medium uppercase tracking-wider opacity-80">
      {lang}
    </span>
  );

  /* Mobile menu: one violet bar, with the other language as a segment on its right */
  if (variant === "list") {
    return (
      <div className="flex overflow-hidden rounded-2xl bg-violet text-white">
        <a
          href={cv.href}
          download={cv.fileName}
          onClick={onPick}
          className="btn-dl group flex flex-1 items-center justify-center gap-2 px-4 py-3.5 font-medium"
        >
          <Download size={18} className="dl-icon" aria-hidden="true" />
          Download CV {tag}
        </a>
        <a
          href={alt.href}
          download={alt.fileName}
          onClick={onPick}
          aria-label={`Download the ${alt.label} version`}
          className="flex items-center border-l border-white/30 px-5 text-sm font-medium transition-colors hover:bg-white/15"
        >
          or <span className="ml-1 font-semibold uppercase">{other}</span>
        </a>
      </div>
    );
  }

  const shell =
    variant === "glass"
      ? "glass hover:border-violet/60"
      : "text-muted hover:text-violet hover:shadow-[inset_0_0_0_1px_var(--line)] focus-within:shadow-[inset_0_0_0_1px_var(--line)]";
  const pad = variant === "glass" ? "px-6 py-4 text-base" : "px-5 py-3.5";

  return (
    <div
      className={`cv-split magnetic inline-flex items-stretch rounded-full transition-[box-shadow,color,border-color] duration-300 ${shell}`}
    >
      <a
        href={cv.href}
        download={cv.fileName}
        className={`btn-dl group inline-flex items-center gap-2 rounded-full font-medium ${pad}`}
      >
        <Download size={18} className="dl-icon" aria-hidden="true" />
        Download CV {tag}
      </a>

      <a
        href={alt.href}
        download={alt.fileName}
        aria-label={`Download the ${alt.label} version`}
        className="cv-alt flex items-center rounded-r-full"
      >
        <span className="flex items-center gap-3 pr-5 text-sm font-medium">
          <span className="h-5 w-px bg-current opacity-25" aria-hidden="true" />
          <span>
            or <span className="font-semibold uppercase">{other}</span>
          </span>
        </span>
      </a>
    </div>
  );
}