import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLang } from "../context/LangContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { canRender3D } from "../lib/canRender3D.js";
import { galaxyView } from "../lib/galaxyView.js";
import { onLoaderGone } from "../lib/loaderGone.js";
import { onSceneReady } from "../lib/sceneReady.js";

const AssistantWidget = lazy(() => import("../assistant/index.jsx"));
const PATIENCE = 6000; // the button never waits longer than this for its 3D entrance, in ms

/* Runs when the browser has a free moment. Returns a function that cancels it. */
function whenIdle(run, timeout) {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(run, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(run, 1000);
  return () => window.clearTimeout(id);
}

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

/* The assistant with its 3D logo. Everything loads after the galaxy, which already brought three.js,
   so nothing competes with the first seconds of the page. */
function AnimatedAssistant({ lang }) {
  const { theme } = useTheme();
  const canvas = useRef(null);
  const themeRef = useRef(theme);
  const [entrance, setEntrance] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let made = null;
    let left = false;
    let late = false;
    const timer = window.setTimeout(() => {
      late = true;
      setShow(true);
    }, PATIENCE);

    const load = async () => {
      if (!galaxyView.camera) return setShow(true); // the galaxy failed, so 3D is not safe here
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
      setShow(true);
    };
    let offLoader = () => {};
    let offIdle = () => {};
    const offScene = onSceneReady(() => {
      offLoader = onLoaderGone(() => {
        offIdle = whenIdle(load, 500);
      });
    });
    return () => {
      left = true;
      clearTimeout(timer);
      offScene();
      offLoader();
      offIdle();
      made?.dispose();
    };
  }, []);

  useEffect(() => {
    themeRef.current = theme;
    entrance?.theme(theme);
  }, [entrance, theme]);

  return (
    <>
      <Suspense fallback={null}>
        {show && <AssistantWidget lang={lang} entrance={entrance} />}
      </Suspense>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50"
      />
    </>
  );
}

/* The assistant arrives once the page has loaded. Its facts load when the chat opens. */
export default function Assistant() {
  const { lang } = useLang();
  const [has3D] = useState(canRender3D);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let cancel = () => {};
    const wait = () => {
      cancel = whenIdle(() => setIdle(true), 3000);
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      window.removeEventListener("load", wait);
      cancel();
    };
  }, []);

  if (!idle) return null;
  return (
    <Boundary>
      <Suspense fallback={null}>
        {has3D ? <AnimatedAssistant lang={lang} /> : <AssistantWidget lang={lang} />}
      </Suspense>
    </Boundary>
  );
}
