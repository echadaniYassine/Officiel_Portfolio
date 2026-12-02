import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LangContext.jsx";

export default function ThemeToggle() {
  const { t } = useLang();
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label={t("theme.dark")}
      className="relative h-9.5 w-18 rounded-full border border-line bg-surface/70 backdrop-blur"
    >
      <span
        className={`absolute top-1 grid h-7.5 w-7.5 place-items-center rounded-full transition-all duration-300 ${
          dark ? "left-1 bg-ink text-paper" : "left-9.5 bg-sun text-[#17143a]"
        }`}
      >
        {dark ? <Moon size={16} /> : <Sun size={16} />}
      </span>
    </button>
  );
}
