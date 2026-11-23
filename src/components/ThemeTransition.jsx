import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { warp } from "../lib/warp.js";

const DUR = 2600; // total length in ms
const TAU = Math.PI * 2;
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeIn = (t) => t * t * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const SPACE = [7, 5, 26];
const FLASH = [255, 241, 201];
const WARM = [255, 214, 120];
const PAL = {
  into: [[255, 241, 201], [255, 180, 107], [255, 95, 184], [143, 123, 255], [255, 255, 255]],
  warm: [[255, 226, 150], [255, 180, 60], [255, 140, 40], [255, 255, 255]],
  cool: [[255, 122, 200], [192, 75, 255], [143, 123, 255], [255, 255, 255]],
};

export default function ThemeTransition() {
  const { fx, swap, end } = useTheme();
  const ref = useRef(null);

  useEffect(() => {
    if (!fx) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const into = fx.to === "light"; // dark -> light: dive into the galaxy, arrive at the sun
    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.hypot(cx, cy) * 1.1;
    const stars = Array.from({ length: 320 }, () => ({
      a: Math.random() * TAU,
      t: Math.random(),
      sp: 0.5 + Math.random(),
      k: Math.random(),
    }));

    let raf;
    let swapped = false;
    let cancelled = false;
    const start = performance.now();
    let last = start;

    const frame = (now) => {
      if (cancelled) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p = clamp((now - start) / DUR);

      // Camera: dive in, then ease back out
      warp.v = p < 0.47 ? easeIn(p / 0.47) : 1 - easeOut((p - 0.47) / 0.53);

      // Swap the theme once the screen is fully covered
      if (!swapped && p >= 0.46) {
        swapped = true;
        swap(fx.to);
      }

      const I = 0.12 + 0.88 * Math.pow(warp.v, 1.2); // streak intensity
      const cover = p < 0.42 ? smooth(0, 0.42, p) : p < 0.5 ? 1 : 1 - smooth(0.5, 0.92, p);

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);

      // 1) base wash
      const wash = into
        ? mix(SPACE, FLASH, smooth(0.22, 0.46, p))
        : mix(WARM, SPACE, smooth(0.3, 0.52, p));
      ctx.fillStyle = rgba(wash, cover);
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = "lighter";

      // 2) the flash (into) or the sun that engulfs us and then shrinks away (out)
      if (into) {
        const g = smooth(0.3, 0.46, p) * (1 - smooth(0.5, 0.8, p));
        if (g > 0.01) {
          const R = maxR * (0.2 + 0.8 * smooth(0.3, 0.55, p));
          const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
          gr.addColorStop(0, rgba(FLASH, g));
          gr.addColorStop(1, rgba(FLASH, 0));
          ctx.fillStyle = gr;
          ctx.fillRect(0, 0, W, H);
        }
      } else {
        const big = maxR * 1.3;
        const grow = easeOut(clamp(p / 0.3));
        const shrink = easeOut(clamp((p - 0.34) / 0.62));
        const R = p < 0.34 ? 40 + (big - 40) * grow : big * (1 - shrink) + 7 * shrink;
        const da = smooth(0, 0.25, p) * (p < 0.7 ? 1 : 1 - smooth(0.7, 1, p));
        if (da > 0.01) {
          const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
          gr.addColorStop(0, rgba([255, 250, 230], da));
          gr.addColorStop(0.35, rgba([255, 170, 40], da * 0.9));
          gr.addColorStop(1, rgba([255, 120, 20], 0));
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, TAU);
          ctx.fill();
        }
      }

      // 3) star streaks: outward when diving in, inward when pulling away
      const pal = into ? PAL.into : p < 0.5 ? PAL.warm : PAL.cool;
      const fade = 1 - smooth(0.82, 1, p);
      const speed = 0.25 + 2.4 * I * I;
      const len = 0.02 + 0.22 * I;
      const f = (u) => Math.pow(clamp(u), 2.2) * maxR;
      for (const s of stars) {
        s.t += dt * speed * s.sp * 0.6;
        if (s.t >= 1) {
          s.t -= 1;
          s.a = Math.random() * TAU;
        }
        const r1 = into ? f(s.t) : f(1 - s.t);
        const r2 = into ? f(s.t - len) : f(1 - s.t + len);
        const ca = Math.cos(s.a);
        const sa = Math.sin(s.a);
        const al = clamp(I * 1.5) * (0.25 + 0.75 * (r1 / maxR)) * fade;
        ctx.strokeStyle = rgba(pal[(s.k * pal.length) | 0], al);
        ctx.lineWidth = 0.8 + 2.4 * (r1 / maxR) * (0.5 + I);
        ctx.beginPath();
        ctx.moveTo(cx + ca * r2, cy + sa * r2);
        ctx.lineTo(cx + ca * r1, cy + sa * r1);
        ctx.stroke();
      }

      // 4) shockwave rings right after the swap
      const q = smooth(0.45, 0.85, p);
      if (q > 0 && q < 1) {
        const ringCol = into ? FLASH : [143, 123, 255];
        [[1, 0.9, 6], [0.72, 0.5, 3]].forEach(([scale, a, w]) => {
          ctx.strokeStyle = rgba(ringCol, (1 - q) * a);
          ctx.lineWidth = 2 + (1 - q) * w;
          ctx.beginPath();
          ctx.arc(cx, cy, q * maxR * scale, 0, TAU);
          ctx.stroke();
        });
      }
      ctx.globalCompositeOperation = "source-over";

      if (p < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, W, H);
        warp.v = 0;
        end();
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      warp.v = 0;
    };
  }, [fx, swap, end]);

  if (!fx) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
      style={{ zIndex: 100 }}
    />
  );
}