import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLang } from "../context/LangContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { canRender3D } from "../lib/canRender3D.js";
import { galaxyView } from "../lib/galaxyView.js";
import { onLoaderGone } from "../lib/loaderGone.js";
import { onSceneReady } from "../lib/sceneReady.js";

const AssistantWidget = lazy(() => import("../assistant/index.jsx"));
const PATIENCE = 6000; // the button never waits longer than this for its 3D entrance, in ms

/* If the button cannot be downloaded, the page works without it */
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* The 3D logo loads after the galaxy, which already brought three.js. Without 3D the logo is flat. */
function AnimatedAssistant({ lang }) {
  const { theme } = useTheme();
  const canvas = useRef(null);
  const themeRef = useRef(theme);
  const [entrance, setEntrance] = useState(null);
  const [waiting, setWaiting] = useState(canRender3D);

  useEffect(() => {
    if (!canRender3D()) return;
    let made = null;
    let left = false;
    let late = false;
    const show = () => setWaiting(false);
    const timer = window.setTimeout(() => {
      late = true;
      show();
    }, PATIENCE);

    const load = async () => {
      if (!galaxyView.camera) return show(); // the galaxy failed, so 3D is not safe here
      try {
        const { createEntrance } = await import("../three/assistantEntrance.js");
        if (left) return;
        made = createEntrance(canvas.current, {
          arrive: !late,
          theme: themeRef.current,
          onLost: () => setEntrance(null),
        });
        setEntrance(made);
      } catch (err) {
        console.warn("3D entrance disabled:", err);
      }
      clearTimeout(timer);
      show();
    };
    let offLoader = () => {};
    const offScene = onSceneReady(() => {
      offLoader = onLoaderGone(load);
    });
    return () => {
      left = true;
      clearTimeout(timer);
      offScene();
      offLoader();
      made?.dispose();
    };
  }, []);

  useEffect(() => {
    themeRef.current = theme;
    entrance?.theme(theme);
  }, [entrance, theme]);

  return (
    <>
      <Boundary>
        <Suspense fallback={null}>
          <AssistantWidget lang={lang} entrance={entrance} waiting={waiting} />
        </Suspense>
      </Boundary>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50"
      />
    </>
  );
}

/* The button arrives once the page has loaded and is idle. The facts load when the chat opens. */
export default function Assistant() {
  const { lang } = useLang();
  const [mount, setMount] = useState(false);

  useEffect(() => {
    let cancel = () => {};
    const wait = () => {
      const start = () => setMount(true);
      if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(start, { timeout: 3000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(start, 1000);
        cancel = () => window.clearTimeout(id);
      }
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      window.removeEventListener("load", wait);
      cancel();
    };
  }, []);

  return mount && <AnimatedAssistant lang={lang} />;
}
