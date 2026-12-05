import { Component, lazy, Suspense, useEffect, useState } from "react";
import { markSceneReady, onSceneReady } from "../lib/sceneReady.js";

const GalaxyScene = lazy(() => import("../three/GalaxyScene.jsx"));

/* No 3D for reduced motion, data saver, or devices without WebGL */
function canRender3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/* If the 3D scene throws for any reason, show nothing instead of a broken page */
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("3D scene disabled:", err);
    markSceneReady();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SceneBackground() {
  const [enabled] = useState(canRender3D);
  const [mount, setMount] = useState(false); // start the 3D work only after first paint
  const [visible, setVisible] = useState(false); // fade in once it has drawn

  useEffect(() => {
    if (!enabled) {
      markSceneReady();
      return;
    }
    const start = () => setMount(true);
    const idle = "requestIdleCallback" in window;
    const handle = idle
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 600);
    const off = onSceneReady(() => setVisible(true));
    return () => {
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      off();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 z-1 h-lvh transition-opacity duration-1000 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {mount && (
        <Boundary>
          <Suspense fallback={null}>
            <GalaxyScene />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
}