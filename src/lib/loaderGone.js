/* Tells the rest of the page that the loading screen has left */
let gone = false;
const waiting = new Set();

export function markLoaderGone() {
  gone = true;
  waiting.forEach((cb) => cb());
  waiting.clear();
}

export function onLoaderGone(cb) {
  if (gone) {
    cb();
    return () => {};
  }
  waiting.add(cb);
  return () => waiting.delete(cb);
}
