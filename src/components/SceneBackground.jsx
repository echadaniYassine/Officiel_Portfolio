import { lazy, Suspense, useState } from "react";

const GalaxyScene = lazy(() => import("../three/GalaxyScene.jsx"));

export default function SceneBackground() {
  // Skip the 3D film for people who asked for reduced motion
  const [enabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-1 h-lvh" aria-hidden="true">
      <Suspense fallback={null}>
        <GalaxyScene />
      </Suspense>
    </div>
  );
}