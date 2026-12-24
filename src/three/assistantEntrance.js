import { Vector3 } from "three";
import { galaxyView } from "../lib/galaxyView.js";
import { warp } from "../lib/warp.js";
import { createLogoScene } from "./assistantLogo.js";

const ARRIVE = 2.7; // seconds
const OPEN = 1.35;
const CLOSE = 0.95;
const REST = 1000 / 34; // ~30 fps is plenty while the logo only floats

const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;
const middleOf = (element, s) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2, s };
};

/* Where the core of the galaxy (or the sun) is on the screen, in pixels */
function core() {
  const { camera } = galaxyView;
  if (!camera) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const { x, y } = new Vector3().project(camera);
  return {
    x: clamp((x + 1) / 2) * window.innerWidth,
    y: clamp((1 - y) / 2) * window.innerHeight,
  };
}

/* Runs the 3D logo for the assistant widget. With `arrive`, stars build it first. */
export function createEntrance(canvas, { arrive, theme, onLost }) {
  const logo = createLogoScene(canvas);
  logo.theme(theme);

  let state = arrive ? "arrive" : "closed"; // arrive, closed, open (also while it opens), closing
  let t = 0;
  let time = 0;
  let last = 0;
  let raf = 0;
  let hover = 0;
  let launcher, seat, panel, home, whenClosed;
  const pointer = { x: 0, y: 0 };

  const point = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const pill = (size, words) => {
    launcher.style.setProperty("--pill", size);
    launcher.style.setProperty("--word", words);
  };
  /* The drawn logo takes the place of the flat one */
  const flat = (element, visible) => {
    if (element) element.firstElementChild.style.opacity = visible ? "" : 0;
  };
  const atSeat = () => middleOf(seat, 1.36);
  const atHome = () => middleOf(home, 0.54);

  function closed() {
    state = "closed";
    t = 0;
    warp.v = 0;
    const done = whenClosed;
    whenClosed = null;
    done?.();
  }

  function step(dt) {
    if (state === "arrive") {
      t = Math.min(1, t + dt / ARRIVE);
      pill(ease((t - 0.8) / 0.2), ease((t - 0.9) / 0.1));
      logo.arrive(t, time, core(), atSeat());
      if (t === 1) closed();
      return;
    }
    if (state === "closed") {
      const wanted = launcher.matches(":hover, :focus-visible") ? 1 : 0;
      hover += (wanted - hover) * Math.min(1, dt * 9);
      logo.rest(time, atSeat(), hover, pointer);
      return;
    }
    if (state === "open" && t === 1) {
      logo.rest(time, atHome(), 0, pointer);
      return;
    }
    t = clamp(t + (state === "open" ? dt / OPEN : -dt / CLOSE));
    const { x, y, width: w, height: h } = panel.getBoundingClientRect();
    const share = logo.open(t, time, atSeat(), { x, y, w, h }, atHome(), pointer);
    panel.style.clipPath =
      share < 1 ? `inset(0 ${50 - share * 50}% round ${28 * share}px)` : "";
    warp.v = Math.sin(t * Math.PI) * 0.15; // the galaxy comes a little closer
    if (state === "closing" && t === 0) closed();
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    const resting = state === "closed" || (state === "open" && t === 1);
    if (resting && now - last < REST) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    time += dt;
    step(dt);
  }

  function stop() {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", point);
    pill(1, 1);
    flat(seat, true);
    flat(home, true);
    if (panel) panel.style.clipPath = "";
    canvas.style.display = "none";
    closed();
  }

  /* The browser can take the 3D away at any time: the flat logo comes back */
  const lost = () => {
    stop();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  return {
    theme: logo.theme,

    attach(parts) {
      ({ launcher, seat } = parts);
      canvas.style.display = "";
      flat(seat, false);
      if (state === "arrive") pill(0, 0);
      window.addEventListener("pointermove", point);
      last = performance.now();
      raf = requestAnimationFrame(loop);
      return stop;
    },

    open(parts) {
      ({ panel, home } = parts);
      flat(home, false);
      pill(1, 1);
      state = "open";
      t = 0;
      hover = 0;
      panel.style.clipPath = "inset(0 50%)";
    },

    close(done) {
      whenClosed = done;
      state = "closing";
    },

    dispose() {
      canvas.removeEventListener("webglcontextlost", lost);
      logo.dispose();
    },
  };
}
