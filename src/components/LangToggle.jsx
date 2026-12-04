import { useLang } from "../context/LangContext.jsx";

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className="relative flex h-9.5 items-center rounded-full border border-line bg-surface/70 p-0.75 text-xs font-semibold max-md:backdrop-blur-none md:backdrop-blur"
    >
      <span
        aria-hidden="true"
        className={`absolute left-0.75 top-0.75 h-7.5 w-8.5 rounded-full bg-linear-to-r from-violet to-accent2 shadow-[0_4px_16px_var(--glow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          lang === "fr" ? "translate-x-8.5" : "translate-x-0"
        }`}
      />
      {["en", "fr"].map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === "en" ? "English" : "Français"}
          lang={l}
          className={`relative z-10 h-7.5 w-8.5 rounded-full uppercase transition-colors duration-300 ${
            lang === l ? "text-white" : "text-ink/70 hover:text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
