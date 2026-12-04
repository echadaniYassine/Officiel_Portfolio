export function markSceneReady() {
  window.__sceneReady = true;
  window.dispatchEvent(new Event("scene-ready"));
}

export function onSceneReady(cb) {
  if (window.__sceneReady) {
    cb();
    return () => {};
  }
  window.addEventListener("scene-ready", cb, { once: true });
  return () => window.removeEventListener("scene-ready", cb);
}