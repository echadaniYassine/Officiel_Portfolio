/* No 3D for reduced motion, data saver, or devices without WebGL */
export function canRender3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false;
  if (navigator.connection?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
