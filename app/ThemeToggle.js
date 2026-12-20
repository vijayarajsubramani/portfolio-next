"use client";

export default function ThemeToggle() {
  function toggle() {
    const r = document.documentElement;
    const current = r.getAttribute("data-theme");
    const dark =
      current === "dark" ||
      (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
    r.setAttribute("data-theme", dark ? "light" : "dark");
  }
  return (
    <button className="theme" onClick={toggle} aria-label="Toggle theme">
      Theme
    </button>
  );
}
