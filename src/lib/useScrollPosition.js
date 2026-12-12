import { useLayoutEffect } from "react";

const storageKey = "portfolio:scroll-position";

function readReloadPosition() {
  const navigation = window.performance.getEntriesByType?.("navigation")[0];
  if (navigation?.type !== "reload") return;

  try {
    const saved = JSON.parse(window.sessionStorage.getItem(storageKey));
    if (saved?.url === window.location.href && Number.isFinite(saved.top) && saved.top >= 0) {
      return saved.top;
    }
  } catch {
    // The browser can block access to storage.
  }
}

export default function useScrollPosition() {
  useLayoutEffect(() => {
    const top = readReloadPosition();
    if (top !== undefined) {
      window.scrollTo({ top, behavior: "instant" });
    } else {
      // The linked section may mount after the browser's initial anchor jump.
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView?.({ behavior: "instant" });
    }

    function savePosition() {
      try {
        window.sessionStorage.setItem(storageKey, JSON.stringify({
          url: window.location.href,
          top: Math.max(0, window.scrollY),
        }));
      } catch {
        // The browser can block access to storage.
      }
    }

    window.addEventListener("pagehide", savePosition);
    return () => window.removeEventListener("pagehide", savePosition);
  }, []);
}
