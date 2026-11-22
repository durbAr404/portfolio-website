"use client";

/**
 * Light/dark theme switch. Saves the choice in localStorage; the script in
 * layout.tsx applies it before first paint so the page never flashes.
 */
import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "./icons";
import styles from "./Header.module.css";

type Theme = "light" | "dark";
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}
const snap = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snap, () => "light" as Theme);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      document.body.classList.add("theme-ready"),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className={styles.iconBtn}
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* private mode */
        }
      }}
    >
      <span key={theme} className={styles.iconSwap}>
        {theme === "dark" ? <Sun /> : <Moon />}
      </span>
    </button>
  );
}
