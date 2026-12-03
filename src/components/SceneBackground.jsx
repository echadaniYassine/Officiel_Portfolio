import { Component, lazy, Suspense, useState } from "react";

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
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SceneBackground() {
  const [enabled] = useState(canRender3D);
  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-1 h-lvh" aria-hidden="true">
      <Boundary>
        <Suspense fallback={null}>
          <GalaxyScene />
        </Suspense>
      </Boundary>
    </div>
  );
}