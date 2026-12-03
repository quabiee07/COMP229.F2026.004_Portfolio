import { useEffect, useState } from "react";

const THEME_KEY = "portfolioTheme";

function currentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/**
 * Light/dark switch. The initial theme is applied in index.html to avoid a
 * flash, so this component only reads and updates it.
 */
function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error("Could not save the theme:", error);
    }
  }, [theme]);

  return (
    <button
      className={`theme-toggle${isDark ? " is-dark" : ""}`}
      type="button"
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-knob" />
      </span>
      <span className="theme-toggle-label">{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}

export default ThemeToggle;
