const S = 64;

// Edit colors here. "depth" is [hue, saturation, base lightness] of the 3D side walls.
export const LOGO_PALETTES = {
  dark: {
    bg0: "#1d1744",
    bg1: "#07051a",
    ring: "143,123,255",
    face0: "#ffffff",
    face1: "#c9beff",
    depth: [255, 40, 14],
    dotGlow: "255,180,0",
    dot0: "#fff3b0",
    dot1: "#ffb400",
  },
  light: {
    bg0: "#8a3a0c",
    bg1: "#1a0a02",
    ring: "255,159,26",
    face0: "#fff4e0",
    face1: "#ffd36b",
    depth: [22, 85, 16],
    dotGlow: "255,180,0",
    dot0: "#fff3b0",
    dot1: "#ffb400",
  },
};

export const LOGO_BARE = {
  dark: {
    ring: "201,190,255",
    face0: "#ffffff",
    face1: "#c9beff",
    depth: [255, 35, 30],
    dotGlow: "255,180,0",
    dot0: "#fff3b0",
    dot1: "#ffb400",
  },
  light: {
    ring: "217,72,15",
    face0: "#2b1405",
    face1: "#d9480f",
    depth: [24, 90, 56],
    dotGlow: "255,150,0",
    dot0: "#ffe9a8",
    dot1: "#ff9f1a",
  },
};

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const codePath = (ctx) => {
  ctx.beginPath();
  ctx.moveTo(24, 22);
  ctx.lineTo(15, 32);
  ctx.lineTo(24, 42);
  ctx.moveTo(40, 22);
  ctx.lineTo(49, 32);
  ctx.lineTo(40, 42);
  ctx.moveTo(35, 20);
  ctx.lineTo(29, 44);
};

const inOrbit = (ctx, fn) => {
  ctx.save();
  ctx.translate(32, 32);
  ctx.rotate(-0.35);
  fn();
  ctx.restore();
};

const ring = (ctx, p, from, to, alpha) =>
  inOrbit(ctx, () => {
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 10, 0, from, to);
    ctx.strokeStyle = `rgba(${p.ring},${alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  });

const dot = (ctx, p, angle) =>
  inOrbit(ctx, () => {
    const x = 27 * Math.cos(angle);
    const y = 10 * Math.sin(angle);
    const glow = ctx.createRadialGradient(x, y, 0, x, y, 9);
    glow.addColorStop(0, `rgba(${p.dotGlow},0.6)`);
    glow.addColorStop(1, `rgba(${p.dotGlow},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();

    const core = ctx.createRadialGradient(x - 1, y - 1, 0, x, y, 3.8);
    core.addColorStop(0, p.dot0);
    core.addColorStop(1, p.dot1);
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(x, y, 3.6, 0, Math.PI * 2);
    ctx.fill();
  });

/** Draws one frame on a 64x64 coordinate space. t = time in seconds. */
export function drawLogo(ctx, t, p, tile = true) {
  ctx.clearRect(0, 0, S, S);
  ctx.save();

  if (tile) {
    roundRect(ctx, 0, 0, S, S, 16);
    ctx.clip();
    const bg = ctx.createRadialGradient(32, 24, 2, 32, 32, 46);
    bg.addColorStop(0, p.bg0);
    bg.addColorStop(1, p.bg1);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);
  }

  const a = t * 2.2; // orbit angle
  const sway = Math.sin(t * 1.3); // symbol swings left / right
  const bob = Math.sin(t * 2) * 1.2; // gentle float
  const behind = Math.sin(a) < 0; // dot is on the far side

  ring(ctx, p, Math.PI, Math.PI * 2, 0.35); // back half of the ring
  if (behind) dot(ctx, p, a);

  ctx.save();
  ctx.translate(32, 32 + bob);
  ctx.scale(1 - 0.07 * Math.abs(sway), 1);
  ctx.translate(-32, -32);
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const [h, s, l0] = p.depth;
  const dx = sway * 3.5;
  const dy = 2.2;
  for (let i = 6; i >= 1; i--) {
    ctx.save();
    ctx.translate((dx * i) / 6, (dy * i) / 6);
    ctx.strokeStyle = `hsl(${h} ${s}% ${l0 + (6 - i) * 3}%)`;
    codePath(ctx);
    ctx.stroke();
    ctx.restore();
  }
  const face = ctx.createLinearGradient(15, 20, 49, 44);
  face.addColorStop(0, p.face0);
  face.addColorStop(1, p.face1);
  ctx.strokeStyle = face;
  codePath(ctx);
  ctx.stroke();
  ctx.restore();

  ring(ctx, p, 0, Math.PI, 0.95); // front half of the ring
  if (!behind) dot(ctx, p, a);

  ctx.restore();
}
