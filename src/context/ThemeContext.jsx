import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const Ctx = createContext({ theme: "dark", toggle: () => {}, fx: null, swap: () => {}, end: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  const [fx, setFx] = useState(null); // active transition: { to }
  const busy = useRef(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0b0920" : "#fff4e0");
  }, [theme]);

  const toggle = useCallback(() => {
    if (busy.current) return;
    const to = theme === "dark" ? "light" : "dark";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(to);
      return;
    }
    busy.current = true;
    setFx({ to });
  }, [theme]);

  const swap = useCallback((to) => setTheme(to), []);
  const end = useCallback(() => {
    busy.current = false;
    setFx(null);
  }, []);

  const value = useMemo(() => ({ theme, toggle, fx, swap, end }), [theme, toggle, fx, swap, end]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);