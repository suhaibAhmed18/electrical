import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Restores the "new page starts at the top" expectation for client-side navigation,
 * respects in-page anchors, and moves focus to <main> so screen-reader users hear the
 * new page rather than staying on the link they clicked.
 */
export function ScrollToTop(): null {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const main = document.getElementById("main");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  }, [pathname, hash]);
  return null;
}
