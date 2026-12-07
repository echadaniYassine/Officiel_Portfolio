import { useEffect } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { drawLogo, LOGO_PALETTES } from "../lib/drawLogo.js";

/** Draws the same logo as the navbar into the browser tab icon. */
export default function LiveFavicon() {
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let link = document.querySelector('link[rel~="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/png";

    const palette = LOGO_PALETTES[theme] ?? LOGO_PALETTES.dark;
    const paint = (t) => {
      drawLogo(ctx, t, palette, true); // true = with the rounded tile, tabs need a background
      link.href = canvas.toDataURL("image/png");
    };

    // Reduced motion: one still frame
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      paint(0.7);
      return;
    }

    paint(0);
    const id = setInterval(() => paint(performance.now() / 1000), 90);
    return () => clearInterval(id);
  }, [theme]);

  return null;
}
