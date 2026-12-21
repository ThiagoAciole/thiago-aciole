import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getDrawerState } from "../app/drawerState";

export function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  const drawer = getDrawerState(state);
  const skipScroll = Boolean(drawer.backgroundLocation || drawer.keepScroll);

  useEffect(() => {
    if (skipScroll) return;

    if (hash) {
      const id = hash.replace(/^#/, "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, skipScroll]);

  return null;
}
