import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { drawLogo, LOGO_PALETTES, LOGO_BARE } from "../lib/drawLogo.js";

export default function LogoMark({ size = 40, tile = false }) {
  const ref = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext("2d");
    const palette = (tile ? LOGO_PALETTES : LOGO_BARE)[theme] ?? LOGO_BARE.dark;

    const paint = (t) => {
      ctx.setTransform(canvas.width / 64, 0, 0, canvas.height / 64, 0, 0);
      drawLogo(ctx, t, palette, tile);
    };

    // Reduced motion: one still frame
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(0.7);
      return;
    }

    let raf;
    let last = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 fps is plenty for a logo
      last = now;
      paint(now / 1000);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [theme, size, tile]);

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_0_10px_var(--glow)]"
    />
  );
}
