import { Component, lazy, Suspense, useEffect, useState } from "react";
import { useLang } from "../context/LangContext.jsx";

const AssistantWidget = lazy(() => import("../assistant/index.jsx"));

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

  if (!mount) return null;
  return (
    <Boundary>
      <Suspense fallback={null}>
        <AssistantWidget lang={lang} />
      </Suspense>
    </Boundary>
  );
}
